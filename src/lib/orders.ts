import { supabase } from "@/integrations/supabase/client";

export type OrderTicket = {
  id: string;
  section: string;
  row_label: string;
  seat_label: string;
  category: string;
  price: number;
  booking_fee: number;
  sort_order: number;
};

export type Order = {
  id: string;
  order_number: string;
  event_title: string;
  event_starts_at: string | null;
  venue_name: string;
  currency: string;
  status: string;
  is_test: boolean;
  user_id: string;
  created_at: string;
  order_tickets: OrderTicket[];
};

const COLUMNS =
  "id, user_id, order_number, event_title, event_starts_at, venue_name, currency, status, is_test, created_at, " +
  "order_tickets(id, section, row_label, seat_label, category, price, booking_fee, sort_order)";

function normalise(row: Order): Order {
  return {
    ...row,
    order_tickets: [...(row.order_tickets ?? [])]
      .map((t) => ({ ...t, price: Number(t.price), booking_fee: Number(t.booking_fee) }))
      .sort((a, b) => a.sort_order - b.sort_order),
  };
}

export const normalise_for_admin = normalise;

/** The signed-in customer's orders, newest first. Row-level security limits the rows to their own. */
export async function fetchMyOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(COLUMNS)
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw new Error(error.message);
  return ((data ?? []) as unknown as Order[]).map(normalise);
}

/** One of the signed-in customer's orders by order number, or null when it is not theirs or does not exist. */
export async function fetchMyOrder(orderNumber: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from("orders")
    .select(COLUMNS)
    .eq("order_number", orderNumber)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? normalise(data as unknown as Order) : null;
}

export function ticketSubtotal(ticket: Pick<OrderTicket, "price" | "booking_fee">): number {
  return Math.round((ticket.price + ticket.booking_fee) * 100) / 100;
}

export function orderTotal(order: Pick<Order, "order_tickets">): number {
  return Math.round(order.order_tickets.reduce((sum, t) => sum + ticketSubtotal(t), 0) * 100) / 100;
}

/** 328 -> "328", 328.5 -> "328.50". */
export function formatAmount(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

/** "Sat, Dec 19, 7:00 PM" in Singapore time, the way the site writes event dates. */
export function formatEventDate(iso: string | null): string {
  if (!iso) return "Date to be announced";
  const date = new Date(iso);
  const day = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "Asia/Singapore",
  }).format(date);
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Singapore",
  }).format(date);
  return `${day}, ${time}`;
}
