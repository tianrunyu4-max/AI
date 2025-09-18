-- Supabase Schema Migrations

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  username text unique not null,
  member_level text check (member_level in ('normal', 'member', 'vip')) default 'normal',
  balance_u numeric default 0,
  ai_power numeric default 0,
  invite_code text unique,
  direct_referrals integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Transfers table
create table transfers (
  id uuid default uuid_generate_v4() primary key,
  from_user uuid references profiles(id) not null,
  to_user uuid references profiles(id) not null,
  type text check (type in ('U', 'POWER')) not null,
  amount numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Earnings table
create table earnings (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  type text check (type in ('release', 'reward', 'transfer_in')) not null,
  amount numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Network relations table
create table network_relations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  parent_id uuid references profiles(id) not null,
  depth integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Chat groups table
create table chat_groups (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text check (type in ('global', 'member', 'vip', 'network', 'system')) not null,
  owner_id uuid references profiles(id) not null,
  capacity integer default 50000,
  transferable boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Chat members table
create table chat_members (
  group_id uuid references chat_groups(id) not null,
  user_id uuid references profiles(id) not null,
  role text check (role in ('owner', 'admin', 'member')) default 'member',
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (group_id, user_id)
);

-- Chat messages table
create table chat_messages (
  id uuid default uuid_generate_v4() primary key,
  group_id uuid references chat_groups(id) not null,
  user_id uuid references profiles(id) not null,
  type text check (type in ('text', 'image')) not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  expire_at timestamp with time zone not null
);

-- Indexes for better performance
create index idx_profiles_username on profiles(username);
create index idx_profiles_invite_code on profiles(invite_code);
create index idx_transfers_from_user on transfers(from_user);
create index idx_transfers_to_user on transfers(to_user);
create index idx_earnings_user_id on earnings(user_id);
create index idx_network_relations_user_id on network_relations(user_id);
create index idx_network_relations_parent_id on network_relations(parent_id);
create index idx_chat_members_user_id on chat_members(user_id);
create index idx_chat_messages_group_id on chat_messages(group_id);
create index idx_chat_messages_expire_at on chat_messages(expire_at);