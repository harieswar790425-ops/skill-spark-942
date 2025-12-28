import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function LoginForm() {
  const [show, setShow] = React.useState(false);
  const [form, setForm] = React.useState({ email: '', password: '' });
  const [loading, setLoading] = React.useState(false);

  const handle = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      // TODO: connect API endpoint /api/auth/login
      setLoading(false);
      alert('Login successful (mock)');
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
        <p className="text-gray-600 text-sm mt-1">Sign in to continue your learning journey</p>
      </div>
      <form onSubmit={handle} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 duration-300"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              required
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 duration-300"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 duration-300"
              aria-label="Toggle password visibility"
            >
              <Icon name={show ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500" />
            <span className="text-gray-700">Remember me</span>
          </label>
          <a href="#" className="text-indigo-600 hover:text-indigo-700 duration-300">Forgot password?</a>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 active:scale-95 disabled:opacity-50 duration-300 flex items-center justify-center gap-2"
        >
          {loading ? (
            <><Icon name="Loader" className="w-5 h-5 animate-spin" /> Signing in...</>
          ) : (
            <><Icon name="LogIn" className="w-5 h-5" /> Sign In</>
          )}
        </button>
      </form>
      <p className="text-center text-sm text-gray-600 mt-4">
        Don't have an account?{' '}
        <Link to="/signup" className="text-indigo-600 hover:text-indigo-700 duration-300">Sign up</Link>
      </p>
    </div>
  );
}