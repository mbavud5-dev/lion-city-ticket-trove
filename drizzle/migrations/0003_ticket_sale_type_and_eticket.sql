ALTER TABLE public.order_tickets
  ADD COLUMN sale_type text NOT NULL DEFAULT '',
  ADD COLUMN eticket_available boolean NOT NULL DEFAULT true;