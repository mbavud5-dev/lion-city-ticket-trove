import { createFileRoute, notFound } from "@tanstack/react-router";

import { A } from "@/components/site/common";
import { OrderStatus, OrderSummary, TestOrderNotice, TicketCard } from "@/components/site/orders";
import { fetchMyOrder } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/account/orders/$orderNumber")({
  loader: async ({ params }) => {
    const order = await fetchMyOrder(params.orderNumber);
    if (!order) throw notFound();
    return order;
  },
  head: () => ({
    meta: [
      { title: "Order Tickets | Ticketmaster SG" },
      { name: "description", content: "The tickets in your Ticketmaster SG order." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderPage,
  errorComponent: () => (
    <section className="mainContent clearfix orders-page">
      <div className="orders-empty">
        <p>We couldn&rsquo;t load this order. Please refresh the page and try again.</p>
        <A className="btn btn-primary" href="/account/orders">
          My Orders
        </A>
      </div>
    </section>
  ),
  notFoundComponent: () => (
    <section className="mainContent clearfix orders-page">
      <div className="orders-empty">
        <h1>Order not found</h1>
        <p>We couldn&rsquo;t find that order on your account.</p>
        <A className="btn btn-primary" href="/account/orders">
          My Orders
        </A>
      </div>
    </section>
  ),
});

function OrderPage() {
  const order = Route.useLoaderData();
  return (
    <section className="mainContent clearfix orders-page">
      <div className="container">
        <div className="orders-list">
          <p>
            <A href="/account/orders">&lsaquo; My Orders</A>
          </p>
          <h1>Order {order.order_number}</h1>
          {order.is_test ? <TestOrderNotice /> : null}
          <p className="orders-sub">
            <OrderStatus status={order.status} />
          </p>
          <div className="order-ticket-scroll" role="region" aria-label="Order tickets" tabIndex={0}>
            {order.order_tickets.map((ticket) => (
              <TicketCard key={ticket.id} order={order} ticket={ticket} />
            ))}
          </div>
        </div>
        <OrderSummary order={order} />
      </div>
    </section>
  );
}
