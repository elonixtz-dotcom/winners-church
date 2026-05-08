# Winners Chapel Database Schema (Supabase)

## Tables

### 1. users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  phone VARCHAR(20),
  location VARCHAR(255),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. sermons
```sql
CREATE TABLE sermons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  pastor_name VARCHAR(255),
  description TEXT,
  youtube_video_id VARCHAR(50),
  thumbnail_url TEXT,
  date_preached DATE,
  duration_minutes INTEGER,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. events
```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date TIMESTAMP WITH TIME ZONE NOT NULL,
  location VARCHAR(255),
  image_url TEXT,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. donations
```sql
CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  amount DECIMAL(10, 2) NOT NULL,
  donation_type VARCHAR(50), -- tithe, offering, special project
  payment_method VARCHAR(50),
  transaction_id VARCHAR(100),
  status VARCHAR(50) DEFAULT 'pending', -- pending, completed, failed
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. testimonies
```sql
CREATE TABLE testimonies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 6. daily_bread
```sql
CREATE TABLE daily_bread (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  scripture TEXT,
  reference VARCHAR(100),
  content TEXT,
  pastor_name VARCHAR(255),
  date_published DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 7. project_outreach
```sql
CREATE TABLE project_outreach (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_name VARCHAR(255) NOT NULL,
  target_goal INTEGER,
  current_progress INTEGER DEFAULT 0,
  description TEXT,
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE sermons ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonies ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_bread ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_outreach ENABLE ROW LEVEL SECURITY;

-- Public read access for sermons, events, daily_bread, project_outreach
CREATE POLICY "Public can view sermons" ON sermons FOR SELECT USING (true);
CREATE POLICY "Public can view events" ON events FOR SELECT USING (true);
CREATE POLICY "Public can view daily_bread" ON daily_bread FOR SELECT USING (true);
CREATE POLICY "Public can view project_outreach" ON project_outreach FOR SELECT USING (true);

-- Users can manage their own data
CREATE POLICY "Users can manage own data" ON users FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own donations" ON donations FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own testimonies" ON testimonies FOR ALL USING (auth.uid() = user_id);

-- Admins can insert/update sermons, events, daily_bread, project_outreach
CREATE POLICY "Admins can manage sermons" ON sermons FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "Admins can manage events" ON events FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "Admins can manage daily_bread" ON daily_bread FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "Admins can manage project_outreach" ON project_outreach FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
```

## Initial Data

```sql
-- Insert initial project outreach
INSERT INTO project_outreach (project_name, target_goal, current_progress, description, start_date, end_date)
VALUES ('Project 5 Million', 5000000, 2353704, 'Global souls outreach initiative', '2024-01-01', '2026-12-31');

-- Insert initial daily bread
INSERT INTO daily_bread (title, scripture, reference, content, pastor_name, date_published)
VALUES ('Don''t Drift', 'We must give the more earnest heed to the things we have heard, lest we drift away.', 'Hebrews 2:1', 'Stay focused on the word of God and do not drift from the truth.', 'Pastor Daniel Leba', '2026-05-05');
```
