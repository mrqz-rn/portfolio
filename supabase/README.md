# Blog access

1. Use an existing, confirmed Supabase Auth account for the editor. The default email is `marquez.ronrons@gmail.com`. If you use a different email, set `VITE_ADMIN_EMAIL` for the build and change the email in `blog_private.is_admin()` in the migration to match.
2. Run the [guest comments migration](migrations/202612240001_guest_blog_comments.sql) once in the Supabase SQL Editor for the portfolio project. It expects the existing `posts`, `profiles`, and `comments` tables. It preserves existing comments and adds a nullable guest name. Visitors can post on published articles. Only the confirmed admin can edit posts and remove comments.
3. Run the [guest likes migration](migrations/202612250001_guest_blog_likes.sql) once. It expects the existing `posts` and `likes` tables. It adds a private table and the `blog_post_likes` function. Existing account likes and their access policies stay in place.
4. If using Google, include the site's full `/signin` URL in the [Supabase Auth redirect allowlist](https://supabase.com/docs/guides/auth/redirect-urls). For local development, include `http://localhost:3010/signin`.
5. Visit `/signin` directly. After authentication, `/blog` shows the editor controls. Signing out returns to the public view.

The app has no registration page. To also prevent account creation through the Auth API or Google, disable new user signups in Supabase Auth after confirming that the admin account exists.

## Guest likes

Visitors can like or unlike a published article from its card or the article itself. The browser stores a different random token for each liked post. The database stores only its hash, with one like per post and token. Clearing site data or using another browser creates a new identity. This limits accidental duplicates, but cannot enforce one vote per person.

Before the likes migration is applied, guest likes are marked “Saved locally” and sync the next time the same browser loads the post or its card after migration. Without Supabase configuration, demo comments and likes stay in the current browser and admin access is disabled.
