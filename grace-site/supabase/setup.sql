-- Run this ONCE in Supabase: SQL Editor > New query > paste > Run.
create table if not exists site_settings (id int primary key default 1 check (id = 1), data jsonb not null default '{}');
insert into site_settings (id, data) values (1, '{}') on conflict do nothing;

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null, category text, description text, image_url text, link_url text,
  sort int default 0, published boolean default true, created_at timestamptz default now());

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text, phone text, email text, service text, message text, created_at timestamptz default now());

alter table site_settings enable row level security;
alter table projects enable row level security;
alter table leads enable row level security;

create policy "public reads settings" on site_settings for select using (true);
create policy "admin writes settings" on site_settings for all to authenticated using (true) with check (true);
create policy "public reads published projects" on projects for select using (published = true);
create policy "admin manages projects" on projects for all to authenticated using (true) with check (true);
create policy "anyone sends a request" on leads for insert to anon, authenticated
  with check (char_length(name) < 200 and char_length(phone) < 40 and char_length(message) < 3000);
create policy "admin reads requests" on leads for select to authenticated using (true);
create policy "admin deletes requests" on leads for delete to authenticated using (true);

insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy "public reads media" on storage.objects for select using (bucket_id = 'media');
create policy "admin uploads media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "admin updates media" on storage.objects for update to authenticated using (bucket_id = 'media');
create policy "admin deletes media" on storage.objects for delete to authenticated using (bucket_id = 'media');
