-- Run once in Supabase: SQL Editor, New query, paste, Run.
create table if not exists public.rush(
  id uuid primary key, day int not null, meal int not null check(meal between 0 and 3),
  level int not null check(level between 0 and 2), at bigint not null, count int not null default 1);
alter table public.rush enable row level security;  -- no policies: nobody can touch the table directly
revoke all on public.rush from anon, authenticated;

-- One report per device. The server sets the time and counts repeats, so a page cannot fake either.
create or replace function public.report_rush(p_id uuid,p_day int,p_meal int,p_level int) returns void
language plpgsql security definer set search_path='' as $$
declare t bigint:=(extract(epoch from now())*1000)::bigint;
begin
  if p_day<>floor((t+19800000)/86400000.0)::int then raise exception 'wrong day'; end if;
  insert into public.rush as r values(p_id,p_day,p_meal,p_level,t,1)
  on conflict(id) do update set level=excluded.level,at=excluded.at,
    count=case when r.day=excluded.day and r.meal=excluded.meal then r.count+1 else 1 end,
    day=excluded.day,meal=excluded.meal;
end $$;

-- Reports from the last ten minutes, plus the caller's own row. Device ids are never sent out.
create or replace function public.get_rush(p_id uuid) returns table(day int,meal int,level int,at bigint,count int,mine boolean)
language sql stable security definer set search_path='' as $$
  select r.day,r.meal,r.level,r.at,r.count,r.id=p_id from public.rush r
  where r.id=p_id or r.at>(extract(epoch from now())*1000)::bigint-600000 order by r.at desc limit 500 $$;
revoke all on function public.report_rush(uuid,int,int,int),public.get_rush(uuid) from public;
grant execute on function public.report_rush(uuid,int,int,int),public.get_rush(uuid) to anon,authenticated;
