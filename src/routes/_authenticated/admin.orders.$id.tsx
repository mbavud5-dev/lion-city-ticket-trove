import { createFileRoute, notFound } from "@tanstack/react-router";

import { A } from "@/components/site/common";
import { AdminOrderForm } from "@/components/site/AdminOrderForm";
import { fetchOrderById } from "@/lib/admin-orders";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const Route = createFileRoute("/_authenticated/admin/orders/$id")({
  loader: async ({ params }) => {
    if (!UUID.test(params.id)) throw notFound();
    const order = await fetchOrderById(params.id);
    if (!order || !order.is_test) throw notFound();
    return order;
  },
  component: EditOrder,
  errorComponent: () => (
    <section className="mainContent clearfix orders-page admin-page">
      <div className="orders-empty">
        <p>We couldn&rsquo;t load this order. Please refresh the page and try again.</p>
      </div>
    </section>
  ),
  notFoundComponent: () => (
    <section className="mainContent clearfix orders-page admin-page">
      <div className="orders-empty">
        <h1>Order not found</h1>
        <p>This order does not exist, or it is a real order that cannot be edited here.</p>
        <A className="btn btn-primary" href="/admin/orders">
          Back to orders
        </A>
      </div>
    </section>
  ),
});

function EditOrder() {
  const order = Route.useLoaderData();
  return (
    <section className="mainContent clearfix orders-page admin-page">
      <div className="container">
        <div className="admin-wrap">
          <p>
            <A href="/admin/orders">&lsaquo; Admin &ndash; Orders</A>
          </p>
          <h1>Edit test order {order.order_number}</h1>
          <AdminOrderForm key={order.id} order={order} />
        </div>
      </div>
    </section>
  );
}
