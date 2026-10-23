'use client';

import { useState, useCallback, useEffect } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  Plus,
  Pencil,
  Trash2,
  Code2,
  Loader2,
  Save,
  X,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Power,
  Copy,
  ExternalLink,
} from 'lucide-react';

interface ApiRoute {
  id: string;
  route_path: string;
  method: string;
  source_table: string;
  query_type: string;
  columns: string[];
  order_column: string | null;
  order_ascending: boolean;
  limit_count: number | null;
  is_active: boolean;
  requires_auth: boolean;
  description: string | null;
  created_at: string;
}

const DB_TABLES = [
  'posts', 'user_profiles', 'profiles', 'community_events', 'community_drives',
  'scholarships', 'student_jobs', 'student_internships', 'volunteer_opportunities',
  'organizations', 'colleges', 'universities', 'institutes', 'certificate_courses',
  'cet_exams', 'exam_results', 'government_schemes', 'health_resources',
  'medical_camps', 'blood_donor_profiles', 'animal_rescue_cases', 'animal_welfare_orgs',
  'donation_drives', 'book_resources', 'legal_resources', 'emergency_resources',
  'discussion_posts', 'discussion_replies', 'comments', 'support_tickets',
  'smart_updates', 'home_features', 'admissions', 'event_registrations',
  'saved_posts', 'post_likes', 'post_reports', 'student_reviews',
  'api_routes', 'admin_users', 'notifications',
];

export default function AdminApisPage() {
  const supabase = getSupabaseBrowserClient();
  const [routes, setRoutes] = useState<ApiRoute[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ApiRoute | null>(null);
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const fetchRoutes = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('api_routes')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      showToast('error', error.message);
    } else {
      setRoutes((data as ApiRoute[]) ?? []);
    }
    setLoading(false);
  }, [supabase, showToast]);

  useEffect(() => {
    fetchRoutes();
  }, [fetchRoutes]);

  const handleToggle = useCallback(async (route: ApiRoute) => {
    const { error } = await supabase
      .from('api_routes')
      .update({ is_active: !route.is_active })
      .eq('id', route.id);
    if (error) {
      showToast('error', error.message);
    } else {
      showToast('success', `${route.route_path} is now ${!route.is_active ? 'active' : 'disabled'}`);
      fetchRoutes();
    }
  }, [supabase, fetchRoutes, showToast]);

  const handleDelete = useCallback(async (route: ApiRoute) => {
    if (!confirm(`Delete API route "${route.route_path}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('api_routes').delete().eq('id', route.id);
    if (error) {
      showToast('error', error.message);
    } else {
      showToast('success', 'API route deleted');
      fetchRoutes();
    }
  }, [supabase, fetchRoutes, showToast]);

  const handleSave = useCallback(
    async (data: Partial<ApiRoute>) => {
      if (editing) {
        const { error } = await supabase.from('api_routes').update({
          ...data,
          updated_at: new Date().toISOString(),
        }).eq('id', editing.id);
        if (error) { showToast('error', error.message); return; }
        showToast('success', 'API route updated');
      } else {
        const { error } = await supabase.from('api_routes').insert(data);
        if (error) { showToast('error', error.message); return; }
        showToast('success', 'API route created');
      }
      setEditing(null);
      setCreating(false);
      fetchRoutes();
    },
    [editing, supabase, fetchRoutes, showToast]
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">API Routes</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create and manage dynamic JSON API endpoints
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchRoutes}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            New API
          </button>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-lg" style={{ backgroundColor: toast.type === 'success' ? '#059669' : '#dc2626' }}>
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            {toast.msg}
          </div>
        </div>
      )}

      {/* API route list */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
        </div>
      ) : routes.length === 0 ? (
        <div className="py-20 text-center">
          <Code2 className="mx-auto mb-3 h-10 w-10 text-slate-300" />
          <p className="text-sm text-slate-400">No API routes yet. Click &quot;New API&quot; to create one.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {routes.map((route) => (
            <div
              key={route.id}
              className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold ${route.method === 'GET' ? 'bg-emerald-100 text-emerald-700' : route.method === 'POST' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                      {route.method}
                    </span>
                    <code className="truncate text-sm font-semibold text-slate-800">
                      /api/dynamic/{route.route_path}
                    </code>
                    {!route.is_active && (
                      <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                        Disabled
                      </span>
                    )}
                    {route.requires_auth && (
                      <span className="shrink-0 rounded bg-violet-100 px-1.5 py-0.5 text-[10px] font-semibold text-violet-600">
                        Auth
                      </span>
                    )}
                  </div>
                  {route.description && (
                    <p className="mt-1 text-xs text-slate-500">{route.description}</p>
                  )}
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-400">
                    <span>Table: <strong className="text-slate-600">{route.source_table}</strong></span>
                    <span>Type: <strong className="text-slate-600">{route.query_type}</strong></span>
                    {route.limit_count && <span>Limit: <strong className="text-slate-600">{route.limit_count}</strong></span>}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/api/dynamic/${route.route_path}`)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-slate-600"
                    title="Copy URL"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <a
                    href={`/api/dynamic/${route.route_path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-slate-600"
                    title="Test in browser"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleToggle(route)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${route.is_active ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:bg-slate-50'}`}
                    title={route.is_active ? 'Disable' : 'Enable'}
                  >
                    <Power className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(route)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-slate-600"
                    title="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(route)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-50 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor / Creator */}
      {(editing || creating) && (
        <ApiRouteEditor
          route={editing}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function ApiRouteEditor({
  route,
  onClose,
  onSave,
}: {
  route: ApiRoute | null;
  onClose: () => void;
  onSave: (data: Partial<ApiRoute>) => void;
}) {
  const [form, setForm] = useState({
    route_path: route?.route_path ?? '',
    method: route?.method ?? 'GET',
    source_table: route?.source_table ?? 'posts',
    query_type: route?.query_type ?? 'select_all',
    columns: (route?.columns ?? []).join(', '),
    order_column: route?.order_column ?? '',
    order_ascending: route?.order_ascending ?? true,
    limit_count: route?.limit_count ?? 50,
    is_active: route?.is_active ?? true,
    requires_auth: route?.requires_auth ?? false,
    description: route?.description ?? '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    onSave({
      route_path: form.route_path.replace(/[^a-zA-Z0-9_-]/g, ''),
      method: form.method,
      source_table: form.source_table,
      query_type: form.query_type,
      columns: form.columns.split(',').map((c) => c.trim()).filter(Boolean),
      order_column: form.order_column || null,
      order_ascending: form.order_ascending,
      limit_count: form.limit_count ? Number(form.limit_count) : null,
      is_active: form.is_active,
      requires_auth: form.requires_auth,
      description: form.description || null,
    });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {route ? 'Edit API Route' : 'New API Route'}
          </h2>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          <Field label="Route Path (unique, URL-safe)">
            <div className="flex items-center gap-1">
              <span className="flex items-center rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-400">
                /api/dynamic/
              </span>
              <input
                type="text"
                value={form.route_path}
                onChange={(e) => setForm({ ...form, route_path: e.target.value })}
                placeholder="events"
                className="ls-admin-input rounded-l-none"
                disabled={!!route}
              />
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="HTTP Method">
              <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} className="ls-admin-input">
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </Field>
            <Field label="Query Type">
              <select value={form.query_type} onChange={(e) => setForm({ ...form, query_type: e.target.value })} className="ls-admin-input">
                <option value="select_all">Select All</option>
                <option value="select_by_id">Select by ID</option>
                <option value="select_filtered">Select with Filters</option>
                <option value="select_count">Count Rows</option>
                <option value="select_distinct">Select Distinct</option>
                <option value="insert">Insert</option>
                <option value="update">Update</option>
                <option value="delete">Delete</option>
                <option value="upsert">Upsert</option>
              </select>
            </Field>
          </div>

          <Field label="Source Table">
            <select value={form.source_table} onChange={(e) => setForm({ ...form, source_table: e.target.value })} className="ls-admin-input">
              {DB_TABLES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>

          <Field label="Columns (comma-separated, or * for all)">
            <input
              type="text"
              value={form.columns}
              onChange={(e) => setForm({ ...form, columns: e.target.value })}
              placeholder="id, title, description, created_at"
              className="ls-admin-input font-mono text-xs"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Order Column (optional)">
              <input
                type="text"
                value={form.order_column}
                onChange={(e) => setForm({ ...form, order_column: e.target.value })}
                placeholder="created_at"
                className="ls-admin-input"
              />
            </Field>
            <Field label="Row Limit">
              <input
                type="number"
                value={form.limit_count}
                onChange={(e) => setForm({ ...form, limit_count: Number(e.target.value) })}
                className="ls-admin-input"
              />
            </Field>
          </div>

          <Field label="Description (optional)">
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Fetch all community events"
              className="ls-admin-input"
            />
          </Field>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300"
              />
              Active
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.requires_auth}
                onChange={(e) => setForm({ ...form, requires_auth: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300"
              />
              Requires Auth
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.order_ascending}
                onChange={(e) => setForm({ ...form, order_ascending: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300"
              />
              Ascending
            </label>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !form.route_path || !form.source_table}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white transition enabled:active:scale-95 disabled:opacity-50 hover:bg-blue-700"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {route ? 'Save Changes' : 'Create API'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}
