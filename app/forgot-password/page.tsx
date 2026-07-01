'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import AuthLayout from '@/app/components/AuthLayout';
import FormInput from '@/app/components/FormInput';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email');
      return false;
    }

    setError('');
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);

    // Show success state
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setEmail('');
    setError('');
    setIsSubmitted(false);
  };

  return (
    <AuthLayout
      title={isSubmitted ? 'Check Your Email' : 'Reset Password'}
      subtitle={
        isSubmitted
          ? 'We sent password reset instructions to your email'
          : 'Enter your email to receive a password reset link'
      }
    >
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <FormInput
            label="Email Address"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={setEmail}
            error={error}
            icon="📧"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 disabled:from-sky-400/50 disabled:to-blue-600/50 text-white font-bold py-3 rounded-xl transition transform hover:scale-105 disabled:hover:scale-100"
          >
            {isLoading ? '⏳ Sending...' : '📬 Send Reset Link'}
          </button>

          {/* Back to Login */}
          <p className="text-center text-white/60 text-sm">
            Remember your password?{' '}
            <Link href="/login" className="text-sky-400 hover:text-sky-300 font-semibold transition">
              Sign in
            </Link>
          </p>
        </form>
      ) : (
        <div className="space-y-6 text-center">
          {/* Success Icon */}
          <div className="inline-block">
            <div className="bg-green-500/20 border border-green-400 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
              <span className="text-4xl">✅</span>
            </div>
          </div>

          {/* Success Message */}
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Reset Link Sent!</h3>
            <p className="text-white/70">
              We've sent a password reset link to{' '}
              <span className="font-semibold text-sky-400">{email}</span>. Please check your email
              and follow the instructions to reset your password.
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-blue-500/10 border border-blue-400/30 rounded-xl p-4">
            <p className="text-white/80 text-sm">
              💡 <span className="font-semibold">Tip:</span> Check your spam folder if you don't
              see the email in your inbox.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleReset}
              className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl transition border border-white/20"
            >
              🔄 Try Another Email
            </button>
            <Link
              href="/login"
              className="block bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white font-bold py-3 rounded-xl transition transform hover:scale-105 text-center"
            >
              🔓 Back to Sign In
            </Link>
          </div>

          {/* Resend Option */}
          <p className="text-white/60 text-sm">
            Didn't receive the email?{' '}
            <button
              onClick={handleReset}
              className="text-sky-400 hover:text-sky-300 font-semibold transition"
            >
              Resend
            </button>
          </p>
        </div>
      )}
    </AuthLayout>
  );
}
