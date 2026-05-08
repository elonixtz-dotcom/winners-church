# Supabase Setup Instructions

## 1. Run SQL in Supabase

1. Go to: https://supabase.com/dashboard/project/kjbbhtusajnwknxnptqu/sql/new
2. Copy the contents of `setup_supabase.sql`
3. Paste it into the SQL editor
4. Click "Run" to create all tables

## 2. Install Supabase Client

Run this command in the package directory:
```bash
npm install @supabase/supabase-js
```

## 3. Verify Setup

After installation, the app will be configured to use Supabase with:
- ✅ Environment variables set in `.env`
- ✅ Supabase client configured in `src/lib/supabase.ts`
- ✅ TypeScript types for all tables
- ✅ Row Level Security policies
- ✅ Initial data (Project 5 Million, Daily Bread)

## Next Steps

After running the SQL and installing the package:
1. API service layer will be created
2. Components will be updated to fetch from Supabase
3. Live data will replace static content
