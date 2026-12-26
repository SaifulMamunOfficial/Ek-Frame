-- বিস্তারিত ফলাফল: শুধু মোট সংখ্যা, কোনো ব্যক্তির তথ্য নয়
-- kind: src কোথা থেকে, dev কোন যন্ত্র, hour কখন, frame কোন ফ্রেম, step পথের ধাপ (pick, made, share)
create table tally (
  campaign_id text not null references campaign (id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('src', 'dev', 'hour', 'frame', 'step')),
  key text not null,
  n integer not null default 0,
  primary key (campaign_id, day, kind, key)
);

alter table plan_order add column paid_at timestamptz;
update plan_order set paid_at = created_at where state = 'paid';
-- কোন মেয়াদের জন্য মনে করিয়ে দেওয়া বা শেষ হওয়ার মেইল গেছে
alter table "user" add column "warnedFor" timestamptz;
alter table "user" add column "endedFor" timestamptz;
