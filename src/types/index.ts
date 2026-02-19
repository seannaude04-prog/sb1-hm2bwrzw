export interface ProjectData {
  id: string;
  name: string;
  description: string;
  type: 'app' | 'website';
  status: 'draft' | 'published';
  preview_image: string;
  created_at: string;
  updated_at: string;
}

export interface GenerationData {
  id: string;
  project_id: string;
  prompt: string;
  generated_code: string;
  template_used: string;
  created_at: string;
}
