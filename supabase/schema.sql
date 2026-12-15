-- Run this once in Supabase Dashboard > SQL Editor.
-- It creates a publicly readable menu, restricted admin writes, and public menu photos.

create schema if not exists private;

create table if not exists public.menu_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_catalog (
  id text primary key check (id = 'primary'),
  catalog jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function private.is_menu_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.menu_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function private.is_menu_admin() from public;
grant usage on schema private to anon, authenticated;
grant execute on function private.is_menu_admin() to anon, authenticated;

alter table public.menu_admins enable row level security;
alter table public.menu_catalog enable row level security;

revoke all on table public.menu_admins from anon, authenticated;
revoke all on table public.menu_catalog from anon, authenticated;
grant select on table public.menu_catalog to anon, authenticated;
grant insert, update on table public.menu_catalog to authenticated;
grant select on table public.menu_admins to authenticated;

drop policy if exists "Admins can see their own designation" on public.menu_admins;
create policy "Admins can see their own designation"
on public.menu_admins for select to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Anyone can read the menu" on public.menu_catalog;
create policy "Anyone can read the menu"
on public.menu_catalog for select to anon, authenticated
using (true);

drop policy if exists "Admins can create the menu" on public.menu_catalog;
create policy "Admins can create the menu"
on public.menu_catalog for insert to authenticated
with check ((select private.is_menu_admin()));

drop policy if exists "Admins can update the menu" on public.menu_catalog;
create policy "Admins can update the menu"
on public.menu_catalog for update to authenticated
using ((select private.is_menu_admin()))
with check ((select private.is_menu_admin()));

insert into storage.buckets (id, name, public)
values ('menu-images', 'menu-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Anyone can view menu images" on storage.objects;
create policy "Anyone can view menu images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'menu-images');

drop policy if exists "Admins can upload menu images" on storage.objects;
create policy "Admins can upload menu images"
on storage.objects for insert to authenticated
with check (bucket_id = 'menu-images' and (select private.is_menu_admin()));

drop policy if exists "Admins can update menu images" on storage.objects;
create policy "Admins can update menu images"
on storage.objects for update to authenticated
using (bucket_id = 'menu-images' and (select private.is_menu_admin()))
with check (bucket_id = 'menu-images' and (select private.is_menu_admin()));

drop policy if exists "Admins can delete menu images" on storage.objects;
create policy "Admins can delete menu images"
on storage.objects for delete to authenticated
using (bucket_id = 'menu-images' and (select private.is_menu_admin()));

do $$
begin
  alter publication supabase_realtime add table public.menu_catalog;
exception
  when duplicate_object then null;
end $$;

-- After creating the first Auth user in Dashboard > Authentication > Users,
-- replace the placeholder and run this once to grant that user admin access:
-- insert into public.menu_admins (user_id) values ('AUTH_USER_UUID_HERE');
