import { Calendar, Eye } from 'lucide-react';
import type { ProjectData } from '../types';

interface ProjectGalleryProps {
  projects: ProjectData[];
  onProjectClick: (project: ProjectData) => void;
}

export default function ProjectGallery({ projects, onProjectClick }: ProjectGalleryProps) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Creations</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => onProjectClick(project)}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center relative overflow-hidden">
              {project.preview_image ? (
                <img
                  src={project.preview_image}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-6xl">🎨</div>
              )}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white rounded-full p-3">
                    <Eye className="w-6 h-6 text-gray-900" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-1 truncate">{project.name}</h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{project.description}</p>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(project.created_at).toLocaleDateString()}</span>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full capitalize">
                  {project.type}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
