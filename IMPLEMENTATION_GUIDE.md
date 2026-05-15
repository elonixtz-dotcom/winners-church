# Implementation Guide: Getting Started with Supabase

## Quick Start (Recommended - Option A)

Follow these steps to get the React+Vite application running with Supabase.

---

## STEP 1: Set Up Supabase Project

### 1.1 Create a Supabase Account
1. Go to https://supabase.com/
2. Sign up with your email
3. Create a new project
4. Choose a region (e.g., "US East")
5. Create a strong password and save it

### 1.2 Get Your Credentials
Once your project is created:
1. Go to **Settings → API** in your Supabase dashboard
2. Copy and save:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **Anon Public Key** (long alphanumeric string)

---

## STEP 2: Set Up Environment Variables

### 2.1 In the `/package` Directory

Create a `.env.local` file:

```bash
# winners-chapel/package/.env.local
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace:
- `your-project-id` with your actual project ID
- `your-anon-key-here` with the Anon Public Key from Supabase

**Important:** Add `.env.local` to your `.gitignore` (should already be there)

---

## STEP 3: Initialize the Database

### 3.1 Run the SQL Schema

1. Go to Supabase Dashboard → **SQL Editor**
2. Click **New Query**
3. Open the file: `winners-chapel/package/setup_supabase.sql`
4. Copy the entire contents
5. Paste into the Supabase SQL editor
6. Click **Run**
7. Wait for completion (you should see ✅ messages)

### 3.2 Run the Functions Script (Optional)

1. Repeat steps 1-2 with `setup_supabase_functions.sql`
2. This sets up database functions for advanced operations

---

## STEP 4: Verify Database Tables

In Supabase Dashboard → **Table Editor**, you should see:
- ✅ `users`
- ✅ `sermons`
- ✅ `events`
- ✅ `donations`
- ✅ `testimonies`
- ✅ `daily_bread`
- ✅ `project_outreach`

All tables should have Row Level Security (RLS) enabled.

---

## STEP 5: Install Dependencies and Run

### 5.1 Install npm packages
```bash
cd C:\my projects\winners-chapel\package
npm install
```

### 5.2 Start the development server
```bash
npm run dev
```

You should see:
```
  VITE v6.0.1  ready in 347 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### 5.3 Open in Browser
Go to http://localhost:5173/ - you should see the Winners Chapel app!

---

## STEP 6: Verify Data is Loading

1. Navigate to the **Library** section
2. You should see:
   - **Daily Bread:** "Don't Drift" (if database is working)
   - **Project Tracker:** "Project 5 Million" with progress bar

If you see this data, your Supabase integration is working! ✅

---

## Testing the Database Connection

If data isn't loading, check the browser console for errors:

1. **Open Developer Tools:** Press `F12`
2. **Go to Console tab**
3. Look for any error messages
4. Common issues:

| Error | Solution |
|-------|----------|
| `CORS error` | Check Supabase API keys in `.env.local` |
| `404 Not Found` | Database URL is wrong |
| `No tables found` | Run the SQL setup script again |
| `RLS Policy Denied` | Tables exist but policies block access (should auto-allow public read) |

---

## Environment Variables Quick Reference

### For Vite (React) - `/package/.env.local`
```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
```

### For Next.js (if migrating to root) - `/root/.env.local`
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
```

Note: Next.js requires `NEXT_PUBLIC_` prefix for browser-accessible variables.

---

## Common Tasks

### Adding Test Data

To add sample data manually:

1. **Go to Supabase Dashboard → Table Editor**
2. Select a table (e.g., `sermons`)
3. Click **Insert Row**
4. Fill in the data
5. Click **Save**

Or run SQL:
```sql
INSERT INTO sermons (title, pastor_name, date_preached)
VALUES ('Sample Sermon', 'Pastor Name', NOW());
```

### Viewing Logs

**Go to:** Supabase Dashboard → **Logs → Edge Function Logs**

This shows API request errors and debugging info.

### Resetting Your Database

If you make mistakes and want to start fresh:

1. **Supabase Dashboard → SQL Editor**
2. Create a new query with:
   ```sql
   DROP SCHEMA public CASCADE;
   CREATE SCHEMA public;
   ```
3. Run the setup scripts again

---

## Deployment Considerations

### Local Development ✅
- Use `.env.local` with your API keys
- Development server runs on `http://localhost:5173/`

### Building for Production
```bash
npm run build
```
Creates optimized build in `dist/` folder.

### Deploying
The `/package` project can be deployed to:
- **Vercel** (Recommended for React/Vite)
- **Netlify**
- **GitHub Pages**
- **Firebase Hosting**
- Any static host (since it's a static SPA)

**Important:** Set environment variables in your hosting platform's dashboard.

### Example: Netlify Deployment
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables in Netlify dashboard
6. Deploy!

---

## Troubleshooting

### Issue: "Cannot find module '@supabase/supabase-js'"
**Solution:**
```bash
npm install @supabase/supabase-js
```

### Issue: App builds but shows no data
**Checklist:**
- [ ] Supabase URL in `.env.local` is correct?
- [ ] API key in `.env.local` is correct?
- [ ] Tables exist in Supabase? (Check SQL Editor → Tables)
- [ ] RLS policies are correct? (Should have public read)
- [ ] Browser console shows no errors? (F12 → Console)

### Issue: "Error: Invalid Supabase URL"
**Solution:**
- Check your URL format: `https://xxxxx.supabase.co` (not `http://` and includes `/co`)
- No trailing slash at the end
- All lowercase

### Issue: Table Editor shows no tables
**Solution:**
1. In Supabase, go to **SQL Editor**
2. Run: `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';`
3. If empty: Run `setup_supabase.sql` again

---

## Next Steps After Setup

1. ✅ **Verify data is loading** (Daily Bread, Project 5 Million)
2. **Explore the app:**
   - Home page with components
   - Library with sermons
   - Community section
   - Discipleship resources
   - Giving/donations
3. **Test adding data** via Supabase dashboard
4. **Customize the components** as needed
5. **Deploy** when ready

---

## File Structure Reference

```
winners-chapel/package/
├── src/
│   ├── App.tsx                 # Main router
│   ├── main.tsx                # Entry point
│   ├── index.css               # Global styles
│   ├── components/             # Reusable UI components
│   ├── pages/                  # Full page components
│   ├── hooks/                  # Custom React hooks
│   └── lib/
│       └── supabase.ts         # Supabase client config ← Check this!
├── vite.config.ts              # Build config
├── .env.local                  # ← Add this file!
├── setup_supabase.sql          # Database schema
└── package.json
```

---

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/lib/supabase.ts` | Supabase client - connects to your DB |
| `.env.local` | Your API keys (keep secret!) |
| `setup_supabase.sql` | Creates all database tables |
| `DATABASE_SCHEMA.md` | Documentation of what each table does |
| `src/App.tsx` | Main router - defines all pages |

---

## Performance Tips

### Development
- Hot Module Replacement works automatically
- Changes save instantly

### Production Build
```bash
npm run build:prod
```
Creates smaller, faster bundle.

### Monitoring Queries
In Supabase → **Logs**, you can see all API requests:
- Response times
- Errors
- RLS policy blocks

---

## Support & Debugging

### Enable Debug Logging (Optional)
Add to your `.env.local`:
```
VITE_DEBUG=true
```

### Check Network Requests
1. **Press F12** (Open DevTools)
2. **Go to Network tab**
3. Click any request starting with `supabase.co`
4. See response and headers

### Supabase Documentation
- Docs: https://supabase.com/docs
- API Reference: https://supabase.com/docs/reference/javascript
- Examples: https://github.com/supabase/supabase/tree/master/examples

---

## Summary

1. ✅ Create Supabase project
2. ✅ Add `.env.local` with credentials
3. ✅ Run SQL setup script
4. ✅ `npm install` in `/package`
5. ✅ `npm run dev`
6. ✅ Open http://localhost:5173/
7. ✅ Verify data loads

You're ready to build! 🚀
