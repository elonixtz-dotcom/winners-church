-- Run this in Supabase SQL Editor after creating tables
-- This creates a function to increment sermon views

CREATE OR REPLACE FUNCTION increment_views(sermon_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE sermons
  SET views = views + 1,
      updated_at = NOW()
  WHERE id = sermon_id;
END;
$$ LANGUAGE plpgsql;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION increment_views TO anon;
GRANT EXECUTE ON FUNCTION increment_views TO authenticated;
