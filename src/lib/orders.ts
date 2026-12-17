import { supabase } from "@/integrations/supabase/client";

export type OrderTicket = {
  id: string;
  section: string;
  row_label: string;
  seat_label: string;
  category: string;
  sale_type: string;
  eticket_available: boolean;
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
  "order_tickets(id, section, row_label, seat_label, category, sale_type, eticket_available, price, booking_fee, sort_order)";

export function normalise(row: Order): Order {
  return {
    ...row,
    order_tickets: [...(row.order_tickets ?? [])]
      .map((t) => ({ ...t, price: Number(t.price), booking_fee: Number(t.booking_fee) }))
      .sort((a, b) => a.sort_order - b.sort_order),
  };
}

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

/** Accept legacy currency symbols and codes with amounts without crashing the order page. */
export function formatOrderAmount(value: number, currency: string): string {
  const label = currency.trim();
  const code = label.match(/^([a-z]{3})(?=$|[\s\d])/i)?.[1];
  if (code) {
    try {
      return new Intl.NumberFormat("en-SG", {
        style: "currency",
        currency: code.toUpperCase(),
        currencyDisplay: "narrowSymbol",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    } catch {
      // Preserve unfamiliar labels rather than hiding an entire order.
    }
  }
  if (["$", "€", "£", "¥"].includes(label)) return `${label}${value.toFixed(2)}`;
  return `${label || "SGD"} ${value.toFixed(2)}`;
}

/** "19 Dec 2026 (Sat), 07:00 pm" in Singapore time, the way tickets write event dates. */
export function formatEventDate(iso: string | null): string {
  if (!iso) return "Date to be announced";
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h12",
    timeZone: "Asia/Singapore",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = get("hour").padStart(2, "0");
  return `${get("day")} ${get("month")} ${get("year")} (${get("weekday")}), ${hour}:${get("minute")} ${get("dayPeriod").toLowerCase()}`;
}
