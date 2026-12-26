-- অ্যাকাউন্ট মুছলে টাকার হিসাব থাকে, কিন্তু কার ছিল তা থাকে না
alter table plan_order alter column user_id drop not null;
alter table plan_order drop constraint plan_order_user_id_fkey;
alter table plan_order add constraint plan_order_user_id_fkey foreign key (user_id) references "user" (id) on delete set null;
create function forget_orders() returns trigger language plpgsql as $$ begin
  update plan_order set ref = '', state = case state when 'pending' then 'cancelled' else state end where user_id = old.id;
  return old;
end $$;
create trigger forget_orders before delete on "user" for each row execute function forget_orders();

create table avatar (
  user_id text primary key references "user" (id) on delete cascade,
  img bytea not null,
  at integer not null default extract(epoch from now())::int
);
create index on report (campaign_id);
