CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  order_number text NOT NULL UNIQUE,
  event_title text NOT NULL,
  event_starts_at timestamptz,
  venue_name text NOT NULL DEFAULT '',
  currency text NOT NULL DEFAULT 'SGD',
  status text NOT NULL DEFAULT 'confirmed',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.order_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  section text NOT NULL DEFAULT '',
  row_label text NOT NULL DEFAULT '',
  seat_label text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  price numeric(10,2) NOT NULL DEFAULT 0,
  booking_fee numeric(10,2) NOT NULL DEFAULT 0,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX orders_user_id_created_at_idx ON public.orders (user_id, created_at DESC);
CREATE INDEX order_tickets_order_id_sort_idx ON public.order_tickets (order_id, sort_order);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Customers read own orders" ON public.orders
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Customers read own order tickets" ON public.order_tickets
  FOR SELECT TO authenticated
  USING (order_id IN (SELECT id FROM public.orders WHERE user_id = (SELECT auth.uid())));

GRANT SELECT ON public.orders TO authenticated;
GRANT SELECT ON public.order_tickets TO authenticated;
GRANT ALL ON public.orders TO service_role;
GRANT ALL ON public.order_tickets TO service_role;