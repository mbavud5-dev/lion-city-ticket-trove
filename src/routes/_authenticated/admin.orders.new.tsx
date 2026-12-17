import { createFileRoute } from "@tanstack/react-router";

import { A } from "@/components/site/common";
import { AdminOrderForm } from "@/components/site/AdminOrderForm";

export const Route = createFileRoute("/_authenticated/admin/orders/new")({
  component: NewOrder,
});

function NewOrder() {
  return (
    <section className="mainContent clearfix orders-page admin-page">
      <div className="container">
        <div className="admin-wrap">
          <p>
            <A href="/admin/orders">&lsaquo; Admin &ndash; Orders</A>
          </p>
          <h1>Create test order</h1>
          <AdminOrderForm />
        </div>
      </div>
    </section>
  );
}
