import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const cards = [
  { icon: 'Sparkles', title: 'Expert Instructors', desc: 'Learn from industry professionals and academics.' },
  { icon: 'Clock', title: 'Flexible Schedule', desc: 'Study at your own pace, anytime and anywhere.' },
  { icon: 'Badge', title: 'Certified Courses', desc: 'Earn recognized certificates to boost your career.' },
];

export default function ValueProposition() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Why Choose LearnHub?</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to grow skills and advance your future.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map(c => (
            <div key={c.title} className="bg-indigo-50 rounded-2xl p-8 hover:shadow-xl duration-300">
              <div className="mb-4 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                <Icon name={c.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{c.title}</h3>
              <p className="text-gray-700">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}