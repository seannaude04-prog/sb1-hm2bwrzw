import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';

interface BuilderInterfaceProps {
  onGenerate: (prompt: string, type: 'app' | 'website') => Promise<void>;
  isGenerating: boolean;
}

export default function BuilderInterface({ onGenerate, isGenerating }: BuilderInterfaceProps) {
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState<'app' | 'website'>('website');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      await onGenerate(prompt.trim(), type);
    }
  };

  const examples = [
    'A modern portfolio website for a photographer',
    'A task management app with dark mode',
    'An e-commerce landing page for sneakers',
    'A restaurant menu website with online ordering',
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
          <Wand2 className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Describe Your Vision</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What type of project?
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setType('website')}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                type === 'website'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Website
            </button>
            <button
              type="button"
              onClick={() => setType('app')}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                type === 'app'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              App
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Describe what you want to create
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="E.g., A modern portfolio website with a hero section, project gallery, and contact form..."
            className="w-full h-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            disabled={isGenerating}
          />
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-2">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {examples.map((example, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setPrompt(example)}
                className="text-sm px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                disabled={isGenerating}
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!prompt.trim() || isGenerating}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>Generate {type === 'app' ? 'App' : 'Website'}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
