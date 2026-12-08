const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('/home/project/.smoke-deps/node_modules/jsdom');

const webDir = '/home/project/apps/mobile/dist-web';
const entryHtml = fs.readFileSync(path.join(webDir, 'index.html'), 'utf8');
const bundleMatch = entryHtml.match(/src="(\/_expo\/static\/js\/web\/[^"]+\.js)"/);
if (!bundleMatch) { console.error('no bundle ref in index.html'); process.exit(1); }
const bundle = fs.readFileSync(path.join(webDir, bundleMatch[1]), 'utf8');

const errors = [];
const warnings = [];
const vc = new VirtualConsole();
vc.on('error', (...a) => {
  const msg = a.map((x) => (x && x.stack) || String(x)).join(' ').slice(0, 1200);
  errors.push(msg);
});
vc.on('jsdomError', (e) => {
  const m = String(e && e.message || e);
  if (!/Could not load|not implemented|canvas/i.test(m)) errors.push('jsdomError: ' + m.slice(0, 400) + '\n' + (e && e.detail && e.detail.stack || ''));
});
vc.on('warn', (...a) => warnings.push(a.map(String).join(' ').slice(0, 200)));
vc.on('log', () => {});

const html = entryHtml.replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/, '');
const dom = new JSDOM(html, { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only', virtualConsole: vc });
const { window } = dom;

window.matchMedia = window.matchMedia || function () {
  return { matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; } };
};
class RO { observe() {} unobserve() {} disconnect() {} }
window.ResizeObserver = window.ResizeObserver || RO;

// Mock Supabase REST with posts (so TrendingCard actually renders) using Node's Response (jsdom realm lacks it)
const now = new Date().toISOString();
function rows() {
  return [
    { id: 'p1', title: 'Placement drive announced', content: 'TCS visiting campus next month.', category: 'job', created_at: now, image_url: null },
    { id: 'p2', title: 'Scholarship deadline nears', content: null, category: 'scholarship', created_at: now, image_url: null },
  ];
}
window.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : (input && input.url) || '';
  if (/supabase\.co\/rest\/v1\//.test(url)) {
    const __t = (typeof input==='string'?input:(input&&input.url)).split('/rest/v1/')[1].split('?')[0];
    if (__t !== 'posts') return new Response('[]', { status: 200, headers: { 'content-type': 'application/json' } });
    return new Response(JSON.stringify(rows()), { status: 200, headers: { 'content-type': 'application/json' } });
  }
  return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } });
};

(async () => {
  try {
    const patchedBundle = bundle.replace('r?e.setProperty(t,l):e[t]=l}}', 'r?e.setProperty(t,l):(t===String(parseInt(t,10))&&(console.log("NUMERIC STYLE KEY", t, JSON.stringify(n).slice(0,400))),e[t]=l)}}');
  window.eval.call(window, patchedBundle + '\n//# sourceURL=bundle.js');
  } catch (e) {
    errors.push('EVAL THROW: ' + String(e && e.stack || e).slice(0, 800));
  }
  await new Promise((r) => setTimeout(r, 4000));

  const doc = window.document;
  const anchors = [...doc.querySelectorAll('a')];
  console.log('=== RESULTS ===');
  console.log('anchors:', anchors.length);
  console.log('body sample:', (doc.body.textContent || '').replace(/\s+/g, ' ').slice(0, 250));
  console.log('feed hrefs:', JSON.stringify(anchors.map((a) => a.getAttribute('href')).filter((h) => h && h.startsWith('/feeds'))));

  // Nested-anchor / duplicate-wrapper check
  const nested = anchors.filter((a) => a.querySelector('a'));
  console.log('nested anchors:', nested.length);

  // Click every trending-card link (a > has onClick to /feeds)
  const feedLinks = anchors.filter((a) => (a.getAttribute('href') || '').startsWith('/feeds'));
  for (let i = 0; i < feedLinks.length; i++) {
    try {
      feedLinks[i].dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
      await new Promise((r) => setTimeout(r, 300));
      console.log('click ' + i + ' -> pathname:', window.location.pathname);
      // go back home
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new window.PopStateEvent('popstate'));
      await new Promise((r) => setTimeout(r, 200));
    } catch (e) {
      errors.push('CLICK ' + i + ' THROW: ' + String(e && e.stack || e).slice(0, 800));
    }
  }

  // Anchor attribute sanity
  const badAttrs = anchors.filter((a) => a.getAttribute('href') === 'null' || a.getAttribute('href') === 'undefined');
  console.log('bad hrefs:', badAttrs.length);

  console.log('errors:', errors.length ? '\n---\n' + errors.slice(0, 6).join('\n---\n') : 'none');
  console.log('warnings:', warnings.length ? JSON.stringify(warnings.slice(0, 8), null, 1) : 'none');
  process.exit(0);
})();
