import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const info = [
  { icon: 'MapPin', title: 'Address', lines: ['123 Education St.', 'San Francisco, CA 94105'] },
  { icon: 'Phone', title: 'Phone', lines: ['+1 (234) 567-890'], href: 'tel:+1234567890' },
  { icon: 'Mail', title: 'Email', lines: ['support@learnhub.com'], href: 'mailto:support@learnhub.com' },
  { icon: 'Clock', title: 'Hours', lines: ['Mon - Fri: 9am - 6pm PST'] },
];

export default function ContactInfo() {
  return (
    <div className="bg-indigo-600 text-white rounded-2xl p-8 flex flex-col gap-6">
      <h2 className="text-2xl font-bold">Contact Information</h2>
      <div className="space-y-4">
        {info.map(i => (
          <div key={i.title} className="flex gap-4">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
              <Icon name={i.icon} className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">{i.title}</h3>
              {i.href ? (
                <a href={i.href} className="text-indigo-100 hover:underline text-sm">{i.lines[0]}</a>
              ) : (
                <p className="text-indigo-100 text-sm">{i.lines.map(l => <span key={l} className="block">{l}</span>)}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-6 border-t border-white/10">
        <p className="text-indigo-100 text-sm">Follow us for updates and tips.</p>
        <div className="flex gap-3 mt-3">
          {['Twitter', 'Linkedin', 'Github'].map(s => (
            <a key={s} href="#" aria-label={s} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 duration-300">
              <Icon name={s} className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}