import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const team = [
  { name: 'Dr. Emily White', role: 'CEO & Founder', bio: 'Former professor with a passion for scalable education.' },
  { name: 'Michael Green', role: 'Head of Engineering', bio: 'Ex-Google engineer building robust learning platforms.' },
  { name: 'Sarah Blue', role: 'Head of Curriculum', bio: 'Instructional designer dedicated to learner success.' },
  { name: 'James Gray', role: 'Community Lead', bio: 'Connector of people and champion of inclusive learning.' },
];

export default function TeamSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Meet the Team</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">The educators, engineers, and creators behind LearnHub.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map(m => (
            <div key={m.name} className="bg-white rounded-2xl p-6 shadow hover:shadow-xl duration-300 text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full mb-4" />
              <h3 className="text-lg font-semibold text-gray-900">{m.name}</h3>
              <p className="text-indigo-600 text-sm mb-2">{m.role}</p>
              <p className="text-gray-600 text-sm">{m.bio}</p>
              <div className="mt-4 flex justify-center gap-3">
                <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-indigo-600 duration-300">
                  <Icon name="Linkedin" className="w-5 h-5" />
                </a>
                <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-indigo-600 duration-300">
                  <Icon name="Twitter" className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}