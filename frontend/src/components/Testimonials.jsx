import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const testimonials = [
  { name: 'Sarah Johnson', role: 'Product Manager', company: 'TechCorp', text: 'The courses here transformed my career. Clear, concise, and practical.' },
  { name: 'Michael Chen', role: 'Software Engineer', company: 'StartupXYZ', text: 'I landed a new job within two months of completing the React track.' },
  { name: 'Emily Davis', role: 'UX Designer', company: 'CreativeStudio', text: 'High-quality content and amazing community support. Highly recommend!' },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">What Our Learners Say</h2>
          <p className="mt-4 text-lg text-gray-600">Real stories from professionals who grew with us.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(t => (
            <div key={t.name} className="bg-gray-50 rounded-2xl p-8 flex flex-col gap-4">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => <Icon key={i} name="Star" className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-gray-700 italic">“{t.text}”</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-200 rounded-full" />
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-600">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}