import { useEffect, useState } from "react";
import { useRouter } from "@tanstack/react-router";

import { A } from "@/components/site/common";
import { TestOrderNotice } from "@/components/site/orders";
import {
  type Customer,
  type OrderInput,
  type TicketInput,
  ORDER_STATUSES,
  deleteTestOrder,
  isoToLocal,
  listCustomers,
  localToIso,
  newTestOrderNumber,
  parseAmount,
  saveTestOrder,
} from "@/lib/admin-orders";
import type { Order } from "@/lib/orders";
import { EVENTS, VENUES } from "@/lib/site-data";

const CATEGORY_HINTS = ["VIP", "Soundcheck VIP", "CAT 1", "CAT 2", "CAT 3", "CAT 4", "Standard", "General Admission"];
const SALE_TYPE_HINTS = [
  "Weverse Presale - VIP",
  "Weverse Presale - CAT 1",
  "Soundcheck VIP",
  "Fan Club Presale",
  "Live Nation Presale",
  "General Sale",
];

/** A ticket as typed in the form: amounts stay text until the order is saved. */
type FormTicket = Omit<TicketInput, "price" | "booking_fee"> & { price: string; booking_fee: string };

const emptyTicket = (): FormTicket => ({
  section: "",
  row_label: "",
  seat_label: "",
  category: "",
  sale_type: "",
  eticket_available: true,
  price: "",
  booking_fee: "",
});

type Props = { order?: Order };

/** Create or edit a test order and its tickets. Every order saved from here is flagged as a test order. */
export function AdminOrderForm({ order }: Props) {
  const router = useRouter();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [userId, setUserId] = useState(order?.user_id ?? "");
  const [orderNumber, setOrderNumber] = useState(order?.order_number ?? newTestOrderNumber());
  const [eventTitle, setEventTitle] = useState(order?.event_title ?? "");
  const [startsAt, setStartsAt] = useState(isoToLocal(order?.event_starts_at ?? null));
  const [venue, setVenue] = useState(order?.venue_name ?? "");
  const [currency, setCurrency] = useState(order?.currency ?? "SGD");
  const [status, setStatus] = useState(order?.status ?? "confirmed");
  const [tickets, setTickets] = useState<FormTicket[]>(
    order?.order_tickets.length
      ? order.order_tickets.map((t) => ({
          section: t.section,
          row_label: t.row_label,
          seat_label: t.seat_label,
          category: t.category,
          sale_type: t.sale_type,
          eticket_available: t.eticket_available,
          price: String(t.price),
          booking_fee: String(t.booking_fee),
        }))
      : [emptyTicket()],
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void listCustomers()
      .then(setCustomers)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Could not load customers."));
  }, []);

  const update = (index: number, patch: Partial<FormTicket>) =>
    setTickets((list) => list.map((t, i) => (i === index ? { ...t, ...patch } : t)));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!userId) return setError("Choose the customer this test order is for.");
    if (!eventTitle.trim()) return setError("Enter the event name.");
    if (!orderNumber.trim()) return setError("Enter an order number.");
    const parsed: TicketInput[] = [];
    for (const [i, t] of tickets.entries()) {
      const price = parseAmount(t.price);
      const fee = parseAmount(t.booking_fee);
      if (price === null) return setError(`Ticket ${i + 1}: enter the price as a number, for example 328 or 328.50.`);
      if (fee === null) return setError(`Ticket ${i + 1}: enter the booking fee as a number, for example 10 or 10.50.`);
      parsed.push({ ...t, price, booking_fee: fee });
    }
    setBusy(true);
    try {
      const input: OrderInput = {
        id: order?.id,
        user_id: userId,
        order_number: orderNumber,
        event_title: eventTitle,
        event_starts_at: localToIso(startsAt),
        venue_name: venue,
        currency,
        status,
        tickets: parsed,
      };
      await saveTestOrder(input);
      router.history.push("/admin/orders");
    } catch (e) {
      const message = e instanceof Error ? e.message : "";
      setError(
        /duplicate key|orders_order_number_key/i.test(message)
          ? "That order number is already used. Change the order number and try again."
          : message || "Could not save the order.",
      );
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!order || !window.confirm("Delete this test order and its tickets?")) return;
    setBusy(true);
    try {
      await deleteTestOrder(order.id);
      router.history.push("/admin/orders");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not delete the order.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={(e) => void submit(e)} className="admin-wrap" noValidate>
      <TestOrderNotice />
      <p>
        Orders saved here are always marked <b>TEST ORDER</b>, and the customer sees that label on the order and on every ticket.
      </p>
      <div className="admin-form">
        <h2>Order</h2>
        <div className="admin-grid">
          <div>
            <label htmlFor="ao-customer">Customer account</label>
            <select id="ao-customer" value={userId} onChange={(e) => setUserId(e.target.value)} required>
              <option value="">Choose a customer…</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {[c.first_name, c.last_name].filter(Boolean).join(" ")
                    ? `${[c.first_name, c.last_name].filter(Boolean).join(" ")} (${c.email})`
                    : c.email}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ao-number">Order number</label>
            <input id="ao-number" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} />
          </div>
          <div>
            <label htmlFor="ao-event">Event name</label>
            <input
              id="ao-event"
              list="ao-events"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              required
            />
            <datalist id="ao-events">
              {EVENTS.map((ev) => (
                <option key={ev.slug} value={ev.title} />
              ))}
            </datalist>
          </div>
          <div>
            <label htmlFor="ao-date">Event date and time (Singapore)</label>
            <input id="ao-date" type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} />
          </div>
          <div>
            <label htmlFor="ao-venue">Venue</label>
            <input id="ao-venue" list="ao-venues" value={venue} onChange={(e) => setVenue(e.target.value)} />
            <datalist id="ao-venues">
              {VENUES.map((v) => (
                <option key={v.slug} value={v.title} />
              ))}
            </datalist>
          </div>
          <div>
            <label htmlFor="ao-currency">Currency</label>
            <input id="ao-currency" value={currency} onChange={(e) => setCurrency(e.target.value)} />
          </div>
          <div>
            <label htmlFor="ao-status">Status</label>
            <select id="ao-status" value={status} onChange={(e) => setStatus(e.target.value)}>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="admin-form">
        <h2>Tickets</h2>
        <datalist id="ao-categories">
          {CATEGORY_HINTS.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        <datalist id="ao-sale-types">
          {SALE_TYPE_HINTS.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        {tickets.map((t, i) => (
          <div className="admin-ticket" key={i}>
            <div className="admin-grid">
              <div>
                <label htmlFor={`t-cat-${i}`}>Ticket type (e.g. VIP)</label>
                <input
                  id={`t-cat-${i}`}
                  list="ao-categories"
                  value={t.category}
                  onChange={(e) => update(i, { category: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`t-sale-${i}`}>Sale type (e.g. Weverse Presale - VIP)</label>
                <input
                  id={`t-sale-${i}`}
                  list="ao-sale-types"
                  value={t.sale_type}
                  onChange={(e) => update(i, { sale_type: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`t-sec-${i}`}>Section</label>
                <input id={`t-sec-${i}`} value={t.section} onChange={(e) => update(i, { section: e.target.value })} />
              </div>
              <div>
                <label htmlFor={`t-row-${i}`}>Row</label>
                <input
                  id={`t-row-${i}`}
                  value={t.row_label}
                  onChange={(e) => update(i, { row_label: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`t-seat-${i}`}>Seat</label>
                <input
                  id={`t-seat-${i}`}
                  value={t.seat_label}
                  onChange={(e) => update(i, { seat_label: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`t-price-${i}`}>Price</label>
                <input
                  id={`t-price-${i}`}
                  inputMode="decimal"
                  placeholder="0.00"
                  value={t.price}
                  onChange={(e) => update(i, { price: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`t-fee-${i}`}>Booking fee</label>
                <input
                  id={`t-fee-${i}`}
                  inputMode="decimal"
                  placeholder="0.00"
                  value={t.booking_fee}
                  onChange={(e) => update(i, { booking_fee: e.target.value })}
                />
              </div>
            </div>
            <label className="admin-check" htmlFor={`t-eticket-${i}`}>
              <input
                id={`t-eticket-${i}`}
                type="checkbox"
                checked={t.eticket_available}
                onChange={(e) => update(i, { eticket_available: e.target.checked })}
              />{" "}
              E-ticket available
            </label>
            {tickets.length > 1 ? (
              <button
                type="button"
                className="btn btn-default"
                style={{ marginTop: 10 }}
                onClick={() => setTickets((list) => list.filter((_, idx) => idx !== i))}
              >
                Remove ticket
              </button>
            ) : null}
          </div>
        ))}
        <button type="button" className="btn btn-default" onClick={() => setTickets((l) => [...l, emptyTicket()])}>
          Add another ticket
        </button>
      </div>

      {error ? (
        <p className="admin-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="admin-actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Saving\u2026" : order ? "Save changes" : "Create order"}
        </button>
        <A className="btn btn-default" href="/admin/orders">
          Cancel
        </A>
        {order ? (
          <button type="button" className="btn btn-default" onClick={() => void remove()} disabled={busy}>
            Delete order
          </button>
        ) : null}
      </div>
    </form>
  );
}
