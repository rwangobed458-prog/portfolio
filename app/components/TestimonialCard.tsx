'use client';

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
}

export default function TestimonialCard({ name, role, text }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-cyan-500 animate-fade-in-up">
      <div className="flex gap-2 mb-8">
        {[...Array(3)].map((_, i) => (
          <span key={i} className="text-2xl text-cyan-500">❝</span>
        ))}
      </div>
      <p className="text-gray-700 italic leading-relaxed mb-10">{text}</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
          {name[0]}
        </div>
        <div>
          <p className="font-bold text-gray-900 text-sm">{name}</p>
          <p className="text-xs text-gray-600">{role}</p>
        </div>
      </div>
    </div>
  );
}
