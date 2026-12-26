create table "user" ("id" text primary key, "name" text not null, "email" text not null unique, "emailVerified" boolean not null, "image" text, "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null default now(), "bio" text, "role" text not null default 'member', "suspended" boolean not null default false);
create table "session" ("id" text primary key, "expiresAt" timestamptz not null, "token" text not null unique, "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null, "ipAddress" text, "userAgent" text, "userId" text not null references "user" ("id") on delete cascade);
create table "account" ("id" text primary key, "accountId" text not null, "providerId" text not null, "userId" text not null references "user" ("id") on delete cascade, "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" timestamptz, "refreshTokenExpiresAt" timestamptz, "scope" text, "password" text, "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null);
create table "verification" ("id" text primary key, "identifier" text not null, "value" text not null, "expiresAt" timestamptz not null, "createdAt" timestamptz not null default now(), "updatedAt" timestamptz not null default now());
create table "rateLimit" ("id" text primary key, "key" text not null unique, "count" integer not null, "lastRequest" bigint not null);
create index on "session" ("userId");
create index on "account" ("userId");
create index on "verification" ("identifier");

create table campaign (
  id text primary key,
  owner_id text not null references "user" (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 50),
  description text not null default '' check (char_length(description) <= 160),
  category text not null check (category in ('national', 'festival', 'social', 'campus')),
  paused boolean not null default false,
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index on campaign (owner_id);
create index on campaign (created_at desc);

-- ফ্রেমের ছবি আলাদা টেবিলে, যাতে তালিকা দেখাতে ভারী ডেটা টানতে না হয়
create table frame (
  campaign_id text primary key references campaign (id) on delete cascade,
  png bytea not null,
  small bytea not null
);

-- শুধু দিনের মোট সংখ্যা। কে এসেছেন, তা রাখা হয় না।
create table daily (
  campaign_id text not null references campaign (id) on delete cascade,
  day date not null,
  visits integer not null default 0,
  saves integer not null default 0,
  primary key (campaign_id, day)
);

create table report (
  id bigint generated always as identity primary key,
  campaign_id text not null references campaign (id) on delete cascade,
  reason text not null,
  detail text not null default '',
  email text not null default '',
  state text not null default 'open' check (state in ('open', 'kept', 'removed')),
  created_at timestamptz not null default now()
);

create table message (
  id bigint generated always as identity primary key,
  topic text not null,
  name text not null,
  email text not null,
  body text not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);
