/*
  # Create App Builder Schema

  1. New Tables
    - `projects`
      - `id` (uuid, primary key) - Unique project identifier
      - `user_id` (uuid) - User who created the project (for future auth)
      - `name` (text) - Project name
      - `description` (text) - User's original prompt/description
      - `type` (text) - Type of project (app/website)
      - `status` (text) - Project status (draft/published)
      - `preview_image` (text) - URL to preview image
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp
    
    - `generations`
      - `id` (uuid, primary key) - Unique generation identifier
      - `project_id` (uuid, foreign key) - Associated project
      - `prompt` (text) - User prompt for this generation
      - `generated_code` (text) - Generated HTML/CSS/JS code
      - `template_used` (text) - Template that was used
      - `created_at` (timestamptz) - Generation timestamp
  
  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (for demo purposes)
    - Add policies for insert operations
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  name text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  type text NOT NULL DEFAULT 'website',
  status text NOT NULL DEFAULT 'draft',
  preview_image text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS generations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  prompt text NOT NULL DEFAULT '',
  generated_code text NOT NULL DEFAULT '',
  template_used text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE generations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view projects"
  ON projects FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert projects"
  ON projects FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update projects"
  ON projects FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete projects"
  ON projects FOR DELETE
  USING (true);

CREATE POLICY "Anyone can view generations"
  ON generations FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert generations"
  ON generations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update generations"
  ON generations FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete generations"
  ON generations FOR DELETE
  USING (true);