import { A } from "@/components/site/common";
import { type Order, type OrderTicket, formatAmount, formatEventDate, orderTotal, ticketSubtotal } from "@/lib/orders";

function statusLabel(status: string) {
  return status.replace(/_/g, " ");
}

export function OrderStatus({ status }: { status: string }) {
  const cancelled = status === "cancelled" || status === "refunded";
  return <span className={"order-status" + (cancelled ? " is-cancelled" : "")}>{statusLabel(status)}</span>;
}

/** Shown on every order and ticket an administrator made for testing. */
export function TestOrderNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div className={"test-order-notice" + (compact ? " is-compact" : "")} role="note">
      <strong>TEST ORDER</strong>
      {compact
        ? " \u2013 not a real order"
        : " \u2013 This is not a real order. These tickets are not valid for entry."}
    </div>
  );
}

function EventMeta({ order }: { order: Pick<Order, "event_starts_at" | "venue_name"> }) {
  return (
    <>
      <div className="order-meta">
        <i className="fa fa-calendar" aria-hidden="true"></i>
        <span>
          {formatEventDate(order.event_starts_at)}
          {order.venue_name ? ` \u00b7 ${order.venue_name}` : ""}
        </span>
      </div>
      {order.venue_name ? (
        <div className="order-meta">
          <i className="fa fa-map-marker" aria-hidden="true"></i>
          <span>{order.venue_name}</span>
        </div>
      ) : null}
    </>
  );
}

/** One ticket: event, Seat Info, Ticket Info, Booking Fee and Subtotal. */
export function TicketCard({ order, ticket }: { order: Order; ticket: OrderTicket }) {
  const seat = [ticket.row_label && `Row ${ticket.row_label}`, ticket.seat_label && `Seat ${ticket.seat_label}`]
    .filter(Boolean)
    .join(", ");
  return (
    <article className="order-card" aria-label={`Ticket for ${order.event_title}`}>
      {order.is_test ? <TestOrderNotice /> : null}
      <h2>{order.event_title}</h2>
      <EventMeta order={order} />
      <div className="order-label">Seat Info</div>
      <p className="order-value">{ticket.section || "General admission"}</p>
      {seat ? <p className="order-value">{seat}</p> : null}
      <div className="order-label">Ticket Info</div>
      <p className="order-value">
        {[ticket.category, ticket.price ? `$${formatAmount(ticket.price)}` : ""].filter(Boolean).join(" ")}
      </p>
      <p className="order-line">
        <b>Booking Fee:</b> {formatAmount(ticket.booking_fee)}
      </p>
      <p className="order-line">
        <b>Subtotal:</b> {formatAmount(ticketSubtotal(ticket))}
      </p>
    </article>
  );
}

export function OrderSummary({ order }: { order: Order }) {
  return (
    <div className="order-summary">
      <div className="head">Ticket Qty.</div>
      <div className="val">{order.order_tickets.length} ticket(s)</div>
      <div className="head">Total</div>
      <div className="val total">{formatAmount(orderTotal(order))}</div>
    </div>
  );
}

/** A row in the order list that opens the order's tickets. */
export function OrderListCard({ order }: { order: Order }) {
  const count = order.order_tickets.length;
  return (
    <A className="order-card order-link-card" href={`/account/orders/${encodeURIComponent(order.order_number)}`}>
      {order.is_test ? <TestOrderNotice compact /> : null}
      <div className="d-flex justify-content-between align-items-start" style={{ gap: 12 }}>
        <h2>{order.event_title}</h2>
        <OrderStatus status={order.status} />
      </div>
      <EventMeta order={order} />
      <div className="order-meta">
        <i className="fa fa-ticket" aria-hidden="true"></i>
        <span>Order {order.order_number}</span>
      </div>
      <div className="order-foot">
        <span>
          {count} ticket(s) &middot; <span style={{ color: "#026cdf", fontWeight: 700 }}>View tickets &rsaquo;</span>
        </span>
        <span className="amt">{formatAmount(orderTotal(order))}</span>
      </div>
    </A>
  );
}
