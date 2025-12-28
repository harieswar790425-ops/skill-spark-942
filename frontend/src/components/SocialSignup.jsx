import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const providers = [
  { name: 'Google', icon: 'Chrome' },
  { name: 'GitHub', icon: 'Github' },
  { name: 'Microsoft', icon: 'Windows' },
];

export default function SocialSignup() {
  const handle = provider => {
    // TODO: connect OAuth endpoint
    alert(`Redirecting to ${provider} OAuth (mock)`);
  };

  return (
    <div className="mt-6">
      <div className="relative flex items-center justify-center">
        <div className="border-t border-gray-200 w-full" />
        <span className="bg-white px-4 text-sm text-gray-500 absolute">or sign up with</span>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-4">
        {providers.map(p => (
          <button
            key={p.name}
            onClick={() => handle(p.name)}
            className="border border-gray-200 rounded-xl py-2 hover:bg-gray-50 active:scale-95 duration-300 flex items-center justify-center gap-2"
            aria-label={`Sign up with ${p.name}`}
          >
            <Icon name={p.icon} className="w-5 h-5" />
            <span className="text-sm text-gray-700">{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}