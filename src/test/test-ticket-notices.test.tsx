import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { OrderGroup, OrderSummary, TicketCard, TestOrderNotice } from "@/components/site/orders";
import type { Order } from "@/lib/orders";

afterEach(cleanup);

const order: Order = {
  id: "test-order", order_number: "TEST-REVIEW", event_title: "Sample event",
  event_starts_at: null, venue_name: "Sample venue", currency: "SGD",
  status: "confirmed", is_test: true, user_id: "test-customer",
  created_at: "2026-12-17T12:00:00Z",
  order_tickets: [{ id: "test-ticket", section: "General admission", row_label: "A",
    seat_label: "1", category: "Standard", price: 10, booking_fee: 1, sort_order: 0 }],
};

describe("Test tickets", () => {
  it("keeps the non-entry warning in the compact notice", () => {
    render(<TestOrderNotice compact />);
    expect(screen.getByRole("note")).toHaveTextContent("TEST ORDER – not a real order, not valid for entry");
  });

  it("labels both the order and every ticket without offering transfers", () => {
    render(<OrderGroup order={order} />);
    const notices = screen.getAllByRole("note");
    expect(notices).toHaveLength(2);
    for (const notice of notices) {
      expect(notice).toHaveTextContent("TEST ORDER – This is not a real order. These tickets are not valid for entry.");
    }
    expect(screen.queryByRole("button", { name: /Transfer tickets/ })).not.toBeInTheDocument();
  });

  it("does not offer the demo transfer option for real tickets", () => {
    const ticket = order.order_tickets[0];
    if (!ticket) throw new Error("Missing test fixture");
    render(<TicketCard order={{ ...order, is_test: false }} ticket={ticket} />);
    expect(screen.queryByRole("button", { name: /Transfer tickets/ })).not.toBeInTheDocument();
  });

  it("shows the total with a currency symbol and two decimal places", () => {
    const ticket = order.order_tickets[0];
    if (!ticket) throw new Error("Missing test fixture");
    render(<OrderSummary order={{ ...order, order_tickets: [
      { ...ticket, price: 388, booking_fee: 20 },
      { ...ticket, id: "second-ticket", price: 388, booking_fee: 20 },
    ] }} />);
    expect(screen.getByText("$816.00", { exact: true })).toBeInTheDocument();
  });
});