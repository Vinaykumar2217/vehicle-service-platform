'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import AuthLayout from '@/app/components/AuthLayout';
import FormInput from '@/app/components/FormInput';
import SocialAuthButtons from '@/app/components/SocialAuthButtons';

export default function LoginPage() {
    const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password,
});

setIsLoading(false);

if (error) {
  alert(error.message);
  return;
}

alert("Login Successful!");
router.push("/dashboard");

    // Show success message
    alert(`✅ Login successful!\nEmail: ${email}\nRemember Me: ${rememberMe}`);
    
    // Reset form
    setEmail('');
    setPassword('');
    setRememberMe(false);
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your account">
      <form onSubmit={handleSubmit} className="space-y-6">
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

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-white/20 bg-white/10 cursor-pointer accent-sky-400"
            />
            <span className="text-white/80 text-sm">Remember me</span>
          </label>
          <Link href="/forgot-password" className="text-sky-400 hover:text-sky-300 text-sm transition">
            Forgot password?
          </Link>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 disabled:from-sky-400/50 disabled:to-blue-600/50 text-white font-bold py-3 rounded-xl transition transform hover:scale-105 disabled:hover:scale-100"
        >
          {isLoading ? '⏳ Signing in...' : '🔓 Sign In'}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/60 text-sm">or</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Social Auth */}
        <SocialAuthButtons />

        {/* Register Link */}
        <p className="text-center text-white/60 text-sm">
          Don't have an account?{' '}
          <Link href="/register" className="text-sky-400 hover:text-sky-300 font-semibold transition">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
