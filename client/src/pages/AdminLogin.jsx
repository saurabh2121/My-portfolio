import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../services/api';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide email and password.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await AuthService.login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    }
    setLoading(false);
  };

  return (
    <section className="min-h-screen bg-black-pure text-white-pure flex flex-col justify-center items-center px-6 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

      <div className="w-full max-w-md bg-black-card border border-gray-dark p-8 relative rounded-sm z-10">
        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-white-pure"></div>
        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-white-pure"></div>
        <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-white-pure"></div>
        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-white-pure"></div>

        <div className="text-center mb-8">
          <span className="font-mono text-xs text-gray-muted uppercase tracking-widest block mb-2">Security Access</span>
          <h2 className="text-2xl font-extrabold font-mono tracking-wider">Admin Login</h2>
        </div>

        {error && (
          <div className="p-3 bg-black-pure border border-dashed border-red-500 text-red-500 font-mono text-xs text-center rounded-sm mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex flex-col space-y-1">
            <label htmlFor="email" className="text-xs font-mono text-gray-muted uppercase tracking-wider">
              Control Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-black-pure border border-gray-dark focus:border-white-pure px-4 py-2.5 text-sm outline-none transition-colors text-white-pure rounded-sm"
              placeholder="admin@saurabh.com"
              required
            />
          </div>

          <div className="flex flex-col space-y-1">
            <label htmlFor="password" className="text-xs font-mono text-gray-muted uppercase tracking-wider">
              Access Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-black-pure border border-gray-dark focus:border-white-pure px-4 py-2.5 text-sm outline-none transition-colors text-white-pure rounded-sm"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-white-pure text-black-pure border border-white-pure hover:bg-black-pure hover:text-white-pure font-bold font-mono text-sm tracking-widest uppercase transition-all duration-350 cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Establish Session'}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-gray-dark/50 pt-4">
          <button
            onClick={() => navigate('/')}
            className="text-xs font-mono text-gray-muted hover:text-white-pure underline transition-colors cursor-pointer"
          >
            Return to Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;
