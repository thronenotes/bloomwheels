'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';

export default function ProLoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clientUrl =
    process.env.NEXT_PUBLIC_CLIENT_URL || 'https://bloomwheels.com';

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/pro/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Login failed');

      if (data.user?.status === 'PENDING') {
        toast('Your Pro Host account is pending admin approval.', { icon: '⏳' });
      } else {
        toast.success('Welcome back, host!');
      }

      window.location.href = '/dashboard';
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d4af37]/10 rounded-2xl mb-4">
            <svg className="w-8 h-8 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Pro Host Login</h1>
          <p className="text-[#a0a0a0]">Access your host dashboard and manage your fleet</p>
        </div>

        <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="host@bloomwheels.com"
                className={`w-full px-4 py-3 bg-[#1a1a1a] border rounded-xl text-white placeholder-[#555] outline-none transition-colors ${
                  errors.email ? 'border-red-500' : 'border-[#2a2a2a] focus:border-[#d4af37]'
                }`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className={`w-full px-4 py-3 bg-[#1a1a1a] border rounded-xl text-white placeholder-[#555] outline-none transition-colors ${
                  errors.password ? 'border-red-500' : 'border-[#2a2a2a] focus:border-[#d4af37]'
                }`}
              />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#c4a030] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#2a2a2a] text-center space-y-3">
            <Link href="/auth/forgot-password" className="text-sm text-[#d4af37] hover:underline block">
              Forgot password?
            </Link>
            <p className="text-[#a0a0a0] text-sm">
              Not a host yet?{' '}
              <a
                href={`${clientUrl}/auth/register?role=PRO`}
                className="text-[#d4af37] font-semibold hover:underline"
              >
                Apply to become a host
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}