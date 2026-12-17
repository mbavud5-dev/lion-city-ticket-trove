import { supabase } from "@/integrations/supabase/client";
import { type Order, normalise } from "@/lib/orders";

export type Customer = { id: string; email: string; first_name: string; last_name: string };

export type TicketInput = {
  section: string;
  row_label: string;
  seat_label: string;
  category: string;
  sale_type: string;
  eticket_available: boolean;
  price: number;
  booking_fee: number;
};

export type OrderInput = {
  id?: string | undefined;
  user_id: string;
  order_number: string;
  event_title: string;
  event_starts_at: string | null;
  venue_name: string;
  currency: string;
  status: string;
  tickets: TicketInput[];
};

export const ORDER_STATUSES = ["confirmed", "pending", "cancelled", "refunded"];

export async function fetchIsAdmin(): Promise<boolean> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return false;
  const { data } = await supabase.from("user_roles").select("role").eq("user_id", auth.user.id);
  return (data ?? []).some((r) => r.role === "admin");
}

export async function listCustomers(): Promise<Customer[]> {
  const { data, error } = await supabase.rpc("admin_list_customers");
  if (error) throw new Error(error.message);
  return (data ?? []) as Customer[];
}

const COLUMNS =
  "id, user_id, order_number, event_title, event_starts_at, venue_name, currency, status, is_test, created_at, " +
  "order_tickets(id, section, row_label, seat_label, category, sale_type, eticket_available, price, booking_fee, sort_order)";

/** Every order, newest first. Only an administrator's session can read other customers' rows. */
export async function fetchAllOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(COLUMNS)
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(error.message);
  return ((data ?? []) as unknown as Order[]).map(normalise);
}

export async function fetchOrderById(id: string): Promise<Order | null> {
  const { data, error } = await supabase.from("orders").select(COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? normalise(data as unknown as Order) : null;
}

export function newTestOrderNumber(): string {
  const digits = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join("");
  return `TEST-${digits}`;
}

/** Reads a typed amount such as "328", "328.50" or "1,200". Empty counts as 0; anything else is null. */
export function parseAmount(text: string): number | null {
  const cleaned = text.replace(/[,\s]/g, "");
  if (!cleaned) return 0;
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  return Math.round(Number(cleaned) * 100) / 100;
}

/**
 * Creates or updates a test order and replaces its tickets. Every order saved here is flagged as a test order.
 * A save that fails part-way leaves nothing half-saved: a new order is removed again, an edited one keeps its tickets.
 */
export async function saveTestOrder(input: OrderInput): Promise<string> {
  const row = {
    user_id: input.user_id,
    order_number: input.order_number.trim(),
    event_title: input.event_title.trim(),
    event_starts_at: input.event_starts_at,
    venue_name: input.venue_name.trim(),
    currency: input.currency.trim() || "SGD",
    status: input.status,
    is_test: true,
  };
  const ticketRows = (orderId: string) =>
    input.tickets.map((t, index) => ({
      order_id: orderId,
      section: t.section.trim(),
      row_label: t.row_label.trim(),
      seat_label: t.seat_label.trim(),
      category: t.category.trim(),
      sale_type: t.sale_type.trim(),
      eticket_available: t.eticket_available,
      price: t.price,
      booking_fee: t.booking_fee,
      sort_order: index,
    }));

  if (!input.id) {
    const { data, error } = await supabase.from("orders").insert(row).select("id").single();
    if (error) throw new Error(error.message);
    if (input.tickets.length) {
      const { error: ticketError } = await supabase.from("order_tickets").insert(ticketRows(data.id));
      if (ticketError) {
        await supabase.from("orders").delete().eq("id", data.id);
        throw new Error(ticketError.message);
      }
    }
    return data.id;
  }

  const orderId = input.id;
  const { data: updated, error } = await supabase.from("orders").update(row).eq("id", orderId).select("id");
  if (error) throw new Error(error.message);
  if (!updated?.length) throw new Error("This order could not be changed. Only test orders can be edited.");
  const { data: old, error: oldError } = await supabase.from("order_tickets").select("id").eq("order_id", orderId);
  if (oldError) throw new Error(oldError.message);
  if (input.tickets.length) {
    const { error: ticketError } = await supabase.from("order_tickets").insert(ticketRows(orderId));
    if (ticketError) throw new Error(ticketError.message);
  }
  const oldIds = (old ?? []).map((t) => t.id);
  if (oldIds.length) {
    const { error: delError } = await supabase.from("order_tickets").delete().in("id", oldIds);
    if (delError) throw new Error(delError.message);
  }
  return orderId;
}

export async function deleteTestOrder(id: string): Promise<void> {
  const { data, error } = await supabase.from("orders").delete().eq("id", id).select("id");
  if (error) throw new Error(error.message);
  if (!data?.length) throw new Error("This order could not be deleted. Only test orders can be deleted.");
}

/** datetime-local value (Singapore time) -> ISO string. */
export function localToIso(value: string): string | null {
  if (!value) return null;
  const date = new Date(`${value}:00+08:00`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** ISO string -> datetime-local value in Singapore time. */
export function isoToLocal(iso: string | null): string {
  if (!iso) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Singapore",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}
