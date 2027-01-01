-- =====================================================================
--  0005: pengaturan situs (tema tampilan)
--  Aman dijalankan berulang. Jalankan setelah setup-lengkap.sql / migrasi 0004.
-- =====================================================================

create table if not exists public.site_settings (
  key        text primary key,
  value      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.site_settings enable row level security;

grant select, insert, update on public.site_settings to authenticated;
grant all on public.site_settings to service_role;

-- Staf boleh membaca pengaturan; hanya admin yang boleh mengubah.
drop policy if exists "staf baca pengaturan situs" on public.site_settings;
create policy "staf baca pengaturan situs" on public.site_settings
  for select to authenticated
  using (public.current_user_role() is not null);

drop policy if exists "admin kelola pengaturan situs" on public.site_settings;
create policy "admin kelola pengaturan situs" on public.site_settings
  for all to authenticated
  using (public.current_user_role() = 'admin')
  with check (public.current_user_role() = 'admin');

insert into public.site_settings (key, value)
values ('theme', '{"mode":"preset","preset":"biru-embun"}'::jsonb)
on conflict (key) do nothing;
