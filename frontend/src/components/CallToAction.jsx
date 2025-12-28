import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CallToAction() {
  return (
    <section className="py-20 bg-indigo-600">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white">Start Learning Today</h2>
        <p className="mt-4 text-lg text-indigo-100">Join thousands of learners and take the next step in your career.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/signup" className="bg-white text-indigo-600 px-6 py-3 rounded-2xl hover:bg-gray-100 active:scale-95 duration-300 shadow-lg flex items-center justify-center gap-2">
            <Icon name="Rocket" className="w-5 h-5" />
            Get Started Free
          </Link>
          <a href="#" className="border-2 border-white text-white px-6 py-3 rounded-2xl hover:bg-white hover:text-indigo-600 active:scale-95 duration-300 flex items-center justify-center gap-2">
            <Icon name="Play" className="w-5 h-5" />
            Watch Demo
          </a>
        </div>
      </div>
    </section>
  );
}