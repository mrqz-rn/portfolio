-- Apply to the existing portfolio schema. Keep the email in sync with VITE_ADMIN_EMAIL.
begin;

create schema if not exists blog_private;
create or replace function blog_private.is_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from auth.users
    where id = auth.uid()
      and email_confirmed_at is not null
      and lower(email) = 'marquez.ronrons@gmail.com'
  );
$$;
revoke all on function blog_private.is_admin() from public;
grant usage on schema blog_private to anon, authenticated;
grant execute on function blog_private.is_admin() to anon, authenticated;

-- Restrictive policies also apply when older permissive policies are present.
alter table public.posts enable row level security;
revoke insert, update, delete, truncate on public.posts from public, anon;
revoke truncate on public.posts from authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;

create policy "Blog readers" on public.posts for select to anon, authenticated
  using (published is true);
create policy "Blog editor" on public.posts for all to authenticated
  using ((select blog_private.is_admin()))
  with check ((select blog_private.is_admin()));
create policy "Restrict drafts and post writes" on public.posts as restrictive
  for all to anon, authenticated
  using (published is true or (select blog_private.is_admin()))
  with check ((select blog_private.is_admin()));
create policy "Restrict post deletion" on public.posts as restrictive
  for delete to anon, authenticated using ((select blog_private.is_admin()));

-- Keep the profile relationship for existing comments and the author.
alter table public.comments
  add column if not exists guest_name text,
  alter column user_id drop not null,
  alter column created_at set default now();
alter table public.comments enable row level security;
revoke insert, update, delete, truncate on public.comments from public, anon, authenticated;
grant select on public.comments to anon, authenticated;
grant insert (post_id, content, guest_name) on public.comments to anon;
grant insert (post_id, content, user_id), delete on public.comments to authenticated;

-- The posts policies above limit the parent check to published posts for guests.
create policy "Comments on visible posts" on public.comments
  for select to anon, authenticated using (true);
create policy "Restrict comment visibility" on public.comments as restrictive
  for select to anon, authenticated
  using (exists (select 1 from public.posts p where p.id = comments.post_id));

create policy "Submit blog comments" on public.comments
  for insert to anon, authenticated with check (true);
create policy "Validate blog comments" on public.comments as restrictive
  for insert to anon, authenticated
  with check (
    exists (select 1 from public.posts p where p.id = comments.post_id and p.published is true)
    and char_length(content) between 1 and 4000 and content ~ '[^[:space:]]'
    and (
      (
        (select auth.uid()) is null and user_id is null
        and (guest_name is null or (
          char_length(guest_name) between 1 and 40
          and guest_name ~ '[^[:space:]]' and guest_name !~ '[[:cntrl:]]'
        ))
      ) or (
        (select blog_private.is_admin()) and user_id = (select auth.uid()) and guest_name is null
      )
    )
  );

create policy "Moderate comments" on public.comments
  for delete to authenticated using ((select blog_private.is_admin()));
create policy "Restrict comment deletion" on public.comments as restrictive
  for delete to anon, authenticated using ((select blog_private.is_admin()));

commit;
