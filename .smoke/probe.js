const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/project/.smoke-deps/node_modules/jsdom');

const webDir = '/home/project/apps/mobile/dist-web';
const entryHtml = fs.readFileSync(webDir + '/index.html', 'utf8');
const bundleRef = entryHtml.match(/src="(\/_expo\/static\/js\/web\/[^"]+\.js)"/)[1];
const bundle = fs.readFileSync(webDir + bundleRef, 'utf8');

const vc = new VirtualConsole();
vc.on('error', () => {});
vc.on('jsdomError', () => {});
vc.on('warn', () => {});
vc.on('log', () => {});

const html = entryHtml.replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/, '');
const dom = new JSDOM(html, { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only', virtualConsole: vc });
const { window } = dom;

window.matchMedia = window.matchMedia || function () {
  return { matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; } };
};
class RO { observe() {} unobserve() {} disconnect() {} }
window.ResizeObserver = window.ResizeObserver || RO;

window.fetch = async () => new Response(JSON.stringify([
  { id: 'p1', title: 'Placement drive announced', content: 'TCS visiting campus next month.', category: 'job', created_at: new Date().toISOString(), image_url: null },
]), { status: 200, headers: { 'content-type': 'application/json' } });

// Instrument: wrap CSSStyleDeclaration setters to catch the array-valued style write
(async () => {
  try {
    window.eval.call(window, bundle + '\n//# sourceURL=bundle.js');
  } catch (e) { console.log('EVAL THROW:', String(e).slice(0, 300)); }
  await new Promise((r) => setTimeout(r, 4000));

  // Find the first element whose style contains an array-ish value
  const all = [...window.document.querySelectorAll('*')];
  for (const el of all) {
    for (const k in el.style) {
      const v = el.style[k];
      if (Array.isArray(v)) {
        console.log('ARRAY STYLE FOUND on', el.tagName, 'key=', k, 'value=', JSON.stringify(v).slice(0, 300));
        process.exit(0);
      }
    }
  }
  console.log('no array style found in rendered DOM; anchors:', window.document.querySelectorAll('a').length);
  process.exit(0);
})();
