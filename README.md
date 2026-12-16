# BBS Menu

Restaurant site and shared menu control panel. The public menu is readable by everyone; only approved administrators can change its prices, items, categories, and photos.

## Free shared database setup

This project uses Supabase's free tier for Postgres, Auth, Realtime, and menu-image storage. It is a hosted service, so creating the project and first administrator account must be done by the account owner.

1. Create a free project at [Supabase](https://supabase.com/dashboard).
2. Open **SQL Editor**, paste and run [supabase/schema.sql](./supabase/schema.sql).
3. In **Authentication → Users**, create the first user with an email and strong password.
4. Copy that user’s UUID and run this SQL in the SQL Editor:

   ```sql
   insert into public.menu_admins (user_id) values ('PASTE_AUTH_USER_UUID_HERE');
   ```

5. Copy `.env.example` to `.env.local`, then set the **Project URL** and **Publishable key** from Supabase’s **Connect** panel. Production builds for this restaurant use the public values in `.env.production`. Do not use a secret/service-role key in the browser, and never commit `.env.local`.
6. Run `npm run dev`, open `/?admin=1`, sign in, and press **نشر المنيو الحالي** once. The existing menu becomes the shared live menu.

The free plan is suitable for this small menu: it currently includes 500 MB database storage, 1 GB file storage, and 50,000 monthly active users. Free projects pause after one week without activity, so visit the dashboard/site periodically or use a paid service if that downtime is unacceptable.

## Development

```bash
npm install
npm run dev
```

Checks:

```bash
npm run test
npm run lint
npm run build
```
