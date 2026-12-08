/* Runtime smoke test: run the exported Expo web bundle in jsdom and surface
   any uncaught exceptions / console errors, esp. around Link -> Slot -> <a>. */
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const path = require('path');

const dist = '/home/project/apps/mobile/dist';
const entryFile = fs
  .readdirSync(path.join(dist, '_expo/static/js/web'))
  .find((f) => f.endsWith('.js'));
const bundle = fs.readFileSync(
  path.join(dist, '_expo/static/js/web', entryFile),
  'utf8'
);

const virtualConsole = new VirtualConsole();
const errors = [];
virtualConsole.on('error', (...a) => errors.push(['console.error', a.map(String).join(' ').slice(0, 500)]));
virtualConsole.on('warn', (...a) => errors.push(['console.warn', a.map(String).join(' ').slice(0, 300)]));
virtualConsole.on('log', (...a) => errors.push(['console.log', a.map(String).join(' ').slice(0, 300)]));
virtualConsole.on('jsdomError', (e) => errors.push(['jsdomError', String(e && e.message || e).slice(0, 500)]));

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
  virtualConsole,
  resources: 'usable',
  runScripts: 'outside-only',
});

const { window } = dom;
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; } }));
window.fetch = window.fetch || (() => Promise.resolve(new window.Response(JSON.stringify({}), { status: 200, headers: { 'Content-Type': 'application/json' } })));
window.ResizeObserver = window.ResizeObserver || class ResizeObserver { observe() {} unobserve() {} disconnect() {} };
window.CSSFontFaceRule = window.CSSFontFaceRule || Object;
window.CSSStyleRule = window.CSSStyleRule || Object;

// Intercept Supabase REST calls with realistic PostgREST responses so sections render.
const realFetch = window.fetch.bind(window);
const fetchLog = [];
window.__fetchLog = fetchLog;
window.fetch = (input, init) => {
  const url = typeof input === 'string' ? input : input && input.url ? input.url : '';
  fetchLog.push(url.slice(0, 120));
  if (url.includes('/rest/v1/')) {
    const table = (url.match(/rest\/v1\/([a-z_]+)/) || [])[1];
    const rows = {
      posts: [
        { id: 'p1', title: 'Placement drive at Andhra University', content: 'Register before Friday for the campus placement drive.', category: 'job', image_url: 'https://picsum.photos/seed/x/400/200', location: 'Visakhapatnam', created_at: new Date(Date.now() - 3600e3).toISOString(), is_trending: true },
        { id: 'p2', title: 'Blood donation camp — MVP Colony', content: 'O-negative urgently needed at the community hall.', category: 'blood-request', image_url: null, location: 'MVP Colony', created_at: new Date(Date.now() - 7200e3).toISOString(), is_trending: true },
      ],
      community_events: [
        { id: 'e1', title: 'Open Day', date: new Date(Date.now() + 86400e3 * 7).toISOString().slice(0, 10), time: '10:00', location: 'Waltair', description: '', category: 'campus', image_url: null },
      ],
      student_jobs: [
        { id: 'j1', title: 'Junior Developer', company: 'TechVizag', category: 'IT', location: 'Visakhapatnam', type: 'Full-time', salary_range: '3-5 LPA' },
      ],
      student_internships: [
        { id: 'i1', title: 'Summer Intern', company: 'StartupHub', category: 'IT', location: 'Visakhapatnam', type: 'Internship', salary_range: '10k/mo' },
      ],
      colleges: [
        { id: 'c1', name: 'Andhra University', college_type: 'University', location: 'Waltair' },
      ],
    }[table] || [];
    return Promise.resolve(new Response(JSON.stringify(rows), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }));
  }
  if (url.includes('/auth/v1/')) {
    // Session check: no session
    return Promise.resolve(new Response(JSON.stringify({}), { status: 400, headers: { 'Content-Type': 'application/json' } }));
  }
  return realFetch(input, init);
};

process.on('unhandledRejection', (r) => {
  errors.push(['unhandledRejection', String(r && r.message || r).slice(0, 600)]);
});

try {
  window.eval.call(window, bundle + '\n//# sourceURL=expo-bundle.js');
  errors.push(['eval', 'OK: bundle evaluated without throwing synchronously']);
} catch (e) {
  errors.push(['eval-throw', String(e && e.stack ? e.stack.split('\n').slice(0, 8).join(' | ') : e).slice(0, 1200)]);
}

setTimeout(() => {
  const doc = window.document;
  const rootHtml = doc.getElementById('root').innerHTML;
  errors.push(['render-check', rootHtml.length > 200 ? 'root rendered, length=' + rootHtml.length : 'root empty or tiny: len=' + rootHtml.length]);
  // Inspect what actually rendered
  const anchors = [...doc.querySelectorAll('a')].map((a) => a.getAttribute('href')).slice(0, 25);
  errors.push(['anchors', JSON.stringify(anchors)]);
  // Count nested anchors (an <a> inside an <a> is invalid HTML and breaks RN-web Pressable links)
  let nested = 0;
  for (const a of doc.querySelectorAll('a')) {
    if (a.querySelector('a')) nested++;
  }
  errors.push(['nested-anchors', String(nested)]);
  errors.push(['fetch-log', JSON.stringify(window.__fetchLog.slice(0, 15))]);
  // Simulate a click on the first /feeds trending card
  const trendLink = [...doc.querySelectorAll('a[href="/feeds"]')].find((a) => a.textContent.includes('Placement') || a.querySelector('img'));
  if (trendLink) {
    try {
      trendLink.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, cancelable: true }));
      errors.push(['click-test', 'clicked trending card, url now: ' + window.location.pathname]);
    } catch (e) {
      errors.push(['click-test', 'click threw: ' + e.message]);
    }
  } else {
    errors.push(['click-test', 'no trending card anchor found (cards render as divs w/ role=link on web)']);
  }
  const bodyText = doc.body.textContent.slice(0, 400);
  errors.push(['body-text', bodyText.replace(/\s+/g, ' ').trim().slice(0, 300)]);
  const filtered = errors.filter(([, m]) => !/Download the React DevTools/.test(m));
  console.log('=== SMOKE RESULTS ===');
  for (const [kind, msg] of filtered) console.log('[' + kind + ']', msg);
  process.exit(0);
}, 8000);
