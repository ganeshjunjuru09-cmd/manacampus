'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '@/lib/admin-auth-context';
import { toast } from 'sonner';
import { Loader2, ShieldCheck, Lock, User, KeyRound, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAdminAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(username.trim(), password, totpCode.trim());
    setLoading(false);
    if (result.success) {
      toast.success('Welcome back, ' + username.trim());
      router.push('/admin');
    } else {
      const message = result.error ?? 'Login failed';
      setError(message);
      toast.error(message);
    }
  };

  return (
    <main className="grid min-h-[100dvh] w-full bg-slate-950 text-white lg:grid-cols-[minmax(0,1fr)_minmax(420px,560px)]">
      <section className="relative hidden min-h-[100dvh] overflow-hidden bg-[#083c3b] px-10 py-12 lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl" />
        <div className="absolute -bottom-40 left-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
            <ShieldCheck className="h-6 w-6 text-teal-200" />
          </div>
          <span className="text-sm font-bold tracking-[0.24em] text-white/80">MANACAMPUS</span>
        </div>
        <div className="relative max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-teal-200">Operations centre</p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight xl:text-7xl">
            Keep every helpful connection moving.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-white/65">
            Manage trusted information, community resources, and the people who keep ManaCampus useful every day.
          </p>
        </div>
        <p className="relative text-xs text-white/45">Private workspace for authorized administrators.</p>
      </section>

      <section className="flex min-h-[100dvh] items-center bg-slate-950 px-6 py-10 sm:px-12 lg:px-16 xl:px-24">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/20">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="text-xs font-bold tracking-[0.24em] text-teal-300">MANACAMPUS</p>
          </div>

          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-teal-300">Secure sign in</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Welcome back.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">Use your administrator credentials to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">Username</span>
              <span className="relative block">
                <User className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  required
                  autoComplete="username"
                  placeholder="Your username"
                  className="w-full border-0 border-b border-slate-700 bg-transparent py-3 pl-7 pr-2 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-teal-300"
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">Password</span>
              <span className="relative block">
                <Lock className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Your password"
                  className="w-full border-0 border-b border-slate-700 bg-transparent py-3 pl-7 pr-2 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-teal-300"
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-300">Authenticator code <span className="font-normal text-slate-500">(if enabled)</span></span>
              <span className="relative block">
                <KeyRound className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={totpCode}
                  onChange={(event) => setTotpCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="000000"
                  className="w-full border-0 border-b border-slate-700 bg-transparent py-3 pl-7 pr-2 text-sm tracking-[0.3em] text-white outline-none transition placeholder:text-slate-600 focus:border-teal-300"
                />
              </span>
            </label>

            {error && <p className="text-sm leading-5 text-red-300">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-between border-b border-teal-300 py-4 text-sm font-semibold text-white transition hover:border-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>{loading ? 'Verifying access' : 'Continue securely'}</span>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
