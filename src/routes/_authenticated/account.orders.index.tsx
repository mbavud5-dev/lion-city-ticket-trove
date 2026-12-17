import { createFileRoute } from "@tanstack/react-router";

import { A } from "@/components/site/common";
import { OrderListCard } from "@/components/site/orders";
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
          <p className="orders-sub">Tap an order to see its tickets.</p>
        </div>
        {orders.length === 0 ? (
          <div className="orders-empty">
            <p>You don&rsquo;t have any orders yet.</p>
            <A className="btn btn-primary" href="/activity">
              Browse events
            </A>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <OrderListCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
