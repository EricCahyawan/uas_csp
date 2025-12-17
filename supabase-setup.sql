CREATE TABLE announcements (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
INSERT INTO announcements (title, content) VALUES
('Welcome', 'Welcome to our website.'),
('System Maintenance', 'The system will be under maintenance on Sunday from 2 AM to 6 AM.'),
('Updates', 'Please update to the latest version.');
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to read announcements" ON announcements
FOR SELECT TO authenticated USING (true);