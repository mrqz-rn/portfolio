# Blog access

1. Use an existing, confirmed Supabase Auth account for the editor. The default email is `marquez.ronrons@gmail.com`. If you use a different email, set `VITE_ADMIN_EMAIL` for the build and change the email in `blog_private.is_admin()` in the migration to match.
2. Run [the migration](migrations/202612240001_guest_blog_comments.sql) once in the Supabase SQL Editor for the portfolio project before releasing the frontend. It expects the existing `posts`, `profiles`, and `comments` tables. It preserves existing comments and adds a nullable guest name. Visitors can post on published articles. Only the confirmed admin can edit posts and remove comments.
3. If using Google, include the site's full `/signin` URL in the [Supabase Auth redirect allowlist](https://supabase.com/docs/guides/auth/redirect-urls). For local development, include `http://localhost:3010/signin`.
4. Visit `/signin` directly. After authentication, `/blog` shows the editor controls. Signing out returns to the public view.

The app has no registration page. To also prevent account creation through the Auth API or Google, disable new user signups in Supabase Auth after confirming that the admin account exists.

Without Supabase configuration, the preview stores demo comments in the current browser and disables admin access.
