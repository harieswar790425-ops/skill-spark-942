import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-black/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">LearnHub</Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-gray-800 hover:text-indigo-600 duration-300">Home</Link>
          <Link to="/courses" className="text-gray-800 hover:text-indigo-600 duration-300">Courses</Link>
          <Link to="/about" className="text-gray-800 hover:text-indigo-600 duration-300">About</Link>
          <Link to="/contact" className="text-gray-800 hover:text-indigo-600 duration-300">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden md:inline-block text-gray-800 hover:text-indigo-600 duration-300">Login</Link>
          <Link to="/signup" className="hidden md:inline-block bg-indigo-600 text-white px-4 py-2 rounded-2xl hover:bg-indigo-700 active:scale-95 duration-300">Sign Up</Link>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            <Icon name={open ? 'X' : 'Menu'} className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-black/10 px-6 pb-4 space-y-3">
          <Link to="/" onClick={() => setOpen(false)} className="block text-gray-800 hover:text-indigo-600">Home</Link>
          <Link to="/courses" onClick={() => setOpen(false)} className="block text-gray-800 hover:text-indigo-600">Courses</Link>
          <Link to="/about" onClick={() => setOpen(false)} className="block text-gray-800 hover:text-indigo-600">About</Link>
          <Link to="/contact" onClick={() => setOpen(false)} className="block text-gray-800 hover:text-indigo-600">Contact</Link>
          <Link to="/login" onClick={() => setOpen(false)} className="block text-gray-800 hover:text-indigo-600">Login</Link>
          <Link to="/signup" onClick={() => setOpen(false)} className="block bg-indigo-600 text-white px-4 py-2 rounded-2xl hover:bg-indigo-700 active:scale-95 duration-300">Sign Up</Link>
        </div>
      )}
    </header>
  );
}