-- এক ক্যাম্পেইনে একাধিক ফ্রেম
alter table frame drop constraint frame_pkey;
alter table frame add column id integer generated always as identity primary key;
alter table frame add column pos smallint not null default 0;
create index on frame (campaign_id, pos);

-- public: সবার জন্য, link: শুধু লিংক থাকলে, private: লিংক ও কোড
alter table campaign add column visibility text not null default 'public' check (visibility in ('public', 'link', 'private'));
alter table campaign add column code text check (visibility <> 'private' or char_length(code) between 4 and 20);
alter table campaign add column milestone integer not null default 0;

alter table "user" add column plan text not null default 'starter' check (plan in ('starter', 'organiser', 'institution'));
alter table "user" add column "planUntil" timestamptz;
alter table "user" add column "mailMilestone" boolean not null default true;
alter table "user" add column "mailReport" boolean not null default true;

create table plan_order (
  id bigint generated always as identity primary key,
  user_id text not null references "user" (id) on delete cascade,
  cycle text not null check (cycle in ('m', 'y')),
  amount integer not null,
  ref text not null default '',
  state text not null default 'pending' check (state in ('pending', 'paid', 'cancelled')),
  created_at timestamptz not null default now()
);
create unique index on plan_order (user_id) where state = 'pending';

create table brand (
  user_id text primary key references "user" (id) on delete cascade,
  colour text not null check (colour ~ '^#[0-9a-f]{6}$'),
  logo bytea
);

create table team (
  id bigint generated always as identity primary key,
  owner_id text not null references "user" (id) on delete cascade,
  email text not null,
  member_id text references "user" (id) on delete cascade,
  unique (owner_id, email)
);
create index on team (member_id);
create index on team (email);
