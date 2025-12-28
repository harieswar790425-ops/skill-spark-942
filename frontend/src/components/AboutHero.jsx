import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AboutHero() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-10 items-center">
        <div className="flex flex-col gap-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
            Our Story
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            Founded in 2020, LearnHub was built on the belief that education should be accessible, flexible, and aligned with real-world demands.
          </p>
          <p className="text-gray-600">
            Today, we empower thousands of learners worldwide to advance their careers through expert-led online courses.
          </p>
          <div className="flex items-center gap-6 text-indigo-600">
            <div className="flex items-center gap-2">
              <Icon name="Globe" className="w-5 h-5" />
              <span className="font-medium">Global Community</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Zap" className="w-5 h-5" />
              <span className="font-medium">Industry Relevant</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl h-80 md:h-96 shadow-2xl" />
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-yellow-300 rounded-2xl -z-10" />
        </div>
      </div>
    </section>
  );
}