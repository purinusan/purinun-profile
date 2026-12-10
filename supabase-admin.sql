create table if not exists public.profile_developer_access (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);

alter table public.profile_developer_access enable row level security;
revoke all on table public.profile_developer_access from anon, authenticated;

create or replace function public.is_profile_developer()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profile_developer_access
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_profile_developer() from public, anon, authenticated;
grant execute on function public.is_profile_developer() to authenticated;

create table if not exists public.profile_public_settings (
  id smallint primary key default 1 check (id = 1),
  status text not null default 'online'
    check (status in ('online', 'gaming', 'away')),
  daily_message text not null default ''
    check (char_length(daily_message) <= 160),
  party_headline text not null default 'いっしょに遊ぼう！'
    check (char_length(btrim(party_headline)) between 1 and 60),
  party_message text not null default '遊びたいゲームを選んで、SNSから気軽に声をかけてね。'
    check (char_length(btrim(party_message)) between 1 and 200),
  party_games text not null default E'Fortnite\nVRChat\nMinecraft\nRoblox\nApex Legends\nGrand Theft Auto\nその他'
    check (char_length(btrim(party_games)) between 1 and 600),
  updated_at timestamptz not null default now()
);

insert into public.profile_public_settings (id)
values (1)
on conflict (id) do nothing;

alter table public.profile_public_settings enable row level security;
revoke all on table public.profile_public_settings from anon, authenticated;
grant select on table public.profile_public_settings to anon, authenticated;
grant update (status, daily_message, party_headline, party_message, party_games, updated_at)
  on table public.profile_public_settings to authenticated;

drop policy if exists "Public can read profile display settings"
  on public.profile_public_settings;
create policy "Public can read profile display settings"
on public.profile_public_settings
for select
to anon, authenticated
using (true);

drop policy if exists "Developers can update profile display settings"
  on public.profile_public_settings;
create policy "Developers can update profile display settings"
on public.profile_public_settings
for update
to authenticated
using (public.is_profile_developer())
with check (public.is_profile_developer());

create table if not exists public.developer_notes (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 80),
  body text not null default '' check (char_length(body) <= 2000),
  is_done boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.developer_notes enable row level security;
revoke all on table public.developer_notes from anon, authenticated;
grant select, insert, update, delete on table public.developer_notes to authenticated;

drop policy if exists "Developers can read private notes" on public.developer_notes;
create policy "Developers can read private notes"
on public.developer_notes
for select
to authenticated
using (public.is_profile_developer());

drop policy if exists "Developers can add private notes" on public.developer_notes;
create policy "Developers can add private notes"
on public.developer_notes
for insert
to authenticated
with check (public.is_profile_developer());

drop policy if exists "Developers can update private notes" on public.developer_notes;
create policy "Developers can update private notes"
on public.developer_notes
for update
to authenticated
using (public.is_profile_developer())
with check (public.is_profile_developer());

drop policy if exists "Developers can delete private notes" on public.developer_notes;
create policy "Developers can delete private notes"
on public.developer_notes
for delete
to authenticated
using (public.is_profile_developer());

grant delete on table public.guestbook_messages to authenticated;

drop policy if exists "Developers can moderate guestbook messages"
  on public.guestbook_messages;
create policy "Developers can moderate guestbook messages"
on public.guestbook_messages
for delete
to authenticated
using (public.is_profile_developer());

-- After inviting the developer account in Supabase Auth, authorize its user ID:
-- insert into public.profile_developer_access (user_id)
-- select id from auth.users where lower(email) = lower('your-email@example.com')
-- on conflict (user_id) do nothing;