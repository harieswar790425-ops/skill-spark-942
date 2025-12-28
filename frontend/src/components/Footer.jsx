import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer() {
  const socials = ['Twitter', 'Linkedin', 'Github'];
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-2">LearnHub</h3>
          <p className="text-gray-400">Empowering learners worldwide with high-quality online education.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white duration-300">Home</Link></li>
            <li><Link to="/courses" className="hover:text-white duration-300">Courses</Link></li>
            <li><Link to="/about" className="hover:text-white duration-300">About</Link></li>
            <li><Link to="/contact" className="hover:text-white duration-300">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white duration-300">Help Center</a></li>
            <li><a href="#" className="hover:text-white duration-300">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white duration-300">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Follow Us</h4>
          <div className="flex gap-4">
            {socials.map(s => (
              <a key={s} href="#" aria-label={s} className="text-gray-400 hover:text-white duration-300">
                <Icon name={s} className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center text-gray-500 text-sm py-6">
        © {new Date().getFullYear()} LearnHub. All rights reserved.
      </div>
    </footer>
  );
}