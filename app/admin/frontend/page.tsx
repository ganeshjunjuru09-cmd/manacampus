'use client';

import { useState, useCallback, useEffect } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  Monitor,
  Loader2,
  RefreshCw,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ToggleLeft,
  ToggleRight,
  Palette,
  Layout,
  Smartphone,
  Bell,
  Search,
} from 'lucide-react';

interface FrontendConfig {
  id: string;
  config_key: string;
  section: string;
  label: string;
  value: string;
  is_enabled: boolean;
  description: string | null;
}

const DEFAULT_CONFIGS = [
  { config_key: 'show_search_bar', section: 'home', label: 'Search Bar', value: 'true', is_enabled: true, description: 'Show search bar on home screen' },
  { config_key: 'show_notification_ticker', section: 'home', label: 'Notification Ticker', value: 'true', is_enabled: true, description: 'Scrolling notification ticker on home' },
  { config_key: 'show_featured_carousel', section: 'home', label: 'Featured Carousel', value: 'true', is_enabled: true, description: 'Featured content carousel on home' },
  { config_key: 'show_role_switcher', section: 'home', label: 'Role Switcher', value: 'true', is_enabled: true, description: 'Student/Volunteer role switcher' },
  { config_key: 'show_lokacore_chatbot', section: 'home', label: 'AI Chatbot', value: 'true', is_enabled: true, description: 'Lokacore AI assistant widget' },
  { config_key: 'show_community_section', section: 'home', label: 'Community Section', value: 'true', is_enabled: true, description: 'Community events and drives section' },
  { config_key: 'show_nearby_services', section: 'home', label: 'Nearby Services', value: 'true', is_enabled: true, description: 'Nearby services section' },
  { config_key: 'show_organizations', section: 'home', label: 'Organizations', value: 'true', is_enabled: true, description: 'Organizations section on home' },
  { config_key: 'show_opportunities', section: 'home', label: 'Opportunities', value: 'true', is_enabled: true, description: 'Jobs and scholarships section' },
  { config_key: 'feeds_swipe_mode', section: 'feeds', label: 'Swipe Mode', value: 'fullscreen', is_enabled: true, description: 'fullscreen = one feed at a time, list = scrollable list' },
  { config_key: 'feeds_show_discovery', section: 'feeds', label: 'Discovery Header', value: 'true', is_enabled: true, description: 'Show discovery header in feeds' },
  { config_key: 'feeds_show_trending', section: 'feeds', label: 'Trending Tab', value: 'true', is_enabled: true, description: 'Show trending sort option' },
  { config_key: 'feeds_enable_comments', section: 'feeds', label: 'Comments', value: 'true', is_enabled: true, description: 'Allow comments on feed posts' },
  { config_key: 'feeds_enable_share', section: 'feeds', label: 'Share Button', value: 'true', is_enabled: true, description: 'Show share button on feed posts' },
  { config_key: 'feeds_enable_speak', section: 'feeds', label: 'Text-to-Speech', value: 'true', is_enabled: true, description: 'Read aloud feature on feed posts' },
  { config_key: 'nav_show_feeds', section: 'navigation', label: 'Feeds Tab', value: 'true', is_enabled: true, description: 'Show Feeds in bottom navigation' },
  { config_key: 'nav_show_more', section: 'navigation', label: 'More Tab', value: 'true', is_enabled: true, description: 'Show More in bottom navigation' },
  { config_key: 'nav_show_create', section: 'navigation', label: 'Create Button', value: 'true', is_enabled: true, description: 'Show create button in navigation' },
  { config_key: 'app_primary_color', section: 'theme', label: 'Primary Color', value: '#0d4e4a', is_enabled: true, description: 'Main brand color (hex)' },
  { config_key: 'app_show_footer', section: 'layout', label: 'Site Footer', value: 'true', is_enabled: true, description: 'Show footer with links' },
  { config_key: 'app_enable_offline', section: 'pwa', label: 'Offline Mode', value: 'true', is_enabled: true, description: 'Service worker offline support' },
  { config_key: 'app_enable_haptics', section: 'pwa', label: 'Haptic Feedback', value: 'true', is_enabled: true, description: 'Vibration feedback on mobile' },
];

const SECTION_ICONS: Record<string, typeof Monitor> = {
  home: Layout,
  feeds: Smartphone,
  navigation: Monitor,
  theme: Palette,
  layout: Layout,
  pwa: Bell,
};

export default function AdminFrontendPage() {
  const supabase = getSupabaseBrowserClient();
  const [configs, setConfigs] = useState<FrontendConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('all');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [seeded, setSeeded] = useState(false);

  const showToast = useCallback((type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const fetchConfigs = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('frontend_config')
      .select('*')
      .order('section', { ascending: true })
      .order('config_key', { ascending: true });

    if (error && error.code === '42P01') {
      setConfigs(DEFAULT_CONFIGS.map((c, i) => ({ id: `seed-${i}`, ...c })));
      setSeeded(false);
    } else if (error) {
      setConfigs(DEFAULT_CONFIGS.map((c, i) => ({ id: `seed-${i}`, ...c })));
      setSeeded(false);
    } else if (data && data.length > 0) {
      setConfigs(data as FrontendConfig[]);
      setSeeded(true);
    } else {
      setConfigs(DEFAULT_CONFIGS.map((c, i) => ({ id: `seed-${i}`, ...c })));
      setSeeded(false);
    }
    setLoading(false);
  }, [supabase, showToast]);

  useEffect(() => {
    fetchConfigs();
  }, [fetchConfigs]);

  const handleToggle = useCallback(async (config: FrontendConfig) => {
    if (seeded) {
      const { error } = await supabase
        .from('frontend_config')
        .update({ is_enabled: !config.is_enabled })
        .eq('id', config.id);
      if (error) { showToast('error', error.message); return; }
    }
    setConfigs((prev) => prev.map((c) => c.id === config.id ? { ...c, is_enabled: !c.is_enabled } : c));
    showToast('success', `${config.label} ${!config.is_enabled ? 'enabled' : 'disabled'}`);
  }, [supabase, seeded, showToast]);

  const handleUpdateValue = useCallback(async (config: FrontendConfig, newValue: string) => {
    if (seeded) {
      const { error } = await supabase
        .from('frontend_config')
        .update({ value: newValue })
        .eq('id', config.id);
      if (error) { showToast('error', error.message); return; }
    }
    setConfigs((prev) => prev.map((c) => c.id === config.id ? { ...c, value: newValue } : c));
    showToast('success', `${config.label} updated`);
  }, [supabase, seeded, showToast]);

  const sections = ['all', ...Array.from(new Set(configs.map((c) => c.section)))];
  const filtered = activeSection === 'all' ? configs : configs.filter((c) => c.section === activeSection);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Frontend Control</h1>
          <p className="mt-1 text-sm text-slate-500">Toggle features and customize the app appearance</p>
        </div>
        <button
          type="button"
          onClick={fetchConfigs}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {!seeded && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          Frontend config table not found — showing defaults. Changes will apply in-session only until the table is created.
        </div>
      )}

      {/* Section tabs */}
      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {sections.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setActiveSection(s)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              activeSection === s ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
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
      ) : (
        <div className="space-y-2">
          {filtered.map((config) => {
            const Icon = SECTION_ICONS[config.section] ?? Monitor;
            return (
              <div key={config.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                      <Icon className="h-5 w-5 text-slate-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">{config.label}</h3>
                        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-500">
                          {config.section}
                        </span>
                      </div>
                      {config.description && (
                        <p className="mt-0.5 text-xs text-slate-500">{config.description}</p>
                      )}
                      <p className="mt-1 font-mono text-[10px] text-slate-400">{config.config_key}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle(config)}
                    className={`flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                      config.is_enabled
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    {config.is_enabled ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                    {config.is_enabled ? 'On' : 'Off'}
                  </button>
                </div>
                <div className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-2">
                  <span className="text-[10px] font-semibold uppercase text-slate-400">Value:</span>
                  <input
                    type="text"
                    value={config.value}
                    onChange={(e) => {
                      setConfigs((prev) => prev.map((c) => c.id === config.id ? { ...c, value: e.target.value } : c));
                    }}
                    onBlur={(e) => handleUpdateValue(config, e.target.value)}
                    className="flex-1 rounded border border-slate-200 px-2 py-1 font-mono text-xs text-slate-700 outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
