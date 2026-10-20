'use client';

import { useState, useCallback, useEffect } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth-context';
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Loader2,
  Save,
  X,
  GripVertical,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  GraduationCap,
  Award,
  Briefcase,
  FileText,
  Landmark,
  FileCheck,
  Droplet,
  UtensilsCrossed,
  Stethoscope,
  HandHeart,
  Gift,
  PawPrint,
  CalendarDays,
  UserCheck,
  Bookmark,
  ArrowRight,
  MapPin,
  Clock,
  Sparkles,
  HeartPulse,
  BookOpen,
  Building2,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  GraduationCap, Award, Briefcase, FileText, Landmark, FileCheck,
  Droplet, UtensilsCrossed, Stethoscope, HandHeart, Gift, PawPrint,
  CalendarDays, UserCheck, Bookmark, Sparkles, Clock, HeartPulse,
  BookOpen, Building2, ArrowRight, MapPin,
};

const colorOptions = ['blue', 'green', 'amber', 'rose', 'cyan', 'violet'];
const sectionOptions = ['hero', 'categories', 'quick-actions', 'section', 'cta', 'carousel', 'notification'];

interface Feature {
  id: string;
  feature_key: string;
  section: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  href: string;
  action_label: string;
  image_url: string | null;
  sort_order: number;
  visible: boolean;
  metadata: Record<string, unknown> | null;
}

export default function AdminHomePage() {
  const router = useRouter();
  const { state } = useAuth();
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Feature | null>(null);
  const [creating, setCreating] = useState(false);
  const [filterSection, setFilterSection] = useState<string>('all');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const supabase = getSupabaseBrowserClient();

  const showToast = useCallback((type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const fetchFeatures = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('home_features')
      .select('*')
      .order('section', { ascending: true })
      .order('sort_order', { ascending: true });
    if (error) {
      showToast('error', error.message);
    } else {
      setFeatures((data as Feature[]) ?? []);
    }
    setLoading(false);
  }, [supabase, showToast]);

  useEffect(() => {
    fetchFeatures();
  }, [fetchFeatures]);

  const handleToggleVisible = useCallback(async (feat: Feature) => {
    const { error } = await supabase
      .from('home_features')
      .update({ visible: !feat.visible })
      .eq('id', feat.id);
    if (error) {
      showToast('error', error.message);
    } else {
      showToast('success', `${feat.title} is now ${!feat.visible ? 'visible' : 'hidden'}`);
      fetchFeatures();
    }
  }, [supabase, fetchFeatures, showToast]);

  const handleDelete = useCallback(async (feat: Feature) => {
    if (!confirm(`Delete "${feat.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('home_features').delete().eq('id', feat.id);
    if (error) {
      showToast('error', error.message);
    } else {
      showToast('success', 'Feature deleted');
      fetchFeatures();
    }
  }, [supabase, fetchFeatures, showToast]);

  const handleReorder = useCallback(async (feat: Feature, direction: 'up' | 'down') => {
    const sectionFeatures = features.filter((f) => f.section === feat.section).sort((a, b) => a.sort_order - b.sort_order);
    const idx = sectionFeatures.findIndex((f) => f.id === feat.id);
    if (direction === 'up' && idx <= 0) return;
    if (direction === 'down' && idx >= sectionFeatures.length - 1) return;
    const swap = sectionFeatures[direction === 'up' ? idx - 1 : idx + 1];
    const updates = [
      { id: feat.id, sort_order: swap.sort_order },
      { id: swap.id, sort_order: feat.sort_order },
    ];
    for (const u of updates) {
      await supabase.from('home_features').update({ sort_order: u.sort_order }).eq('id', u.id);
    }
    fetchFeatures();
  }, [features, supabase, fetchFeatures]);

  const filteredFeatures = filterSection === 'all'
    ? features
    : features.filter((f) => f.section === filterSection);

  if (state.status === 'logged-out') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-6">
        <div className="text-center">
          <AlertCircle className="mx-auto mb-3 h-10 w-10 text-amber-500" />
          <h1 className="text-lg font-bold text-foreground">Sign in required</h1>
          <p className="mt-1 text-sm text-muted-foreground">You need to sign in to manage home features.</p>
          <Link href="/home" className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => router.push('/home')}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition hover:bg-muted"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-base font-bold text-foreground">Home Features Manager</h1>
            <p className="text-xs text-muted-foreground">Control every section, card, and CTA on the home screen</p>
          </div>
          <button
            type="button"
            onClick={fetchFeatures}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted"
            aria-label="Refresh"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground transition active:scale-95"
          >
            <Plus className="h-4 w-4" />
            Add Feature
          </button>
        </div>
        {/* Section filter */}
        <div className="mx-auto flex max-w-4xl gap-1.5 overflow-x-auto px-4 pb-3">
          <FilterChip label="All" active={filterSection === 'all'} onClick={() => setFilterSection('all')} />
          {sectionOptions.map((s) => (
            <FilterChip key={s} label={s} active={filterSection === s} onClick={() => setFilterSection(s)} />
          ))}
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

      {/* List */}
      <div className="mx-auto max-w-4xl px-4 py-4">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : filteredFeatures.length === 0 ? (
          <div className="py-20 text-center text-sm text-muted-foreground">
            No features found. Click &ldquo;Add Feature&rdquo; to create one.
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFeatures.map((feat) => {
              const Icon = iconMap[feat.icon] ?? Sparkles;
              return (
                <div
                  key={feat.id}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition hover:border-primary/30"
                >
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => handleReorder(feat, 'up')}
                      className="text-muted-foreground/50 transition hover:text-foreground"
                      aria-label="Move up"
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5"><path d="M6 15l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReorder(feat, 'down')}
                      className="text-muted-foreground/50 transition hover:text-foreground"
                      aria-label="Move down"
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `var(--${feat.color === 'blue' ? 'primary' : 'muted'})` }}>
                    <Icon className="h-5 w-5 text-primary" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-foreground">{feat.title || '(untitled)'}</h3>
                      <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">{feat.section}</span>
                      {!feat.visible && (
                        <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">Hidden</span>
                      )}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">{feat.subtitle || feat.href || 'No subtitle'}</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground/70">Order: {feat.sort_order} · Key: {feat.feature_key}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleVisible(feat)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted"
                      aria-label={feat.visible ? 'Hide' : 'Show'}
                      title={feat.visible ? 'Hide' : 'Show'}
                    >
                      {feat.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(feat)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted"
                      aria-label="Edit"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(feat)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-destructive transition hover:bg-destructive/10"
                      aria-label="Delete"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit/Create drawer */}
      {(editing || creating) && (
        <FeatureEditor
          feature={editing}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSave={async (data) => {
            if (editing) {
              const { error } = await supabase.from('home_features').update(data).eq('id', editing.id);
              if (error) { showToast('error', error.message); return; }
              showToast('success', 'Feature updated');
            } else {
              const { error } = await supabase.from('home_features').insert(data);
              if (error) { showToast('error', error.message); return; }
              showToast('success', 'Feature created');
            }
            setEditing(null);
            setCreating(false);
            fetchFeatures();
          }}
        />
      )}
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
        active
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted text-muted-foreground hover:bg-muted/70'
      }`}
    >
      {label}
    </button>
  );
}

interface FeatureEditorProps {
  feature: Feature | null;
  onClose: () => void;
  onSave: (data: Partial<Feature>) => void;
}

function FeatureEditor({ feature, onClose, onSave }: FeatureEditorProps) {
  const [form, setForm] = useState({
    feature_key: feature?.feature_key ?? '',
    section: feature?.section ?? 'section',
    title: feature?.title ?? '',
    subtitle: feature?.subtitle ?? '',
    icon: feature?.icon ?? 'Sparkles',
    color: feature?.color ?? 'blue',
    href: feature?.href ?? '',
    action_label: feature?.action_label ?? '',
    image_url: feature?.image_url ?? '',
    sort_order: feature?.sort_order ?? 0,
    visible: feature?.visible ?? true,
    metadata: feature?.metadata ? JSON.stringify(feature.metadata, null, 2) : '{}',
  });
  const [saving, setSaving] = useState(false);
  const [metaError, setMetaError] = useState('');

  const handleSave = () => {
    let parsedMetadata: Record<string, unknown> = {};
    try {
      parsedMetadata = form.metadata.trim() ? JSON.parse(form.metadata) : {};
      setMetaError('');
    } catch {
      setMetaError('Invalid JSON in metadata');
      return;
    }
    setSaving(true);
    onSave({
      feature_key: form.feature_key,
      section: form.section,
      title: form.title,
      subtitle: form.subtitle,
      icon: form.icon,
      color: form.color,
      href: form.href,
      action_label: form.action_label,
      image_url: form.image_url || null,
      sort_order: Number(form.sort_order),
      visible: form.visible,
      metadata: parsedMetadata,
    });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-background p-5 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">
            {feature ? 'Edit Feature' : 'New Feature'}
          </h2>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          <Field label="Feature Key (unique)">
            <input
              type="text"
              value={form.feature_key}
              onChange={(e) => setForm({ ...form, feature_key: e.target.value })}
              placeholder="e.g. hero-banner"
              className="ls-admin-input"
              disabled={!!feature}
            />
          </Field>

          <Field label="Section">
            <select
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
              className="ls-admin-input"
            >
              {sectionOptions.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>

          <Field label="Title">
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="ls-admin-input" />
          </Field>

          <Field label="Subtitle">
            <input type="text" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="ls-admin-input" />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Icon (lucide name)">
              <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="ls-admin-input">
                {Object.keys(iconMap).map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </Field>
            <Field label="Color">
              <select value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="ls-admin-input">
                {colorOptions.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Link (href)">
              <input type="text" value={form.href} onChange={(e) => setForm({ ...form, href: e.target.value })} placeholder="/student/scholarships" className="ls-admin-input" />
            </Field>
            <Field label="Action Label">
              <input type="text" value={form.action_label} onChange={(e) => setForm({ ...form, action_label: e.target.value })} placeholder="Apply Now" className="ls-admin-input" />
            </Field>
          </div>

          <Field label="Image URL (optional)">
            <input type="text" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." className="ls-admin-input" />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Sort Order">
              <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} className="ls-admin-input" />
            </Field>
            <Field label="Visible">
              <button
                type="button"
                onClick={() => setForm({ ...form, visible: !form.visible })}
                className={`ls-admin-input flex items-center justify-center gap-2 ${form.visible ? 'text-emerald-600' : 'text-muted-foreground'}`}
              >
                {form.visible ? <><Eye className="h-4 w-4" /> Visible</> : <><EyeOff className="h-4 w-4" /> Hidden</>}
              </button>
            </Field>
          </div>

          <Field label="Metadata (JSON)">
            <textarea
              value={form.metadata}
              onChange={(e) => setForm({ ...form, metadata: e.target.value })}
              rows={3}
              placeholder='{"badge": "Trending"}'
              className="ls-admin-input font-mono text-xs"
            />
            {metaError && <p className="mt-1 text-xs text-destructive">{metaError}</p>}
          </Field>
        </div>

        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-border py-3 text-sm font-semibold text-foreground transition hover:bg-muted">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !form.feature_key || !form.title}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition enabled:active:scale-95 disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {feature ? 'Save Changes' : 'Create Feature'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-foreground">{label}</span>
      {children}
    </label>
  );
}
