begin;

create schema if not exists blog_private;

-- Guest identities never appear in public.likes or in other readers' results.
create table blog_private.guest_likes (
  post_id uuid references public.posts(id) on delete cascade,
  token_hash bytea,
  primary key (post_id, token_hash)
);
alter table blog_private.guest_likes enable row level security;
revoke all on blog_private.guest_likes from public, anon, authenticated;

-- A null p_liked reads the current state. Setting an explicit state makes
-- repeated requests safe even when a response is lost and the client retries.
create function public.blog_post_likes(
  p_post_id uuid,
  p_guest_token uuid default null,
  p_liked boolean default null
)
returns table(likes_count bigint, user_has_liked boolean)
language plpgsql security definer
set search_path = ''
as $$
declare
  account_id uuid := auth.uid();
  guest_hash bytea := sha256(uuid_send(p_guest_token));
begin
  if not exists (
    select 1 from public.posts where id = p_post_id and published is true
  ) then
    raise exception 'Post unavailable' using errcode = '42501';
  end if;

  -- Signed-in readers write to public.likes under its existing policies.
  if p_liked is not null then
    if account_id is not null or guest_hash is null then
      raise exception 'Guest token required' using errcode = '22023';
    end if;
    if p_liked then
      insert into blog_private.guest_likes (post_id, token_hash)
        values (p_post_id, guest_hash) on conflict do nothing;
    else
      delete from blog_private.guest_likes where post_id = p_post_id and token_hash = guest_hash;
    end if;
  end if;

  return query select
    (select count(*) from public.likes where post_id = p_post_id)
      + (select count(*) from blog_private.guest_likes where post_id = p_post_id),
    case when account_id is not null then
      exists (select 1 from public.likes where post_id = p_post_id and user_id = account_id)
    else
      exists (select 1 from blog_private.guest_likes where post_id = p_post_id and token_hash = guest_hash)
    end;
end;
$$;

revoke all on function public.blog_post_likes(uuid, uuid, boolean) from public;
grant execute on function public.blog_post_likes(uuid, uuid, boolean) to anon, authenticated;

commit;
