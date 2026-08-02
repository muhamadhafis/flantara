'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, Eye, EyeOff, Sparkles, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { authApi } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'PETANI' | 'PEMBELI'>('PEMBELI');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await authApi.login({ email, password });
      
      if (res.success && res.data) {
        if (res.data.user.role === 'PETANI') {
          router.push('/farmer/dashboard');
        } else {
          router.push('/buyer/dashboard');
        }
      } else {
        setError(res.message || res.errors?.[0]?.message || 'Login failed. Please check your credentials.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    setGoogleLoading(true);
    setTimeout(() => {
      setGoogleLoading(false);
      if (role === 'PETANI') {
        router.push('/farmer/dashboard');
      } else {
        router.push('/buyer/dashboard');
      }
    }, 1000);
  };

  const prefillDemo = (demoType: 'buyer' | 'farmer') => {
    if (demoType === 'buyer') {
      setRole('PEMBELI');
      setEmail('dian@email.com');
      setPassword('password123');
    } else {
      setRole('PETANI');
      setEmail('sari@farm.id');
      setPassword('password123');
    }
  };

  return (
    <div className="editorial-container py-6 md:py-20 flex justify-center items-start md:items-center min-h-[80vh]">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-white border border-coffee-dark/15 rounded-3xl p-6 md:p-10 shadow-2xl"
      >
        <div className="text-center mb-8">
          <Logo size="lg" className="justify-center mb-4" />
          <h1 className="font-serif text-3xl font-bold text-coffee-dark mb-2">
            Welcome Back to Flantara
          </h1>
          <p className="text-sm text-coffee-text/80 font-normal">
            Sign in to access your single-origin direct sourcing account
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-coffee-dark uppercase tracking-wider mb-2 text-center">
            Sign in as
          </label>
          <div className="grid grid-cols-2 gap-3 p-1.5 bg-cream-surface rounded-2xl border border-border-subtle">
            <button
              type="button"
              onClick={() => setRole('PEMBELI')}
              className={`py-3 px-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                role === 'PEMBELI'
                  ? 'bg-cta-primary text-white shadow-md'
                  : 'text-coffee-dark/70 hover:text-coffee-dark'
              }`}
            >
              <Sparkles size={14} className={role === 'PEMBELI' ? 'text-gold' : ''} />
              Buyer / Culinary
            </button>
            <button
              type="button"
              onClick={() => setRole('PETANI')}
              className={`py-3 px-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                role === 'PETANI'
                  ? 'bg-cta-primary text-white shadow-md'
                  : 'text-coffee-dark/70 hover:text-coffee-dark'
              }`}
            >
              <ShieldCheck size={14} className={role === 'PETANI' ? 'text-gold' : ''} />
              Petani / Farmer
            </button>
          </div>
        </div>

        {/* Google One-Click Auth Button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading || loading}
          className="w-full py-3.5 px-4 rounded-2xl border-2 border-coffee-dark/15 bg-white hover:bg-cream-surface text-coffee-dark font-semibold text-sm transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow-md disabled:opacity-60 mb-6"
        >
          {googleLoading ? (
            <span>Connecting Google...</span>
          ) : (
            <>
              {/* Official Google SVG Logo */}
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Continue with Google</span>
            </>
          )}
        </button>

        {/* Divider */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="border-t border-border-medium w-full" />
          <span className="bg-white px-3 text-[11px] font-bold text-coffee-text/50 uppercase tracking-widest absolute">
            or email
          </span>
        </div>

        {/* Email Login Form */}
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold border border-red-100">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-coffee-dark mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-terracotta" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'PETANI' ? 'farmer@farm.id' : 'chef@restaurant.com'}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-coffee-dark/20 bg-cream-surface text-sm font-medium text-coffee-dark focus:outline-none focus:border-terracotta focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-coffee-dark mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-terracotta" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-11 py-3 rounded-2xl border border-coffee-dark/20 bg-cream-surface text-sm font-medium text-coffee-dark focus:outline-none focus:border-terracotta focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-coffee-text/40 hover:text-coffee-dark"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-coffee-text/70 py-1">
            <label className="flex items-center gap-2 cursor-pointer font-medium">
              <input type="checkbox" className="rounded accent-terracotta" />
              Remember me
            </label>
            <a href="#" className="font-semibold text-terracotta hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full py-3.5 rounded-2xl bg-cta-primary text-white font-bold text-sm hover:bg-cta-primary-hover transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-50 mt-2"
          >
            {loading ? (
              <span>Signing in...</span>
            ) : (
              <>
                <span>Sign In as {role === 'PETANI' ? 'Farmer' : 'Buyer'}</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <p className="text-xs text-center text-coffee-text/70 mt-6 font-medium">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="font-bold text-terracotta hover:underline">
            Register here
          </Link>
        </p>

        {/* Demo Quick Prefill */}
        <div className="mt-8 p-4 rounded-2xl bg-amber-50/60 border border-gold/30 text-xs text-coffee-dark space-y-2">
          <p className="font-bold text-coffee-dark flex items-center gap-1.5">
            <Sparkles size={14} className="text-gold" />
            Quick Demo Autofill:
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => prefillDemo('buyer')}
              className="py-1.5 px-2.5 rounded-xl bg-white border border-coffee-dark/15 text-[11px] font-bold text-coffee-dark hover:border-terracotta text-left truncate shadow-sm"
            >
              👨‍🍳 Chef Dian (Buyer)
            </button>
            <button
              type="button"
              onClick={() => prefillDemo('farmer')}
              className="py-1.5 px-2.5 rounded-xl bg-white border border-coffee-dark/15 text-[11px] font-bold text-coffee-dark hover:border-terracotta text-left truncate shadow-sm"
            >
              👩‍🌾 Bu Sari (Farmer)
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
