'use client';

import { useState, useEffect, useCallback } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import Link from 'next/link';
import {
  Code2,
  Users,
  FileText,
  Home,
  Activity,
  TrendingUp,
  Database,
  Server,
  ArrowRight,
  Loader2,
} from 'lucide-react';

interface Stats {
  totalUsers: number;
  totalPosts: number;
  totalApiRoutes: number;
  activeApiRoutes: number;
  totalEvents: number;
  totalScholarships: number;
  totalJobs: number;
  totalOrganizations: number;
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentApis, setRecentApis] = useState<any[]>([]);
  const supabase = getSupabaseBrowserClient();

  const fetchStats = useCallback(async () => {
    setLoading(true);
    const [
      usersRes,
      postsRes,
      apiRoutesRes,
      activeRoutesRes,
      eventsRes,
      scholarshipsRes,
      jobsRes,
      orgsRes,
    ] = await Promise.all([
      supabase.from('user_profiles').select('id', { count: 'exact', head: true }),
      supabase.from('posts').select('id', { count: 'exact', head: true }),
      supabase.from('api_routes').select('id', { count: 'exact', head: true }),
      supabase.from('api_routes').select('id', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('community_events').select('id', { count: 'exact', head: true }),
      supabase.from('scholarships').select('id', { count: 'exact', head: true }),
      supabase.from('student_jobs').select('id', { count: 'exact', head: true }),
      supabase.from('organizations').select('id', { count: 'exact', head: true }),
    ]);

    setStats({
      totalUsers: usersRes.count ?? 0,
      totalPosts: postsRes.count ?? 0,
      totalApiRoutes: apiRoutesRes.count ?? 0,
      activeApiRoutes: activeRoutesRes.count ?? 0,
      totalEvents: eventsRes.count ?? 0,
      totalScholarships: scholarshipsRes.count ?? 0,
      totalJobs: jobsRes.count ?? 0,
      totalOrganizations: orgsRes.count ?? 0,
    });

    const { data: apis } = await supabase
      .from('api_routes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5);
    setRecentApis(apis ?? []);

    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900">Platform Overview</h1>
        <p className="mt-1 text-sm text-slate-500">
          Monitor and control every aspect of your application
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={Users} label="Users" value={stats?.totalUsers ?? 0} color="blue" href="/admin/users" />
        <StatCard icon={FileText} label="Posts" value={stats?.totalPosts ?? 0} color="emerald" href="/admin/content" />
        <StatCard icon={Code2} label="API Routes" value={stats?.totalApiRoutes ?? 0} color="violet" href="/admin/apis" />
        <StatCard icon={Activity} label="Active APIs" value={stats?.activeApiRoutes ?? 0} color="amber" href="/admin/apis" />
        <StatCard icon={TrendingUp} label="Events" value={stats?.totalEvents ?? 0} color="rose" href="/admin/content" />
        <StatCard icon={Home} label="Scholarships" value={stats?.totalScholarships ?? 0} color="cyan" href="/admin/content" />
        <StatCard icon={Database} label="Jobs" value={stats?.totalJobs ?? 0} color="blue" href="/admin/content" />
        <StatCard icon={Server} label="Organizations" value={stats?.totalOrganizations ?? 0} color="emerald" href="/admin/content" />
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Recent API Routes</h2>
            <Link href="/admin/apis" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {recentApis.length === 0 ? (
              <p className="text-sm text-slate-400">No API routes configured yet.</p>
            ) : (
              recentApis.map((api) => (
                <div key={api.id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${api.method === 'GET' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                      {api.method}
                    </span>
                    <span className="text-sm font-medium text-slate-700">/api/dynamic/{api.route_path}</span>
                  </div>
                  <span className={`text-[10px] font-semibold ${api.is_active ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {api.is_active ? 'Active' : 'Disabled'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-3 text-sm font-bold text-slate-900">Quick Actions</h2>
          <div className="space-y-2">
            <QuickAction href="/admin/apis" label="Create new API route" desc="Add a dynamic JSON endpoint" icon={Code2} />
            <QuickAction href="/admin/users" label="Manage users" desc="View and control user accounts" icon={Users} />
            <QuickAction href="/admin/content" label="Manage content" desc="Create and edit posts, events, scholarships" icon={FileText} />
            <QuickAction href="/admin/home" label="Edit home screen" desc="Control home page sections and features" icon={Home} />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  href,
}: {
  icon: typeof Users;
  label: string;
  value: number;
  color: string;
  href: string;
}) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    violet: 'bg-violet-50 text-violet-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
    cyan: 'bg-cyan-50 text-cyan-600',
  };
  return (
    <Link
      href={href}
      className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm"
    >
      <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-lg ${colorMap[color]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs font-medium text-slate-500">{label}</p>
    </Link>
  );
}

function QuickAction({
  href,
  label,
  desc,
  icon: Icon,
}: {
  href: string;
  label: string;
  desc: string;
  icon: typeof Users;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3 transition hover:border-blue-200 hover:bg-blue-50"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-600 transition group-hover:text-blue-600">
        <Icon className="h-4 w-4" />
      </span>
      <div className="flex-1">
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        <p className="text-xs text-slate-400">{desc}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:text-blue-500" />
    </Link>
  );
}
