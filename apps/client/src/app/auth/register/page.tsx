'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { Car, Briefcase } from 'lucide-react';

const COUNTRIES = [
  'Ghana', 'Nigeria', 'South Africa', 'Kenya', 'United States', 'United Kingdom',
  'Canada', 'Germany', 'France', 'UAE', 'Saudi Arabia', 'India', 'Australia',
  'Netherlands', 'Italy', 'Spain', 'Brazil', 'Mexico', 'China', 'Japan',
];

type RoleType = 'CLIENT' | 'PRO';

function RegisterForm() {
  const searchParams = useSearchParams();
  const initialRole =
    searchParams.get('role')?.toUpperCase() === 'PRO' ? 'PRO' : 'CLIENT';

  const [role, setRole] = useState<RoleType>(initialRole);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [registeredState, setRegisteredState] = useState<{
    role: RoleType;
    email: string;
    verificationEmailSent?: boolean;
  } | null>(null);

  useEffect(() => {
    const param = searchParams.get('role')?.toUpperCase();
    if (param === 'PRO' || param === 'CLIENT') {
      setRole(param);
    }
  }, [searchParams]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.country) newErrors.country = 'Please select a country';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Min 8 characters';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          country: formData.country,
          password: formData.password,
          role,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Registration failed');

      toast.success(
        role === 'PRO'
          ? 'Host account submitted! Check your email.'
          : 'Account created! Welcome to BloomWheels.'
      );

      setRegisteredState({
        role,
        email: formData.email.trim(),
        verificationEmailSent: data.verificationEmailSent,
      });

      if (role === 'CLIENT') {
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1200);
      }
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 bg-[#1a1a1a] border rounded-xl text-white placeholder-[#555] outline-none transition-colors ${
      errors[field] ? 'border-red-500' : 'border-[#2a2a2a] focus:border-[#d4af37]'
    }`;

  if (registeredState) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4 py-12">
        <div className="w-full max-w-md bg-[#111111] border border-[#2a2a2a] rounded-2xl p-8 text-center shadow-2xl">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
            {registeredState.role === 'PRO' ? (
              <Briefcase className="w-7 h-7" />
            ) : (
              <Car className="w-7 h-7" />
            )}
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            {registeredState.role === 'PRO'
              ? 'Pro Host Application Received'
              : 'Account Created'}
          </h1>
          <p className="text-sm text-[#a0a0a0] mb-6 leading-relaxed">
            {registeredState.verificationEmailSent === false
              ? `We created your account for ${registeredState.email}, but the verification email could not be sent right now. Confirm your Resend sender domain before retrying.`
              : `We sent a verification link to ${registeredState.email}.`}
          </p>
          {registeredState.role === 'PRO' ? (
            <div className="space-y-3">
              <p className="text-xs text-[#a0a0a0]">
                Your Pro host account starts in <span className="text-[#d4af37]">PENDING</span> status until approved.
              </p>
              <a
                href={process.env.NEXT_PUBLIC_PRO_URL || 'https://pro.bloomwheels.com'}
                className="block w-full py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#c4a030] transition-colors"
              >
                Go to Pro Portal
              </a>
            </div>
          ) : (
            <Link
              href="/dashboard"
              className="block w-full py-3 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#c4a030] transition-colors"
            >
              Go to Dashboard
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4 py-12 pt-24">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-[#a0a0a0]">
            {role === 'PRO'
              ? 'List your luxury fleet and earn with BloomWheels Pro'
              : 'Join BloomWheels and rent in luxury'}
          </p>
        </div>

        <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-8 shadow-2xl">
          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setRole('CLIENT')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold transition-colors ${
                role === 'CLIENT'
                  ? 'bg-[#d4af37] text-[#0a0a0a] border-[#d4af37]'
                  : 'bg-[#1a1a1a] text-[#a0a0a0] border-[#2a2a2a] hover:text-white'
              }`}
            >
              <Car className="w-4 h-4" />
              Client (Renter)
            </button>
            <button
              type="button"
              onClick={() => setRole('PRO')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-semibold transition-colors ${
                role === 'PRO'
                  ? 'bg-[#d4af37] text-[#0a0a0a] border-[#d4af37]'
                  : 'bg-[#1a1a1a] text-[#a0a0a0] border-[#2a2a2a] hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Pro (Host)
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#d4af37] mb-1.5">First Name</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="John"
                  className={inputClass('firstName')}
                />
                {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Last Name</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Doe"
                  className={inputClass('lastName')}
                />
                {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
                className={inputClass('email')}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+234 800 000 0000"
                className={inputClass('phone')}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Country</label>
              <select
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className={`${inputClass('country')} appearance-none cursor-pointer`}
              >
                <option value="" className="bg-[#1a1a1a] text-[#555]">Select your country</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c} className="bg-[#1a1a1a] text-white">{c}</option>
                ))}
              </select>
              {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Min 8 characters"
                className={inputClass('password')}
              />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
              {formData.password && (
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        formData.password.length >= i * 2 ? 'bg-[#d4af37]' : 'bg-[#2a2a2a]'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#d4af37] mb-1.5">Confirm Password</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Repeat password"
                className={inputClass('confirmPassword')}
              />
              {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            <label className="flex items-start gap-3 text-sm text-[#a0a0a0] cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                className="mt-0.5 w-4 h-4 rounded border-[#2a2a2a] bg-[#1a1a1a] text-[#d4af37]"
              />
              <span>
                I agree to the{' '}
                <Link href="/terms" className="text-[#d4af37] hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-[#d4af37] hover:underline">Privacy Policy</Link>
              </span>
            </label>
            {errors.agreeTerms && <p className="text-red-400 text-xs">{errors.agreeTerms}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-[#d4af37] text-[#0a0a0a] font-bold rounded-xl hover:bg-[#c4a030] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating account...
                </>
              ) : role === 'PRO' ? (
                'Create Pro Host Account'
              ) : (
                'Create Client Account'
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#2a2a2a] text-center">
            <p className="text-[#a0a0a0]">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-[#d4af37] font-semibold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-[#a0a0a0]">
          Loading...
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}