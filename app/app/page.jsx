create table trades (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  date date not null,
  pair text,
  side text,
  entry numeric,
  stop numeric,
  target numeric,
  pnl numeric,
  notes text,
  screenshot text,
  created_at timestamp default now()
);
