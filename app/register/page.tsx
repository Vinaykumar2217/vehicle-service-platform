'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import AuthLayout from '@/app/components/AuthLayout';
import FormInput from '@/app/components/FormInput';
import SocialAuthButtons from '@/app/components/SocialAuthButtons';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
    password?: string;
    confirmPassword?: string;
    agreeTerms?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to Terms & Conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsLoading(true);

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone,
        },
      },
    });

    if (error) throw error;

    alert("Registration successful! Please check your email.");

    router.push("/login");
  } catch (err: any) {
    alert(err.message);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <AuthLayout title="Create Account" subtitle="Join Velciti today">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <FormInput
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={fullName}
          onChange={setFullName}
          error={errors.fullName}
          icon="👤"
        />

        {/* Email */}
        <FormInput
          label="Email"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={setEmail}
          error={errors.email}
          icon="📧"
        />

        {/* Phone Number */}
        <FormInput
          label="Phone Number"
          type="tel"
          placeholder="9876543210"
          value={phone}
          onChange={setPhone}
          error={errors.phone}
          icon="📱"
        />

        {/* Password */}
        <FormInput
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={setPassword}
          error={errors.password}
          icon="🔐"
          showToggle
          isVisible={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
        />

        {/* Confirm Password */}
        <FormInput
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={setConfirmPassword}
          error={errors.confirmPassword}
          icon="✅"
          showToggle
          isVisible={showConfirmPassword}
          onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
        />

        {/* Terms & Conditions */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4 h-4 rounded border-white/20 bg-white/10 cursor-pointer accent-sky-400 mt-1"
            />
            <span className="text-white/80 text-sm">
              I agree to the{' '}
              <a href="#" className="text-sky-400 hover:text-sky-300 transition">
                Terms & Conditions
              </a>{' '}
              and{' '}
              <a href="#" className="text-sky-400 hover:text-sky-300 transition">
                Privacy Policy
              </a>
            </span>
          </label>
          {errors.agreeTerms && <p className="text-red-400 text-sm mt-2">{errors.agreeTerms}</p>}
        </div>

        {/* Register Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 disabled:from-sky-400/50 disabled:to-blue-600/50 text-white font-bold py-3 rounded-xl transition transform hover:scale-105 disabled:hover:scale-100"
        >
          {isLoading ? '⏳ Creating Account...' : '📝 Create Account'}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/60 text-sm">or</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Social Auth */}
        <SocialAuthButtons />

        {/* Login Link */}
        <p className="text-center text-white/60 text-sm">
          Already have an account?{' '}
          <Link href="/login" className="text-sky-400 hover:text-sky-300 font-semibold transition">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
