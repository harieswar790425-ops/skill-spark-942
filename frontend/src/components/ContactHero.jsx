import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ContactHero() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">Get in Touch</h1>
        <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          Have questions, feedback, or partnership ideas? We'd love to hear from you.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:support@learnhub.com" className="bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 active:scale-95 duration-300 shadow-lg flex items-center justify-center gap-2">
            <Icon name="Mail" className="w-5 h-5" />
            Email Us
          </a>
          <a href="tel:+1234567890" className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-2xl hover:bg-indigo-50 active:scale-95 duration-300 flex items-center justify-center gap-2">
            <Icon name="Phone" className="w-5 h-5" />
            +1 (234) 567-890
          </a>
        </div>
      </div>
    </section>
  );
}