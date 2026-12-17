import { createFileRoute } from "@tanstack/react-router";

import { A } from "@/components/site/common";
import { OrderStatus, OrderSummary, TicketCard } from "@/components/site/orders";
import { fetchMyOrders } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/account/orders/")({
  loader: () => fetchMyOrders(),
  head: () => ({
    meta: [
      { title: "My Orders | Ticketmaster SG" },
      { name: "description", content: "Your Ticketmaster SG orders and tickets." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrdersPage,
  errorComponent: () => (
    <section className="mainContent clearfix orders-page">
      <div className="orders-empty">
        <h1>My Orders</h1>
        <p>We couldn&rsquo;t load your orders. Please refresh the page and try again.</p>
      </div>
    </section>
  ),
  notFoundComponent: () => null,
});

function OrdersPage() {
  const orders = Route.useLoaderData();
  return (
    <section className="mainContent clearfix orders-page">
      <div className="container">
        <div className="orders-list">
          <h1>My Orders</h1>
          <p className="orders-sub">All the tickets in your orders.</p>
        </div>
        {orders.length === 0 ? (
          <div className="orders-empty">
            <p>You don&rsquo;t have any orders yet.</p>
            <A className="btn btn-primary" href="/activity">
              Browse events
            </A>
          </div>
        ) : (
          orders.map((order) => (
            <section key={order.id} className="order-group" aria-label={`Order ${order.order_number}`}>
              <div className="orders-list">
                <div className="order-group-head">
                  <A href={`/account/orders/${encodeURIComponent(order.order_number)}`}>Order {order.order_number}</A>
                  <OrderStatus status={order.status} />
                </div>
                {order.order_tickets.map((ticket) => (
                  <TicketCard key={ticket.id} order={order} ticket={ticket} />
                ))}
              </div>
              <OrderSummary order={order} />
            </section>
          ))
        )}
      </div>
    </section>
  );
}
