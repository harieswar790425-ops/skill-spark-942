import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ForgotPassword() {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handle = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      // TODO: connect API endpoint /api/auth/forgot-password
      setLoading(false);
      setSent(true);
    }, 800);
  };

  if (!open) {
    return (
      <div className="mt-4 text-center">
        <button
          onClick={() => setOpen(true)}
          className="text-sm text-indigo-600 hover:text-indigo-700 duration-300"
        >
          Forgot your password?
        </button>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4 text-center">
        <Icon name="CheckCircle" className="w-6 h-6 text-green-600 mx-auto mb-2" />
        <p className="text-sm text-gray-700">Check your inbox for reset instructions.</p>
        <button
          onClick={() => { setOpen(false); setSent(false); setEmail(''); }}
          className="mt-2 text-sm text-indigo-600 hover:text-indigo-700 duration-300"
        >
          Back to login
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4 bg-white border border-gray-200 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">Reset Password</h3>
        <button onClick={() => setOpen(false)} aria-label="Close">
          <Icon name="X" className="w-5 h-5 text-gray-400 hover:text-gray-600 duration-300" />
        </button>
      </div>
      <p className="text-sm text-gray-600 mb-3">Enter your email and we'll send you instructions.</p>
      <form onSubmit={handle} className="space-y-3">
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 duration-300"
          placeholder="you@example.com"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 active:scale-95 disabled:opacity-50 duration-300 flex items-center justify-center gap-2"
        >
          {loading ? (
            <><Icon name="Loader" className="w-4 h-4 animate-spin" /> Sending...</>
          ) : (
            <><Icon name="Send" className="w-4 h-4" /> Send Reset Link</>
          )}
        </button>
      </form>
    </div>
  );
}