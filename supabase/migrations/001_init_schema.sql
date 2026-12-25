-- ============================================
-- DRAMESIA: Skema Database Awal (001)
-- ============================================

-- 1. PROFILES (user data & saldo koin)
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  phone text,
  avatar_url text,
  coin_balance integer default 0 not null,
  is_vip boolean default false not null,
  vip_expires_at timestamptz,
  created_at timestamptz default now()
);

-- 2. DRAMAS (katalog drama)
create table if not exists dramas (
  id text primary key,
  title text not null,
  description text,
  poster_url text,
  provider text,
  genre text[] default '{}',
  total_episodes integer default 0,
  created_at timestamptz default now()
);

-- 3. EPISODES (episode per drama)
create table if not exists episodes (
  id uuid primary key default gen_random_uuid(),
  drama_id text references dramas(id) on delete cascade,
  episode_number integer not null,
  video_url text,
  is_free boolean default false not null,
  created_at timestamptz default now(),
  unique (drama_id, episode_number)
);

-- 4. UNLOCKED EPISODES (user sudah buka episode apa saja)
create table if not exists unlocked_episodes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  episode_id uuid references episodes(id) on delete cascade,
  unlocked_at timestamptz default now(),
  unique (user_id, episode_id)
);

-- 5. COIN TRANSACTIONS (beli koin / potong koin)
create table if not exists coin_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  amount integer not null,
  type text not null check (type in ('topup', 'spend', 'bonus')),
  reference text,
  status text default 'paid' check (status in ('pending', 'paid', 'failed')),
  created_at timestamptz default now()
);

-- 6. VIP SUBSCRIPTIONS (paket VIP)
create table if not exists vip_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  package text not null,
  price integer not null,
  started_at timestamptz default now(),
  expires_at timestamptz not null,
  status text default 'active' check (status in ('active', 'expired'))
);

-- 7. WATCH HISTORY (riwayat tontonan)
create table if not exists watch_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  drama_id text references dramas(id) on delete cascade,
  episode_number integer not null,
  watched_at timestamptz default now(),
  unique (user_id, drama_id)
);

-- 8. FAVORITES (disukai)
create table if not exists favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  drama_id text references dramas(id) on delete cascade,
  created_at timestamptz default now(),
  unique (user_id, drama_id)
);

-- 9. COMMENTS (komentar)
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  drama_id text references dramas(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);
