'use client';

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
}

const tagColors: { [key: string]: string } = {
  'REACT': 'bg-blue-500',
  'CSS': 'bg-purple-500',
  'TYPESCRIPT': 'bg-orange-500',
  'REACT NATIVE': 'bg-green-500'
};

export default function BlogCard({ title, excerpt, date, readTime, tag }: BlogCardProps) {
  const bgColor = tagColors[tag] || 'bg-blue-500';

  return (
    <a
      href="#"
      className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-8px] animate-fade-in-up border border-gray-100"
    >
      <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden relative">
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white ${bgColor}`}>
          {tag}
        </div>
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          [Blog Image]
        </div>
      </div>

      <div className="p-8 bg-white">
        <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-cyan-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-8 leading-relaxed text-base">{excerpt}</p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{date}</span>
          <span>{readTime}</span>
        </div>
      </div>
    </a>
  );
}
