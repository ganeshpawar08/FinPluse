'use client';
import { useState } from 'react';
import { supabase } from '@/utils/supabase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (isSignUp) {
      // Sign Up flow
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setMessage(`Error: ${error.message}`);
        setLoading(false);
        return;
      }

      // Check if user needs to confirm email or if session is active
      if (data?.session) {
        setMessage('Account created! Logging in...');
      } else {
        setMessage('Account created! Please check your email for confirmation link.');
        setLoading(false);
        return;
      }
    } else {
      // Login flow
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setMessage(`Error: ${error.message}`);
        setLoading(false);
        return;
      }

      setMessage('Login successful! Redirecting...');
    }

    // REDIRECTION FIX: Pehle explicitly session set verify karo, phir refresh routing use karo
    setTimeout(async () => {
      // Force refresh auth memory session storage
      await supabase.auth.refreshSession();
      // Go directly to settings or dashboard dashboard
      window.location.href = '/dashboard/settings';
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-green-400 mb-6 text-center">
          {isSignUp ? 'Create Account' : 'Login to finpluse'}
        </h1>

        {message && (
          <div
            className={`p-3 rounded-lg text-center text-sm mb-4 ${
              message.includes('Error')
                ? 'bg-red-950 border border-red-800 text-red-400'
                : 'bg-green-950 border border-green-800 text-green-400'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="••••••••"
              className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 bg-green-500 hover:bg-green-600 transition-colors text-gray-950 font-bold rounded-lg disabled:opacity-50 mt-4"
          >
            {loading
              ? 'Please wait...'
              : isSignUp
              ? 'Sign Up'
              : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-5">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              setMessage('');
            }}
            className="text-green-400 hover:underline font-medium"
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
}