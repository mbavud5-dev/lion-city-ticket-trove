import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { A } from "@/components/site/common";
import { OrderStatus } from "@/components/site/orders";
import { fetchAllOrders, listCustomers } from "@/lib/admin-orders";
import { formatAmount, formatEventDate, orderTotal, ticketQuantity } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/admin/orders/")({
  loader: async () => {
    const [orders, customers] = await Promise.all([fetchAllOrders(), listCustomers()]);
    return { orders, customers };
  },
  component: AdminOrders,
  errorComponent: () => (
    <section className="mainContent clearfix orders-page admin-page">
      <div className="orders-empty">
        <p>We couldn&rsquo;t load the orders. Please refresh the page and try again.</p>
      </div>
    </section>
  ),
  notFoundComponent: () => null,
});

function AdminOrders() {
  const { orders, customers } = Route.useLoaderData();
  const [query, setQuery] = useState("");
  const emailOf = useMemo(() => new Map(customers.map((c) => [c.id, c.email])), [customers]);
  const q = query.trim().toLowerCase();
  const shown = orders.filter(
    (o) =>
      !q ||
      [o.order_number, o.event_title, o.venue_name, emailOf.get(o.user_id) ?? ""].some((v) =>
        v.toLowerCase().includes(q),
      ),
  );
  return (
    <section className="mainContent clearfix orders-page admin-page">
      <div className="container">
        <div className="admin-wrap">
          <div className="admin-bar">
            <h1>Admin &ndash; Orders</h1>
            <A className="btn btn-primary" href="/admin/orders/new">
              Create order
            </A>
          </div>
          <p className="orders-sub">
            You can view every order. You can create, edit and delete only orders marked TEST, which customers see
            labelled as not real orders.
          </p>
          <div className="admin-search" style={{ marginBottom: 12 }}>
            <label htmlFor="admin-search">Search</label>
            <input
              id="admin-search"
              value={query}
              placeholder="Order number, event, venue or email"
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {shown.length === 0 ? (
            <div className="orders-empty">
              <p>No orders found.</p>
            </div>
          ) : (
            <div className="admin-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Event</th>
                    <th>Tickets</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((o) => (
                    <tr key={o.id}>
                      <td>
                        {o.order_number}
                        {o.is_test ? (
                          <div>
                            <span className="order-status" style={{ background: "#fff4cc", color: "#5c4400" }}>
                              Test order
                            </span>
                          </div>
                        ) : null}
                      </td>
                      <td>{emailOf.get(o.user_id) ?? "Unknown"}</td>
                      <td>
                        {o.event_title}
                        <div style={{ color: "#6b6b6b" }}>
                          {formatEventDate(o.event_starts_at)}
                          {o.venue_name ? ` \u00b7 ${o.venue_name}` : ""}
                        </div>
                      </td>
                      <td>{ticketQuantity(o)}</td>
                      <td>
                        {o.currency} {formatAmount(orderTotal(o))}
                      </td>
                      <td>
                        <OrderStatus status={o.status} />
                      </td>
                      <td>
                        {o.is_test ? (
                          <A href={`/admin/orders/${o.id}`}>Edit</A>
                        ) : (
                          <span style={{ color: "#6b6b6b" }}>Read only</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
