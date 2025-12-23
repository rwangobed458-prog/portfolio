'use client';

interface ProjectCardProps {
  id: number;
  title: string;
  description: string;
  problem: string;
  tags: string[];
  links: {
    code: string;
    demo: string;
  };
}

export default function ProjectCard({ id, title, description, problem, tags, links }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:translate-y-[-8px] animate-fade-in-up border border-gray-100">
      <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden relative">
        <div className="absolute top-4 right-4 bg-cyan-500 text-white px-4 py-2 rounded-full text-sm font-semibold z-10">
          {id.toString().padStart(2, '0')}
        </div>
        <div className="w-full h-full flex items-center justify-center text-gray-400 text-lg">
          [Project Image]
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-gray-600 mb-10 text-base leading-relaxed">{description}</p>

        <div className="bg-cyan-50 rounded-lg p-5 mb-10 border-l-4 border-cyan-500">
          <p className="text-gray-700 font-semibold text-sm leading-relaxed">
            <span className="text-cyan-600">✓ Problem Solved:</span> {project.problem}
          </p>
        </div>

        <div className="mb-10">
          <p className="text-gray-500 text-xs font-bold mb-4 uppercase tracking-wider">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-8">
          <a href={links.code} className="text-cyan-600 hover:text-cyan-700 font-semibold text-sm transition-colors">
            View Code
          </a>
          <a href={links.demo} className="text-cyan-600 hover:text-cyan-700 font-semibold text-sm transition-colors">
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
