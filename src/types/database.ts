export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          description: string;
          type: string;
          status: string;
          preview_image: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name?: string;
          description?: string;
          type?: string;
          status?: string;
          preview_image?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          description?: string;
          type?: string;
          status?: string;
          preview_image?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      generations: {
        Row: {
          id: string;
          project_id: string | null;
          prompt: string;
          generated_code: string;
          template_used: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id?: string | null;
          prompt?: string;
          generated_code?: string;
          template_used?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string | null;
          prompt?: string;
          generated_code?: string;
          template_used?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type Project = Database['public']['Tables']['projects']['Row'];
export type Generation = Database['public']['Tables']['generations']['Row'];
