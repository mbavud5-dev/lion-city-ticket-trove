import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { OrderSummary, TicketCard } from "@/components/site/orders";
import { type Order, formatEventDate, formatOrderAmount, seatCount } from "@/lib/orders";

afterEach(cleanup);

const base: Order = {
  id: "o", order_number: "TEST-1", event_title: "Sample event",
  event_starts_at: "2026-12-19T11:00:00Z", venue_name: "National Stadium", currency: "SGD",
  status: "confirmed", is_test: true, user_id: "u", created_at: "2026-12-17T12:00:00Z",
  order_tickets: [],
};
const ticket = { id: "t", section: "PC4", row_label: "2", seat_label: "2", category: "VIP",
  sale_type: "Weverse Presale - VIP", eticket_available: true, price: 388, booking_fee: 20, sort_order: 0 };

describe("Ticket details", () => {
  it.each(["$", "SGD345", "SGD 463", "SGD 500", "SGD360"])("renders totals for legacy currency %s without throwing", (currency) => {
    render(<OrderSummary order={{ ...base, currency, order_tickets: [ticket] }} />);
    expect(screen.getByText("$408.00")).toBeInTheDocument();
  });

  it("keeps unfamiliar currency labels readable without crashing", () => {
    expect(formatOrderAmount(408, "unknown")).toBe("unknown 408.00");
  });

  it("shows the order total with its currency symbol and two decimal places", () => {
    const { rerender } = render(<OrderSummary order={{ ...base, order_tickets: [ticket, { ...ticket, id: "t2" }] }} />);
    expect(screen.getByText("$816.00")).toBeInTheDocument();
    rerender(<OrderSummary order={{ ...base, currency: "EUR", order_tickets: [ticket] }} />);
    expect(screen.getByText("€408.00")).toBeInTheDocument();
  });

  it("counts every seat of one entry as a ticket and charges price and fee per seat", () => {
    const seats = { ...ticket, row_label: "32", seat_label: "1, 2,3" };
    expect(seatCount(seats)).toBe(3);
    expect(seatCount({ seat_label: "5-8" })).toBe(4);
    expect(seatCount({ seat_label: "" })).toBe(1);
    const order = { ...base, order_tickets: [seats] };
    render(<><TicketCard order={order} ticket={seats} /><OrderSummary order={order} /></>);
    expect(screen.getByText("Row 32, Seat 1, 2,3")).toBeInTheDocument();
    expect(screen.getByText("3 ticket(s)")).toBeInTheDocument();
    expect(screen.getAllByText("$1,224.00")).toHaveLength(2); // subtotal and total
  });

  it("writes the event date with the day of the week, in Singapore time", () => {
    expect(formatEventDate("2026-12-19T11:00:00Z")).toBe("19 Dec 2026 (Sat), 07:00 pm");
  });

  it("shows ticket type and sale type together with the price", () => {
    render(<TicketCard order={base} ticket={ticket} />);
    expect(screen.getByText("VIP / Weverse Presale - VIP $388.00")).toBeInTheDocument();
  });

  it("shows the booking fee and subtotal with the order's currency", () => {
    const { container, rerender } = render(<TicketCard order={base} ticket={ticket} />);
    expect(container).toHaveTextContent("Booking Fee: $20.00");
    expect(container).toHaveTextContent("Subtotal: $408.00");
    rerender(<TicketCard order={{ ...base, currency: "EUR" }} ticket={ticket} />);
    expect(container).toHaveTextContent("Booking Fee: €20.00");
  });

  it("never shows E-ticket availability, including on older tickets with the flag enabled", () => {
    const { rerender } = render(<TicketCard order={base} ticket={ticket} />);
    expect(screen.queryByText(/E-ticket available/)).toBeNull();
    rerender(<TicketCard order={base} ticket={{ ...ticket, eticket_available: false }} />);
    expect(screen.queryByText(/E-ticket available/)).toBeNull();
  });
});
