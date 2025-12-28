import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const points = [
  { icon: 'Unlock', title: 'Accessible Education', desc: 'Break down barriers to learning with affordable, online-first courses.' },
  { icon: 'TrendingUp', title: 'Career Growth', desc: 'Equip learners with skills that translate into real career opportunities.' },
  { icon: 'Users', title: 'Community Driven', desc: 'Foster a supportive network of mentors, peers, and industry experts.' },
];

export default function MissionSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl h-80 shadow-lg" />
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Mission</h2>
          <p className="text-lg text-gray-700">
            To democratize education by providing high-quality, industry-relevant courses that empower individuals to achieve their personal and professional goals.
          </p>
          <div className="space-y-4">
            {points.map(p => (
              <div key={p.title} className="flex gap-4">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center shrink-0">
                  <Icon name={p.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{p.title}</h3>
                  <p className="text-gray-600 text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}