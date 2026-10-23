'use client';

import { useState, useCallback, useEffect } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  FileText,
  Loader2,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  CheckCircle2,
  AlertCircle,
  Search,
} from 'lucide-react';

type ContentType = 'posts' | 'community_events' | 'scholarships' | 'student_jobs' | 'student_internships' | 'volunteer_opportunities' | 'organizations' | 'colleges' | 'government_schemes' | 'medical_camps' | 'donation_drives' | 'book_resources' | 'certificate_courses' | 'health_resources';

interface ContentConfig {
  type: ContentType;
  label: string;
  table: string;
  fields: { key: string; label: string; type: 'text' | 'textarea' | 'number' | 'date' }[];
  columns: string[];
}

const CONTENT_TYPES: ContentConfig[] = [
  {
    type: 'posts',
    label: 'Feed Posts',
    table: 'posts',
    columns: ['id', 'title', 'description', 'location', 'created_at'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'location', label: 'Location', type: 'text' },
    ],
  },
  {
    type: 'community_events',
    label: 'Community Events',
    table: 'community_events',
    columns: ['id', 'title', 'description', 'location', 'date'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
    ],
  },
  {
    type: 'scholarships',
    label: 'Scholarships',
    table: 'scholarships',
    columns: ['id', 'title', 'description', 'amount', 'deadline'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'amount', label: 'Amount', type: 'text' },
      { key: 'deadline', label: 'Deadline', type: 'date' },
    ],
  },
  {
    type: 'student_jobs',
    label: 'Jobs',
    table: 'student_jobs',
    columns: ['id', 'title', 'description', 'organization', 'last_date'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'organization', label: 'Organization', type: 'text' },
      { key: 'last_date', label: 'Last Date', type: 'date' },
    ],
  },
  {
    type: 'student_internships',
    label: 'Internships',
    table: 'student_internships',
    columns: ['id', 'title', 'description', 'organization', 'location'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'organization', label: 'Organization', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
    ],
  },
  {
    type: 'volunteer_opportunities',
    label: 'Volunteer Opportunities',
    table: 'volunteer_opportunities',
    columns: ['id', 'title', 'description', 'location'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'location', label: 'Location', type: 'text' },
    ],
  },
  {
    type: 'organizations',
    label: 'Organizations',
    table: 'organizations',
    columns: ['id', 'name', 'description', 'type', 'location'],
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'type', label: 'Type', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
    ],
  },
  {
    type: 'colleges',
    label: 'Colleges',
    table: 'colleges',
    columns: ['id', 'name', 'description', 'location', 'type'],
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'type', label: 'Type', type: 'text' },
    ],
  },
  {
    type: 'government_schemes',
    label: 'Govt Schemes',
    table: 'government_schemes',
    columns: ['id', 'title', 'description', 'eligibility', 'department'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'eligibility', label: 'Eligibility', type: 'text' },
      { key: 'department', label: 'Department', type: 'text' },
    ],
  },
  {
    type: 'medical_camps',
    label: 'Medical Camps',
    table: 'medical_camps',
    columns: ['id', 'title', 'description', 'location', 'date'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
    ],
  },
  {
    type: 'donation_drives',
    label: 'Donation Drives',
    table: 'donation_drives',
    columns: ['id', 'title', 'description', 'location', 'goal'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'goal', label: 'Goal', type: 'text' },
    ],
  },
  {
    type: 'book_resources',
    label: 'Books',
    table: 'book_resources',
    columns: ['id', 'title', 'author', 'subject', 'condition'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'author', label: 'Author', type: 'text' },
      { key: 'subject', label: 'Subject', type: 'text' },
      { key: 'condition', label: 'Condition', type: 'text' },
    ],
  },
  {
    type: 'certificate_courses',
    label: 'Certificate Courses',
    table: 'certificate_courses',
    columns: ['id', 'title', 'provider', 'duration', 'description'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'provider', label: 'Provider', type: 'text' },
      { key: 'duration', label: 'Duration', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  {
    type: 'health_resources',
    label: 'Health Resources',
    table: 'health_resources',
    columns: ['id', 'title', 'description', 'category', 'location'],
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
    ],
  },
];

export default function AdminContentPage() {
  const supabase = getSupabaseBrowserClient();
  const [activeType, setActiveType] = useState<ContentType>('posts');
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Record<string, any> | null>(null);
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const config = CONTENT_TYPES.find((c) => c.type === activeType)!;

  const showToast = useCallback((type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const fetchRows = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(config.table)
      .select(config.columns.join(', '))
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) {
      showToast('error', error.message);
      setRows([]);
    } else {
      setRows(data ?? []);
    }
    setLoading(false);
  }, [supabase, config, showToast]);

  useEffect(() => {
    fetchRows();
  }, [fetchRows]);

  const handleDelete = useCallback(async (row: Record<string, any>) => {
    if (!confirm(`Delete this ${config.label.toLowerCase().replace(/s$/, '')}?`)) return;
    const { error } = await supabase.from(config.table).delete().eq('id', row.id);
    if (error) {
      showToast('error', error.message);
    } else {
      showToast('success', 'Deleted');
      fetchRows();
    }
  }, [supabase, config, fetchRows, showToast]);

  const handleSave = useCallback(async (formData: Record<string, any>) => {
    if (editing) {
      const { id, ...updates } = formData;
      const { error } = await supabase.from(config.table).update(updates).eq('id', editing.id);
      if (error) { showToast('error', error.message); return; }
      showToast('success', 'Updated');
    } else {
      const { error } = await supabase.from(config.table).insert(formData);
      if (error) { showToast('error', error.message); return; }
      showToast('success', 'Created');
    }
    setEditing(null);
    setCreating(false);
    fetchRows();
  }, [editing, supabase, config, fetchRows, showToast]);

  const filtered = rows.filter((row) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return Object.values(row).some((v) => String(v ?? '').toLowerCase().includes(q));
  });

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Content Management</h1>
          <p className="mt-1 text-sm text-slate-500">Create and manage all platform content</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchRows}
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
            Add
          </button>
        </div>
      </div>

      {/* Content type tabs */}
      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {CONTENT_TYPES.map((ct) => (
          <button
            key={ct.type}
            type="button"
            onClick={() => setActiveType(ct.type)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeType === ct.type
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {ct.label}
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
          placeholder={`Search ${config.label.toLowerCase()}...`}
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
          <FileText className="mx-auto mb-3 h-10 w-10 text-slate-300" />
          <p className="text-sm text-slate-400">No {config.label.toLowerCase()} found. Click &quot;Add&quot; to create one.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                {config.columns.filter((c) => c !== 'id').slice(0, 4).map((col) => (
                  <th key={col} className="px-4 py-3 text-left text-xs font-bold text-slate-500 capitalize">{col.replace(/_/g, ' ')}</th>
                ))}
                <th className="px-4 py-3 text-right text-xs font-bold text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id} className="border-b border-slate-50 transition hover:bg-slate-50/50">
                  {config.columns.filter((c) => c !== 'id').slice(0, 4).map((col) => (
                    <td key={col} className="max-w-xs truncate px-4 py-3 text-sm text-slate-600">
                      {String(row[col] ?? '-')}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setEditing(row)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(row)}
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

      {(editing || creating) && (
        <ContentEditor
          config={config}
          row={editing}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function ContentEditor({
  config,
  row,
  onClose,
  onSave,
}: {
  config: ContentConfig;
  row: Record<string, any> | null;
  onClose: () => void;
  onSave: (data: Record<string, any>) => void;
}) {
  const [form, setForm] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    config.fields.forEach((f) => {
      initial[f.key] = row?.[f.key] ?? '';
    });
    if (row) initial.id = row.id;
    return initial;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {row ? `Edit ${config.label.replace(/s$/, '')}` : `New ${config.label.replace(/s$/, '')}`}
          </h2>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-3">
          {config.fields.map((field) => (
            <label key={field.key} className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">{field.label}</span>
              {field.type === 'textarea' ? (
                <textarea
                  value={form[field.key] ?? ''}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  rows={3}
                  className="ls-admin-input"
                />
              ) : (
                <input
                  type={field.type === 'date' ? 'date' : field.type === 'number' ? 'number' : 'text'}
                  value={form[field.key] ?? ''}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="ls-admin-input"
                />
              )}
            </label>
          ))}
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
            {row ? 'Save Changes' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
}
