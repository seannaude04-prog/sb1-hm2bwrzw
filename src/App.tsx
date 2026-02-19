import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import Auth from './components/Auth';
import Hero from './components/Hero';
import BuilderInterface from './components/BuilderInterface';
import Preview from './components/Preview';
import ProjectGallery from './components/ProjectGallery';
import { supabase } from './lib/supabase';
import type { ProjectData } from './types';
import { generateTemplate } from './utils/templateGenerator';
import { LogOut } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';

type View = 'landing' | 'builder';

function App() {
  const { user, loading, signOut } = useAuth();
  const [view, setView] = useState<View>('landing');
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewData, setPreviewData] = useState<{ code: string; name: string } | null>(null);

  useEffect(() => {
    if (user) {
      loadProjects();
    }
  }, [user]);

  const loadProjects = async () => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading projects:', error);
      return;
    }

    if (data) {
      setProjects(data.map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
        type: p.type as 'app' | 'website',
        status: p.status as 'draft' | 'published',
        preview_image: p.preview_image,
        created_at: p.created_at,
        updated_at: p.updated_at,
      })));
    }
  };

  const handleGenerate = async (prompt: string, type: 'app' | 'website') => {
    setIsGenerating(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const { code, template } = generateTemplate(prompt, type);

      const projectName = prompt.slice(0, 50) + (prompt.length > 50 ? '...' : '');

      const { data: project, error: projectError } = await supabase
        .from('projects')
        .insert({
          name: projectName,
          description: prompt,
          type: type,
          status: 'draft',
          user_id: user?.id,
        })
        .select()
        .single();

      if (projectError) {
        console.error('Error creating project:', projectError);
        setIsGenerating(false);
        return;
      }

      if (project) {
        const { error: generationError } = await supabase
          .from('generations')
          .insert({
            project_id: project.id,
            prompt: prompt,
            generated_code: code,
            template_used: template,
          });

        if (generationError) {
          console.error('Error saving generation:', generationError);
        }

        setPreviewData({ code, name: projectName });
        await loadProjects();
      }
    } catch (error) {
      console.error('Generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleProjectClick = async (project: ProjectData) => {
    const { data, error } = await supabase
      .from('generations')
      .select('*')
      .eq('project_id', project.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error('Error loading generation:', error);
      return;
    }

    if (data) {
      setPreviewData({ code: data.generated_code, name: project.name });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => signOut()}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      {view === 'landing' ? (
        <>
          <Hero onGetStarted={() => setView('builder')} />
          <ProjectGallery projects={projects} onProjectClick={handleProjectClick} />
        </>
      ) : (
        <div className="py-12 px-4">
          <div className="max-w-6xl mx-auto mb-8">
            <button
              onClick={() => setView('landing')}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
            >
              ← Back to Home
            </button>
          </div>
          <BuilderInterface onGenerate={handleGenerate} isGenerating={isGenerating} />
          {projects.length > 0 && (
            <ProjectGallery projects={projects} onProjectClick={handleProjectClick} />
          )}
        </div>
      )}

      {previewData && (
        <Preview
          code={previewData.code}
          projectName={previewData.name}
          onClose={() => setPreviewData(null)}
        />
      )}
      <SpeedInsights />
    </div>
  );
}

export default App;
