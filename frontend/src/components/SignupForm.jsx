import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SignupForm() {
  const [form, setForm] = React.useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [agree, setAgree] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handle = e => {
    e.preventDefault();
    if (form.password !== form.confirm) return alert('Passwords do not match');
    if (!agree) return alert('Please accept the terms');
    setLoading(true);
    setTimeout(() => {
      // TODO: connect API endpoint /api/auth/signup
      setLoading(false);
      alert('Account created successfully (mock)');
    }, 800);
  };

  return (
    <form onSubmit={handle} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 duration-300"
          placeholder="Jane Doe"
        />
      </div>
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
            type={showPass ? 'text' : 'password'}
            required
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 duration-300"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 duration-300"
            aria-label="Toggle password visibility"
          >
            <Icon name={showPass ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
        <div className="relative">
          <input
            type={showConfirm ? 'text' : 'password'}
            required
            value={form.confirm}
            onChange={e => setForm({ ...form, confirm: e.target.value })}
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 duration-300"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 duration-300"
            aria-label="Toggle confirm visibility"
          >
            <Icon name={showConfirm ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
          </button>
        </div>
      </div>
      <label className="flex items-start gap-2 text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={agree}
          onChange={e => setAgree(e.target.checked)}
          className="mt-1 rounded text-indigo-600 focus:ring-indigo-500"
        />
        <span className="text-gray-700">
          I agree to the{' '}
          <a href="#" className="text-indigo-600 hover:text-indigo-700 duration-300">Terms of Service</a>{' '}
          and{' '}
          <a href="#" className="text-indigo-600 hover:text-indigo-700 duration-300">Privacy Policy</a>
        </span>
      </label>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 active:scale-95 disabled:opacity-50 duration-300 flex items-center justify-center gap-2"
      >
        {loading ? (
          <><Icon name="Loader" className="w-5 h-5 animate-spin" /> Creating...</>
        ) : (
          <><Icon name="UserPlus" className="w-5 h-5" /> Create Account</>
        )}
      </button>
      <p className="text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-600 hover:text-indigo-700 duration-300">Sign in</Link>
      </p>
    </form>
  );
}