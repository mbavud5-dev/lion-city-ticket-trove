create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
alter table public.user_roles enable row level security;
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

create function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "Users read own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

alter table public.orders add column is_test boolean not null default false;
comment on column public.orders.is_test is 'True for orders made by an administrator for testing; shown to customers as not a real order.';

grant select, insert, update, delete on public.orders to authenticated;
grant select, insert, update, delete on public.order_tickets to authenticated;
grant all on public.orders, public.order_tickets to service_role;

drop policy "Customers read own orders" on public.orders;
create policy "Customers and admins read orders" on public.orders
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins create test orders" on public.orders
  for insert to authenticated
  with check (is_test and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins edit test orders" on public.orders
  for update to authenticated
  using (is_test and (select public.has_role((select auth.uid()), 'admin')))
  with check (is_test and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete test orders" on public.orders
  for delete to authenticated
  using (is_test and (select public.has_role((select auth.uid()), 'admin')));

drop policy "Customers read own order tickets" on public.order_tickets;
create policy "Customers and admins read order tickets" on public.order_tickets
  for select to authenticated
  using (
    order_id in (select id from public.orders where user_id = (select auth.uid()))
    or (select public.has_role((select auth.uid()), 'admin'))
  );
create policy "Admins create test tickets" on public.order_tickets
  for insert to authenticated
  with check (
    (select public.has_role((select auth.uid()), 'admin'))
    and order_id in (select id from public.orders where is_test)
  );
create policy "Admins edit test tickets" on public.order_tickets
  for update to authenticated
  using (
    (select public.has_role((select auth.uid()), 'admin'))
    and order_id in (select id from public.orders where is_test)
  )
  with check (
    (select public.has_role((select auth.uid()), 'admin'))
    and order_id in (select id from public.orders where is_test)
  );
create policy "Admins delete test tickets" on public.order_tickets
  for delete to authenticated
  using (
    (select public.has_role((select auth.uid()), 'admin'))
    and order_id in (select id from public.orders where is_test)
  );

create function public.admin_list_customers()
returns table (id uuid, email text, first_name text, last_name text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.has_role(auth.uid(), 'admin') then
    raise exception 'Not allowed';
  end if;
  return query
    select u.id, u.email::text, coalesce(p.first_name, ''), coalesce(p.last_name, '')
    from auth.users u left join public.profiles p on p.id = u.id
    order by u.email
    limit 1000;
end $$;
revoke execute on function public.admin_list_customers() from public, anon;
grant execute on function public.admin_list_customers() to authenticated, service_role;

create function public.grant_bootstrap_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if lower(new.email) = 'ronaldotwomwa@gmail.com' and new.email_confirmed_at is not null then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
revoke execute on function public.grant_bootstrap_admin() from public, anon, authenticated;

create trigger grant_bootstrap_admin_trg
  after insert or update of email, email_confirmed_at on auth.users
  for each row execute function public.grant_bootstrap_admin();

create index order_tickets_order_id_idx on public.order_tickets (order_id);
create index orders_user_created_idx on public.orders (user_id, created_at desc);