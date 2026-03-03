-- Add content_type to pages table for page builder support
ALTER TABLE pages ADD COLUMN IF NOT EXISTS content_type TEXT DEFAULT 'html' CHECK (content_type IN ('html', 'blocks'));
