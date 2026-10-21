'use client';

import { useState, useCallback, useEffect } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  Users,
  Loader2,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Save,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface UserRow {
  user_id: string;
  mobile: string | null;
  email: string | null;
  full_name: string | null;
  role: string;
  photo_url: string | null;
  city: string | null;
  state: string | null;
  preferred_language: string;
  education: string | null;
  college: string | null;
  course: string | null;
  bio: string | null;
  created_at: string;
}

const ROLE_OPTIONS = ['student', 'volunteer', 'both', 'moderator', 'editor', 'admin'];
const ROLE_COLORS: Record<string, string> = {
  student: 'bg-blue-100 text-blue-700',
  volunteer: 'bg-emerald-100 text-emerald-700',
  both: 'bg-cyan-100 text-cyan-700',
  moderator: 'bg-amber-100 text-amber-700',
  editor: 'bg-violet-100 text-violet-700',
  admin: 'bg-rose-100 text-rose-700',
};

export default function AdminUsersPage() {
  const supabase = getSupabaseBrowserClient();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [editing, setEditing] = useState<UserRow | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      showToast('error', error.message);
    } else {
      setUsers((data as UserRow[]) ?? []);
    }
    setLoading(false);
  }, [supabase, showToast]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleDelete = useCallback(async (user: UserRow) => {
    if (!confirm(`Delete user "${user.full_name || user.user_id}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('user_profiles').delete().eq('user_id', user.user_id);
    if (error) {
      showToast('error', error.message);
    } else {
      showToast('success', 'User deleted');
      fetchUsers();
    }
  }, [supabase, fetchUsers, showToast]);

  const handleSave = useCallback(async (data: Partial<UserRow>) => {
    if (!editing) return;
    const { error } = await supabase
      .from('user_profiles')
      .update({
        full_name: data.full_name,
        email: data.email,
        role: data.role,
        city: data.city,
        state: data.state,
        preferred_language: data.preferred_language,
      })
      .eq('user_id', editing.user_id);
    if (error) {
      showToast('error', error.message);
    } else {
      showToast('success', 'User updated');
      setEditing(null);
      fetchUsers();
    }
  }, [editing, supabase, fetchUsers, showToast]);

  const filtered = users.filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (u.full_name ?? '').toLowerCase().includes(q) ||
      (u.mobile ?? '').includes(q) ||
      (u.email ?? '').toLowerCase().includes(q) ||
      (u.user_id ?? '').toLowerCase().includes(q) ||
      (u.city ?? '').toLowerCase().includes(q) ||
      (u.college ?? '').toLowerCase().includes(q)
    );
  });

  const roleCounts = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] ?? 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Users</h1>
          <p className="mt-1 text-sm text-slate-500">Manage registered users and their roles</p>
        </div>
        <button
          type="button"
          onClick={fetchUsers}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Role filter */}
      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setRoleFilter('all')}
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            roleFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          All ({users.length})
        </button>
        {ROLE_OPTIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRoleFilter(r)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              roleFilter === r ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {r.charAt(0).toUpperCase() + r.slice(1)} ({roleCounts[r] ?? 0})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
        <Search className="h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, mobile, email, city, college..."
          className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-lg" style={{ backgroundColor: toast.type === 'success' ? '#059669' : '#dc2626' }}>
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            {toast.msg}
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center">
          <Users className="mx-auto mb-3 h-10 w-10 text-slate-300" />
          <p className="text-sm text-slate-400">No users found.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-500">Name</th>
                <th className="hidden px-4 py-3 text-left text-xs font-bold text-slate-500 sm:table-cell">Mobile</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-slate-500">Role</th>
                <th className="hidden px-4 py-3 text-left text-xs font-bold text-slate-500 sm:table-cell">City</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.user_id} className="border-b border-slate-50 transition hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                        {(user.full_name ?? '?')[0]?.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">{user.full_name || '(no name)'}</p>
                        <p className="truncate text-xs text-slate-400">{user.email || user.user_id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 text-sm text-slate-600 sm:table-cell">{user.mobile || '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${ROLE_COLORS[user.role] ?? 'bg-slate-100 text-slate-700'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-sm text-slate-600 sm:table-cell">{user.city || '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setEditing(user)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(user)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <UserEditor
          user={editing}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function UserEditor({
  user,
  onClose,
  onSave,
}: {
  user: UserRow;
  onClose: () => void;
  onSave: (data: Partial<UserRow>) => void;
}) {
  const [form, setForm] = useState({
    full_name: user.full_name ?? '',
    email: user.email ?? '',
    role: user.role,
    city: user.city ?? '',
    state: user.state ?? '',
    preferred_language: user.preferred_language ?? 'en',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Edit User</h2>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-3">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-slate-700">Full Name</span>
            <input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="ls-admin-input" />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-slate-700">Email</span>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="ls-admin-input" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">Role</span>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="ls-admin-input">
                {ROLE_OPTIONS.map((r) => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">Language</span>
              <select value={form.preferred_language} onChange={(e) => setForm({ ...form, preferred_language: e.target.value })} className="ls-admin-input">
                <option value="en">English</option>
                <option value="te">Telugu</option>
                <option value="hi">Hindi</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">City</span>
              <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="ls-admin-input" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">State</span>
              <input type="text" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="ls-admin-input" />
            </label>
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(form)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
