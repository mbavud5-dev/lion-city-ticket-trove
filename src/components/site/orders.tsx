import { useState } from "react";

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
        ? " \u2013 not a real order, not valid for entry"
        : " \u2013 This is not a real order. These tickets are not valid for entry."}
    </div>
  );
}

function EventMeta({ order }: { order: Pick<Order, "event_starts_at" | "venue_name"> }) {
  return (
    <>
      <div className="order-meta">
        <i className="fa fa-calendar" aria-hidden="true"></i>
        <span>{formatEventDate(order.event_starts_at)}</span>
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
        {[[ticket.category, ticket.sale_type].filter(Boolean).join(" / "), ticket.price ? `$${formatAmount(ticket.price)}` : ""]
          .filter(Boolean)
          .join(" ")}
      </p>
      <p className="order-line">
        <b>Booking Fee:</b> {formatAmount(ticket.booking_fee)}
      </p>
      <p className="order-line">
        <b>Subtotal:</b> {formatAmount(ticketSubtotal(ticket))}
      </p>
      {ticket.eticket_available ? (
        <p className="order-eticket">
          <i className="fa fa-mobile" aria-hidden="true"></i> E-ticket available
        </p>
      ) : null}
    </article>
  );
}

export function OrderSummary({ order }: { order: Order }) {
  return (
    <div className="order-summary">
      <div className="head">Ticket Qty.</div>
      <div className="val">{order.order_tickets.length} ticket(s)</div>
      <div className="head">Total</div>
      <div className="val total">
        {new Intl.NumberFormat("en-SG", {
          style: "currency",
          currency: order.currency,
          currencyDisplay: "narrowSymbol",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(orderTotal(order))}
      </div>
    </div>
  );
}

function formatOrderDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Singapore",
  }).format(new Date(iso));
}

/**
 * One order: a black "Order No" bar from edge to edge that folds the order,
 * then its order date, every ticket in full, and the Ticket Qty. / Total.
 */
export function OrderGroup({ order }: { order: Order }) {
  const [open, setOpen] = useState(true);
  const bodyId = `order-body-${order.id}`;
  const cancelled = order.status === "cancelled" || order.status === "refunded";
  return (
    <section className="order-group" aria-label={`Order ${order.order_number}`}>
      <button
        type="button"
        className="order-group-bar"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>Order No: {order.order_number}</span>
        <span aria-hidden="true">{open ? "-" : "+"}</span>
      </button>
      <div id={bodyId} className="order-group-body" hidden={!open}>
        <div className="order-summary order-date">
          <div className="head">Order Date</div>
          <div className="val">
            {formatOrderDate(order.created_at)}
            {cancelled ? (
              <>
                {" "}
                <OrderStatus status={order.status} />
              </>
            ) : null}
          </div>
        </div>
        {order.is_test ? <TestOrderNotice /> : null}
        <div className="order-group-tickets">
          {order.order_tickets.map((ticket) => (
            <TicketCard key={ticket.id} order={order} ticket={ticket} />
          ))}
        </div>
        <OrderSummary order={order} />
      </div>
    </section>
  );
}
