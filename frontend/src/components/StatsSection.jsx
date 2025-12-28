import React from 'react';

const stats = [
  { value: '50K+', label: 'Active Learners' },
  { value: '250+', label: 'Expert Instructors' },
  { value: '500+', label: 'Courses' },
  { value: '95%', label: 'Satisfaction Rate' },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-indigo-600">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
        {stats.map(s => (
          <div key={s.label}>
            <div className="text-4xl md:text-5xl font-bold">{s.value}</div>
            <div className="mt-2 text-indigo-200">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}