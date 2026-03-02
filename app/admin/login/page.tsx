'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        sessionStorage.setItem('admin_token', data.token);
        router.push('/admin');
      } else {
        setError(data.error || 'Invalid password');
      }
    } catch (err) {
      setError('Failed to authenticate');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="border-4 border-foreground bg-card p-8">
          <h1 className="text-4xl font-black mb-2">Admin Access</h1>
          <p className="text-lg font-bold mb-8 opacity-70 border-b-2 border-foreground pb-6">
            Secure Configuration
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-bold mb-3">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 border-2 border-foreground bg-background text-foreground font-bold focus:outline-none focus:ring-2 focus:ring-foreground"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="p-4 border-2 border-destructive bg-background text-destructive font-bold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-primary text-primary-foreground border-2 border-primary font-bold text-lg hover:bg-secondary hover:border-secondary transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Login'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t-2 border-foreground">
            <Link
              href="/"
              className="inline-block px-4 py-2 bg-card text-foreground border-2 border-foreground font-bold hover:bg-secondary transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
