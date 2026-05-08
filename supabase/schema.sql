create extension if not exists pgcrypto;

create type public.post_type as enum ('carpool', 'lodging');
create type public.post_status as enum ('open', 'full', 'closed');
create type public.member_role as enum ('owner', 'member');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null,
  avatar_url text,
  resort_preference text not null default '',
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  type public.post_type not null,
  title text not null,
  resort text not null,
  trip_date date not null,
  location_text text not null,
  capacity integer not null check (capacity > 0),
  description text not null default '',
  creator_id uuid not null references public.profiles(id) on delete cascade,
  status public.post_status not null default 'open',
  created_at timestamptz not null default now()
);

create table public.post_members (
  post_id uuid not null references public.posts(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role public.member_role not null default 'member',
  joined_at timestamptz not null default now(),
  primary key (post_id, profile_id)
);

create table public.post_invites (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  code text not null unique,
  expires_at timestamptz not null,
  use_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create table public.ledgers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  currency text not null default 'USD',
  creator_id uuid not null references public.profiles(id) on delete cascade,
  linked_post_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

create table public.ledger_members (
  ledger_id uuid not null references public.ledgers(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  primary key (ledger_id, profile_id)
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  ledger_id uuid not null references public.ledgers(id) on delete cascade,
  title text not null,
  amount numeric(12, 2) not null check (amount > 0),
  paid_by_profile_id uuid not null references public.profiles(id) on delete cascade,
  participant_ids uuid[] not null,
  date date not null,
  note text,
  created_at timestamptz not null default now()
);

create table public.expense_splits (
  expense_id uuid not null references public.expenses(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric(12, 2) not null,
  primary key (expense_id, profile_id)
);

create table public.settlements (
  id uuid primary key default gen_random_uuid(),
  ledger_id uuid not null references public.ledgers(id) on delete cascade,
  from_profile_id uuid not null references public.profiles(id) on delete cascade,
  to_profile_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric(12, 2) not null check (amount > 0),
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.post_members enable row level security;
alter table public.post_invites enable row level security;
alter table public.post_comments enable row level security;
alter table public.ledgers enable row level security;
alter table public.ledger_members enable row level security;
alter table public.expenses enable row level security;
alter table public.expense_splits enable row level security;
alter table public.settlements enable row level security;

create or replace function public.is_post_member(target_post_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.post_members
    where post_id = target_post_id and profile_id = auth.uid()
  );
$$;

create or replace function public.is_ledger_member(target_ledger_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.ledger_members
    where ledger_id = target_ledger_id and profile_id = auth.uid()
  );
$$;

create policy "Profiles are visible to authenticated users"
on public.profiles for select to authenticated using (true);

create policy "Users manage their own profile"
on public.profiles for all to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "Post members can read posts"
on public.posts for select to authenticated
using (creator_id = auth.uid() or public.is_post_member(id));

create policy "Users create posts"
on public.posts for insert to authenticated
with check (creator_id = auth.uid());

create policy "Post owners update posts"
on public.posts for update to authenticated
using (creator_id = auth.uid())
with check (creator_id = auth.uid());

create policy "Post members are visible inside joined posts"
on public.post_members for select to authenticated
using (public.is_post_member(post_id));

create policy "Users join as themselves"
on public.post_members for insert to authenticated
with check (profile_id = auth.uid());

create policy "Members leave as themselves"
on public.post_members for delete to authenticated
using (profile_id = auth.uid());

create policy "Post owners manage invites"
on public.post_invites for all to authenticated
using (exists (select 1 from public.posts where posts.id = post_id and posts.creator_id = auth.uid()))
with check (exists (select 1 from public.posts where posts.id = post_id and posts.creator_id = auth.uid()));

create policy "Post members read comments"
on public.post_comments for select to authenticated
using (public.is_post_member(post_id));

create policy "Post members add comments"
on public.post_comments for insert to authenticated
with check (author_id = auth.uid() and public.is_post_member(post_id));

create policy "Ledger members read ledgers"
on public.ledgers for select to authenticated
using (creator_id = auth.uid() or public.is_ledger_member(id));

create policy "Users create ledgers"
on public.ledgers for insert to authenticated
with check (creator_id = auth.uid());

create policy "Ledger members are visible inside joined ledgers"
on public.ledger_members for select to authenticated
using (public.is_ledger_member(ledger_id));

create policy "Ledger creators add members"
on public.ledger_members for insert to authenticated
with check (exists (select 1 from public.ledgers where ledgers.id = ledger_id and ledgers.creator_id = auth.uid()));

create policy "Ledger members read expenses"
on public.expenses for select to authenticated
using (public.is_ledger_member(ledger_id));

create policy "Ledger members add expenses"
on public.expenses for insert to authenticated
with check (public.is_ledger_member(ledger_id));

create policy "Ledger members read expense splits"
on public.expense_splits for select to authenticated
using (exists (
  select 1 from public.expenses
  where expenses.id = expense_id and public.is_ledger_member(expenses.ledger_id)
));

create policy "Ledger members add expense splits"
on public.expense_splits for insert to authenticated
with check (exists (
  select 1 from public.expenses
  where expenses.id = expense_id and public.is_ledger_member(expenses.ledger_id)
));

create policy "Ledger members read settlements"
on public.settlements for select to authenticated
using (public.is_ledger_member(ledger_id));

create policy "Ledger members manage settlements"
on public.settlements for all to authenticated
using (public.is_ledger_member(ledger_id))
with check (public.is_ledger_member(ledger_id));

alter publication supabase_realtime add table public.post_comments;
alter publication supabase_realtime add table public.post_members;
alter publication supabase_realtime add table public.expenses;
alter publication supabase_realtime add table public.settlements;
