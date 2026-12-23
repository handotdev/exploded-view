// Exploded View. Bundled by studio/build.mjs from engine/.
(() => {
'use strict';
const instance = Symbol.for('exploded-view.instance');
if (globalThis[instance]) { globalThis[instance](); return; }
// The entire instrument lives in a closed shadow tree.
const css = `
:host { all:initial !important; }
*,*::before,*::after { box-sizing:border-box }
#stage { position:fixed; inset:0; overflow:hidden; pointer-events:auto; color-scheme:light;
 font:500 13px/1.3 -apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif; color:#202120;
 font-synthesis:none; text-align:left;direction:ltr;overscroll-behavior:contain; -webkit-font-smoothing:antialiased; letter-spacing:-.012em; user-select:none; touch-action:none;
 --pop:#ff6635; --ink:#202122; --mute:#b6b7b7; --paper:#faf9f6; --mono:'SF Mono',Menlo,Consolas,monospace;
 --elev:0 10px 30px #17110b21,0 3px 7px #17110b13,0 1px 2px #0001;
}
#veil,#plane,#guides,#rays,#witnesses {position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#pointer {position:absolute;top:0;left:0;z-index:40;width:22px;height:27.5px;transform-origin:1.6px 1.7px;opacity:0;pointer-events:none;filter:drop-shadow(0 1px 1px #0006) drop-shadow(0 3px 6px #0002)}
#stage.present, #stage.present * {cursor:none !important}
#stage.capturing :is(#pointer,#tip,#dock,#menu,#toast) {visibility:hidden !important}
#stage.capturing #value button :is(i,svg) {display:none}
#plane {-webkit-font-smoothing:auto}
#plane .slice :is(input,textarea)::placeholder {
 color:var(--hint-ink);-webkit-text-fill-color:var(--hint-fill);
 font-style:var(--hint-style);font-weight:var(--hint-weight);
 letter-spacing:var(--hint-spacing);opacity:var(--hint-opacity)
}
#plane.browsing .slice:not(.preview) {opacity:.17 !important}
.slice {position:absolute;top:0;left:0;transform-origin:0 0;will-change:transform}
#aim {position:absolute;outline:1.5px solid #fa5322;outline-offset:2px;box-shadow:0 0 0 2px #fff9;pointer-events:none}
#stage button,#dock input {color:inherit;font:inherit;cursor:pointer}
#stage button {display:flex;align-items:center;justify-content:center;gap:6px;background:transparent;border:0;padding:0;white-space:nowrap;outline-offset:-2px;border-radius:9px;height:32px;min-width:32px}
#stage button:hover,#stage button.on {background:#ffffff1c}
#stage button:focus-visible,#dock input:focus-visible {outline:2px solid var(--pop)}
#stage button:disabled {opacity:.28;cursor:default;background:transparent}
#stage button svg {width:18px;height:18px;display:block;flex-shrink:0}
#tag,#value,#tip,#toast {position:absolute;display:flex;align-items:center;gap:8px;background:#202122;color:#fff;padding:7px 10px;border-radius:8px;font:500 12px/1.25 var(--mono);box-shadow:var(--elev);pointer-events:none;white-space:nowrap;max-width:calc(100% - 12px)}
#tag {font-size:13px;letter-spacing:-.025em;gap:10px;padding:5.5px 10px}
#tag b {font-weight:600;color:#fff;overflow:hidden;text-overflow:ellipsis}
#tag b::before,#tag b::after {color:#ff926d;font-weight:550}
#tag b::before {content:'<'} #tag b::after {content:'>'}
#tag span {color:#d5d6d6;flex-shrink:0}
#tip {font:500 13px/1.3 -apple-system,Arial,sans-serif;gap:12px;letter-spacing:0}
#tip span {color:#ccc;font:12px/1.2 var(--mono)}
#value {font-size:13px;line-height:18px;border-radius:7px;padding:5px 9px;gap:7px;pointer-events:auto}
#value small {font-family:-apple-system,Arial,sans-serif;color:#ccc;font-size:12px;letter-spacing:0}
#value.clean {font-size:17px;line-height:20px;gap:9px;padding:5px 10px;letter-spacing:-.04em}
#value.clean small {font-size:15px;letter-spacing:-.01em;color:#d7d7d7}
#value.multi {padding:0;overflow:hidden}
#stage #value button {height:34px;min-width:14px;gap:9px;padding:0 10px;border-radius:7px}
#stage #value svg {width:14px;height:14px}
#stage #value button i {font:500 11px/1 var(--mono);color:#bdbdbd;border-left:1px solid #ffffff33;padding-left:8px}
#stage #value button b {letter-spacing:-.03em;font-size:14px}
#stage #value button small {font-size:13px;color:#ddd}
#toast {bottom:86px;left:50%;transform:translateX(-50%);white-space:normal;width:max-content;max-width:calc(100% - 36px);font:500 13px/1.4 -apple-system,Arial,sans-serif;text-align:center;padding:9px 14px}
#dock,#inspector,#menu {position:absolute;background:#1f2022;border:1px solid #fff2;color:#fff;box-shadow:var(--elev),0 0 0 .5px #0003}
#dock {display:flex;align-items:center;justify-content:center;gap:3px;left:50%;bottom:18px;transform:translateX(-50%);padding:7px 8px;border-radius:17px;width:max-content;max-width:calc(100% - 16px)}
#dock .divider {width:1px;height:18px;background:#ffffff2e;margin:0 5px;flex-shrink:0}
#stage #brand {padding:0 5px;min-width:34px;flex-shrink:0}
#stage #brand strong {font-size:14px;font-weight:600;letter-spacing:-.03em}
#dock .name {font-weight:550;font-size:13px;padding-right:3px;max-width:100px;overflow:hidden;text-overflow:ellipsis}
#dock .hint {display:flex;align-items:center;gap:8px;white-space:nowrap;padding:3px 8px}
#dock.picking {pointer-events:none}
#dock.picking #brand {pointer-events:auto}
#stage #dock.upper {bottom:auto;top:18px}
#dock kbd,#menu kbd {font:500 12px/19px -apple-system,Arial,sans-serif;border:1px solid #ffffff35;padding:0 5px;min-width:20px;text-align:center;border-radius:5px}
#dock input {appearance:none;width:clamp(91px,16vw,167px);min-width:53px;flex:1;min-height:32px;margin:0 6px;cursor:ew-resize;background:transparent}
#dock.slim input {width:clamp(95px,32vw,190px)}
#stage #dock.slim #brand {padding-right:9px}
#stage #dock.slim #brand strong {font-size:16px}
#dock.slim output {font-size:13px;width:37px;padding-right:6px}
#dock input::-webkit-slider-runnable-track {height:4px;background:linear-gradient(to right,var(--pop) var(--amount),#525355 var(--amount));border-radius:9px}
#dock input::-webkit-slider-thumb {appearance:none;width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0006,0 0 0 1px #0002;margin-top:-5.5px}
#dock input:active::-webkit-slider-thumb {box-shadow:0 0 0 4px #ff603252}
#dock output {color:#f5f5f4;text-align:right;font:500 12px var(--mono);letter-spacing:-.03em;width:32px;padding-right:2px;flex-shrink:0}
#stage button.on {color:#ff865c}
#stage #parent {padding:0 5px}
#stage #menu {bottom:78px;width:247px;max-width:calc(100% - 18px);padding:7px;border-radius:16px;max-height:calc(100% - 90px);overflow:auto}
#stage #dock.upper + #menu {top:78px;bottom:auto}
#menu,#inspector {overscroll-behavior:contain}
#stage #dock #layers {gap:3px;padding:0 6px}
#stage #dock #layers span {font:500 12px var(--mono)}
#stage #dock #layers[aria-expanded="true"] {color:#ff865c;background:#fff1}
@media(max-width:880px){#stage #dock #layers{display:none}}
#stage #menu {z-index:22;scrollbar-width:thin;scrollbar-color:#555 transparent}
#stage #menu.layer-list {width:294px}
#stage #menu.layer-list header {background:#1d1e20;position:sticky;top:-7px;z-index:1;display:flex;align-items:center;gap:8px;padding:3px 0 6px 6px;border-bottom:1px solid #fff2;margin-bottom:4px}
#stage #menu.layer-list header strong {font-size:15px;letter-spacing:-.02em;font-weight:600}
#stage #menu.layer-list header span {font:12px var(--mono);color:#aaa;flex:1}
#stage #menu.layer-list header button {width:29px;justify-content:center;padding:0}
#stage #menu .layer-row {min-height:37px;gap:9px;padding:0 7px}
#stage #menu .layer-row > span {text-align:left;flex:1;overflow:hidden;text-overflow:ellipsis}
#stage #menu .layer-row code {font:500 11px var(--mono);letter-spacing:0;color:#c5c4c2;overflow:hidden;text-overflow:ellipsis;max-width:45%}
#stage #menu .specimen {display:grid;place-items:center;width:20px;height:20px;color:#eee;font:500 13px/1 -apple-system,Arial,sans-serif;letter-spacing:-.06em;position:relative;flex-shrink:0}
#stage #menu .specimen.sample {border-radius:6px;box-shadow:inset 0 0 0 1px #fff3}
#stage #menu .specimen:is(.shadow,.rim,.inset)::before {content:'';border:1.5px solid #ddd;position:absolute;inset:3px 1px;border-radius:4px}
#stage #menu .specimen.shadow::before {background:#aaa;border:0;box-shadow:1px 3px 4px #fff8}
#stage #menu .specimen.inset::before {border:0;box-shadow:inset 0 2px 4px #fff9}
#stage #menu button {width:100%;justify-content:space-between;padding:0 9px;font-size:13px}
#stage #menu b {display:block;padding:8px 9px 9px;color:white;font-weight:650;font-size:15px}
#stage #menu small {color:var(--mute);font-size:12px;display:block;margin:7px 9px;line-height:1.45}
#stage #menu hr {border:0;height:1px;background:#fff2;margin:7px 8px}
#inspector {width:318px;max-width:calc(100% - 20px);max-height:calc(100% - 112px);padding:10px;border-radius:16px;overflow:auto;scrollbar-width:thin;scrollbar-color:#555 transparent}
#inspector header {position:sticky;top:-10px;background:#1e1f21;z-index:2}
#inspector footer {position:sticky;bottom:-10px;background:#1e1f21;z-index:2}
#inspector header,#inspector footer {display:flex;align-items:center;gap:7px}
#inspector header {padding-left:6px;font-size:15px;letter-spacing:-.025em}
#inspector footer {justify-content:space-between;border-top:1px solid #fff2;margin-top:8px;padding-top:6px}
#inspector strong {flex:1;font-weight:600}
#inspector small {color:var(--mute);font-size:12px;letter-spacing:.01em}
#stage #inspector .property {position:relative;justify-content:space-between;width:100%;gap:12px;padding:7px 6px;height:auto;line-height:1.45;font-size:12px;text-align:left;white-space:normal}
#stage #inspector .property.copied {background:#35624966}
#stage #inspector .property.copied > * {visibility:hidden}
#stage #inspector .property.copied::after {content:'✓  Copied';display:grid;place-items:center;position:absolute;inset:0;color:#adf2b8}
#stage #inspector .property.long {flex-direction:column;align-items:stretch;gap:5px}
#stage #inspector .property.long code {text-align:left;white-space:normal;word-break:break-word;max-height:141px;overflow-y:auto;scrollbar-width:thin}
#inspector .property span {color:#c3c3c5;white-space:nowrap;align-self:flex-start}
#inspector code {color:#fff;font:500 12px/1.5 var(--mono);letter-spacing:-.025em;overflow-wrap:anywhere;text-align:right;user-select:text}
#stage #inspector footer button {font-size:12px;padding:0 7px 0 5px;min-height:29px;height:auto}
#stage #inspector footer svg {width:15px;height:15px}
#stage #inspector .copy {background:#fff2}
#stage #inspector .copy:hover {background:#fff3}
#stage #inspector.compact {padding:5px 7px;width:max-content;max-width:calc(100% - 22px);border-radius:12px}
#stage #inspector.compact button {display:flex;gap:11px;padding:0 8px;max-width:100%;letter-spacing:-.02em}
#inspector.compact span {color:#dadadb;font:500 17px var(--mono);letter-spacing:-.04em}
#inspector.compact code {font-size:20px;font-weight:600;max-width:53vw;overflow:hidden;text-overflow:ellipsis}
#stage #inspector.compact svg {opacity:.9;width:20px;height:20px}
#stage #inspector.compact button.copied {background:#35624966}
@media (max-width:839px) {
 #inspector:not(.compact) {max-height:min(58vh,calc(100% - 166px))}
}
@media (max-width:770px) {
 #dock {gap:1px;padding:6px;border-radius:16px}
 #dock .name {display:inline-block;max-width:62px;font-size:12px}
 #dock .divider {margin:0 3px}
 #stage #parent {padding:0}
 #stage #dock button {min-width:30px}
 #stage #brand {padding:0 4px}
 #dock .hint {font-size:12px;padding:0 5px;gap:5px}
 #dock input {width:clamp(63px,25vw,122px)}

}
@media (max-width:625px){
 #stage #dock #reset {display:none}
 #dock input {width:18vw}
 #stage #dock #parent {gap:2px}
 #dock .name {max-width:54px}
}
@media (max-width:500px){
 #dock .name {width:43px;text-align:right}
 #dock input {width:14vw;min-width:42px}
 #stage #dock:not(.slim) #brand strong {font-size:13px}
}
@media (max-width:460px){
 #stage #dock:not(.slim) #play {display:none}
 #stage #dock:not(.slim) #brand {gap:4px;padding:0}
 #stage #dock:not(.slim) .divider {margin:0 2px}
 #stage #dock:not(.slim) button {min-width:26px}
 #stage #dock:not(.slim) input {margin:0 4px;width:17vw}
 #stage #dock:not(.slim) output {font-size:11px;width:29px}
}
@media (max-width:399px) {
 #stage #dock:not(.slim) #brand strong {display:none}
 #stage #dock:not(.slim) #play {display:flex}
 #stage #dock:not(.slim) input {width:22vw}
}
@media (max-width:345px) {
 #stage #dock:not(.slim) .name {display:none}
 #stage #dock.slim #brand strong {font-size:13px}
 #stage #dock .hint {gap:3px;padding:0}
 #stage #dock .hint kbd {font-size:11px;padding:0 3px}
}
@media (max-width:280px) {
 #stage #dock #play,#stage #dock.slim #brand strong {display:none}
 #stage #dock .hint {font-size:10px}
}
@media (max-height:410px) {#dock {bottom:10px}}
[hidden] {display:none !important}
`;
const symbols = {
  stack: 'M2 6l8-4 8 4-8 4zM2 10l8 4 8-4M2 14l8 4 8-4',
  surface: 'M3 3h14v14H3zM3 14l4-4 3 3 3-4 4 5M8 7a1 1 0 1 0-2 0 1 1 0 0 0 2 0',
  up: 'M4 13l6-6 6 6',
  down: 'M4 7l6 6 6-6',
  next: 'M7 4l6 6-6 6',
  back: 'M13 4l-6 6 6 6',
  measure: 'M2 6h16v8H2z M5 6v4m5-4v2m5-2v4',
  reset: 'M3 9a7 7 0 1 1 2 6 M3 4v5h5',
  play: 'M6 4l10 6-10 6z',
  pause: 'M7 4v12M13 4v12',
  exit: 'M5 5l10 10 M15 5L5 15',
  copy: 'M6 6h10v11H6zM3 13V3h10',
  enter: 'M3 4h14v12H3z M8 8h5v5H8z',
  check: 'M3 10l5 5 9-10',
  hidden: 'M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5M8 10a2 2 0 1 1 4 0a2 2 0 1 1-4 0',
};
const html = (name) => document.createElement(name);
const ns = 'http://www.w3.org/2000/svg';
const vector = (name) => document.createElementNS(ns, name);
const px = (n) => n + 'px';
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
function place(n, x, y, w, h) {
  n.style.left = px(x);
  n.style.top = px(y);
  if (w != null) n.style.width = px(w);
  if (h != null) n.style.height = px(h);
}
function el(id, tag = 'div', parent = stage) {
  const n = html(tag);
  n.id = id;
  parent.append(n);
  return n;
}
function textNode(tag, text) {
  const n = html(tag);
  n.textContent = text;
  return n;
}
function glyph(name) {
  const v = vector('svg');
  v.setAttribute('viewBox', '0 0 20 20');
  const d = vector('path');
  d.setAttribute('d', symbols[name]);
  v.append(d);
  Object.entries({
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 1.7,
    'stroke-linejoin': 'round',
    'stroke-linecap': 'round',
    'aria-hidden': true,
  }).forEach(([k, a]) => v.setAttribute(k, a));
  return v;
}
function setMark(v, t) {
  for (let i = 0; i < 3; i++)
    v.children[i].setAttribute('transform', 'translate(0 ' + (12 + (1 - i) * (2.6 + 3.55 * t)) + ')');
}
function mark(t) {
  const v = vector('svg');
  v.setAttribute('viewBox', '0 0 24 24');
  v.style.cssText = 'width:24px;height:24px;flex:none';
  for (const color of ['#ff6737', '#b9b8b5', '#fffefa']) {
    const p = vector('path');
    p.setAttribute('fill', color);
    p.setAttribute('stroke', '#202122');
    p.setAttribute('stroke-width', '1.15');
    p.setAttribute('d', 'M.7 0L12 -5L23.3 0L12 5Z');
    v.append(p);
  }
  setMark(v, t);
  return v;
}

// BoundingClientRect is axis aligned. Recover a 2D local basis so that a
// rotated link doesn't become a larger rectangular copy of itself. Translation
// and transform-origin are already present in the observed centre point.
function basisOf(n, memo = new WeakMap()) {
  if (!n) return null;
  if (memo.has(n)) return memo.get(n);
  const ancestor = basisOf(n.parentElement || n.getRootNode()?.host, memo);
  const cs = getComputedStyle(n);
  let m = ancestor;
  if (cs.transform !== 'none' || cs.scale !== 'none' || cs.rotate !== 'none' || parseFloat(cs.zoom) !== 1) {
    const scale = (raw, def = 1) =>
      raw && Number.isFinite(parseFloat(raw)) ? parseFloat(raw) / (raw.endsWith('%') ? 100 : 1) : def;
    const [sx, sy] = cs.scale.split(/\s+/);
    const theta = cs.rotate.split(/\s+/).at(-1);
    const angle =
      (parseFloat(theta) || 0) *
      (theta.endsWith('turn')
        ? 360
        : theta.endsWith('grad')
          ? 0.9
          : theta.endsWith('rad')
            ? 180 / Math.PI
            : 1);
    const zoom = scale(cs.zoom);
    let local = new DOMMatrix().rotate(angle).scale(zoom * scale(sx), zoom * scale(sy, scale(sx)));
    if (cs.transform !== 'none') {
      const cssMatrix = new DOMMatrix(cs.transform);
      if (cssMatrix.is2D) local = local.multiply(cssMatrix);
    }
    const matrix = ancestor ? ancestor.multiply(local) : local;
    const { a, b, c, d } = matrix;
    m =
      Math.max(Math.abs(a - 1), Math.abs(b), Math.abs(c), Math.abs(d - 1)) < 0.00001
        ? null
        : new DOMMatrix([a, b, c, d, 0, 0]);
  }
  memo.set(n, m);
  return m;
}
function localSize(b, m, fallback) {
  if (!m) return b;
  const a = Math.abs(m.a),
    c = Math.abs(m.c),
    d = Math.abs(m.d),
    v = Math.abs(m.b);
  const det = a * d - c * v;
  let w = (b.w * d - b.h * c) / det,
    h = (b.h * a - b.w * v) / det;
  // Exactly diagonal boxes lose a degree of freedom in their axis-aligned
  // bounds. Use the measured element or line height to recover it.
  if (Math.abs(det) < 0.002 || !Number.isFinite(w + h) || w < 0.01 || h < 0.01) {
    h = fallback?.h || fallback?.offsetHeight || b.h;
    w = fallback?.offsetWidth || (a > 0.01 ? (b.w - h * c) / a : (b.h - h * d) / v);
  }
  if (!(w > 0 && h > 0 && w < 6e4 && h < 6e4)) return b;
  return { x: b.x + (b.w - w) / 2, y: b.y + (b.h - h) / 2, w, h };
}
function cssBasis(m, x = 0, y = 0) {
  return 'matrix(' + [m.a, m.b, m.c, m.d, x, y].join(',') + ')';
}
function turnPoint(m, b, u, v) {
  if (!m) return [b.x + u, b.y + v];
  u -= b.w / 2;
  v -= b.h / 2;
  return [b.x + b.w / 2 + m.a * u + m.c * v, b.y + b.h / 2 + m.b * u + m.d * v];
}
function turnBox(m, b, r) {
  if (!m) return r;
  const [x, y] = turnPoint(m, b, r.x - b.x + r.w / 2, r.y - b.y + r.h / 2);
  const w = Math.abs(m.a) * r.w + Math.abs(m.c) * r.h,
    h = Math.abs(m.b) * r.w + Math.abs(m.d) * r.h;
  return { x: x - w / 2, y: y - h / 2, w, h };
}
function orient(node, m, world, local) {
  if (!m) return node;
  const wrap = flatten(html('div'), world);
  place(node, (world.w - local.w) / 2, (world.h - local.h) / 2, local.w, local.h);
  node.style.transformOrigin = '50% 50%';
  node.style.transform = cssBasis(m);
  wrap.append(node);
  return wrap;
}
function maskInfo(local, m, cs) {
  const l = parseFloat(cs.borderLeftWidth) || 0,
    r = parseFloat(cs.borderRightWidth) || 0;
  const t = parseFloat(cs.borderTopWidth) || 0,
    d = parseFloat(cs.borderBottomWidth) || 0;
  const inner = { x: local.x + l, y: local.y + t, w: local.w - l - r, h: local.h - t - d };
  let radius = cs.borderRadius;
  if (/^\d+(\.\d+)?px$/.test(radius) && l === t && l === r && l === d)
    radius = px(Math.max(0, parseFloat(radius) - l));
  return { box: turnBox(m, local, inner), m, radius, inner };
}
function insideMasks(clips, cs, b, m) {
  const cuts = cs.clipPath !== 'none' || cs.maskImage !== 'none';
  const trim = cs.overflowX !== 'visible' || cs.overflowY !== 'visible';
  if (!b.w || !b.h || (!trim && !cuts) || cs.display === 'contents') return clips;
  // A mask or clip path usually uses the border box. Overflow on its
  // descendant plane instead stops at the padding box. Keep both frames.
  const next = clips.slice();
  if (cuts) next.push({ box: turnBox(m, b, b), inner: b, m, radius: '0px', shape: cs });
  if (trim) next.push(maskInfo(b, m, cs));
  return next;
}
function applyMask(node, clip) {
  if (clip.shape) {
    copy(
      node,
      clip.shape,
      'clip-path mask-image mask-mode mask-size mask-position mask-repeat mask-origin mask-clip mask-composite',
    );
  } else {
    node.style.overflow = 'hidden';
    node.style.borderRadius = clip.radius;
  }
}
function maskTilted(p, clip, x, y, r, d) {
  const { m, radius, inner, box } = clip,
    b = p.b;
  const frame = flatten(html('div'), inner);
  const [tx, ty] = turnPoint(
    m,
    { ...inner, x: box.x + (box.w - inner.w) / 2, y: box.y + (box.h - inner.h) / 2 },
    0,
    0,
  );
  applyMask(frame, clip);
  frame.style.transformOrigin = '0 0';
  frame.style.transform = cssBasis(m, tx - x, ty - y);
  // Undo the clip's rotation inside it. Descendant paint is in page units.
  const inv = m.inverse(),
    dx = b.x - tx,
    dy = b.y - ty;
  const unwarp = flatten(html('div'), b);
  unwarp.style.transformOrigin = '0 0';
  unwarp.style.transform = cssBasis(inv, inv.a * dx + inv.c * dy, inv.b * dx + inv.d * dy);
  unwarp.append(p.node);
  frame.append(unwarp);
  p.b = { x, y, w: r - x, h: d - y };
  p.node = flatten(html('div'), p.b);
  p.node.append(frame);
}

// Reconstruct line runs in the browser's measured boxes, including line wraps.
// Never serialise a subtree of the original site or run a host custom element.
const flowStyle =
  'display box-sizing flex-direction flex-wrap align-content align-items justify-items justify-content column-gap row-gap grid-template-columns grid-template-rows grid-auto-flow border-style border-width padding text-align text-indent text-align-last white-space word-break overflow-wrap text-overflow vertical-align';
const layoutStyle =
  'margin order flex-grow flex-shrink flex-basis align-self justify-self grid-row grid-column position inset transform transform-origin translate rotate scale';
function setSize(node, b) {
  node.style.width = px(b.w);
  node.style.height = px(b.h);
}
function borderlessCopy(cs, b) {
  const node = html('div');
  copy(node, cs, typeStyle + ' ' + flowStyle);
  flatten(node, b);
  node.style.borderColor = 'transparent';
  return node;
}
function generated(n, pseudo, cs, b) {
  const pc = getComputedStyle(n, pseudo);
  if (
    !pc ||
    secured(pc) ||
    pc.display === 'none' ||
    pc.visibility !== 'visible' ||
    pc.opacity === '0' ||
    !pc.content ||
    pc.content === 'none' ||
    pc.content === 'normal'
  )
    return;
  const raw = pc.content;
  const text =
    raw
      .match(/^"((?:[^"\\]|\\.)*)"/)?.[1]
      ?.replace(/\\([\da-f]{1,6})\s?|\\(.)/gi, (_, hex, c) =>
        hex ? String.fromCodePoint(Math.min(0x10ffff, parseInt(hex, 16))) : c,
      ) || '';
  if (!text && !hasFill(pc) && !hasBorder(pc) && pc.boxShadow === 'none' && pc.maskImage === 'none') return;
  if (raw.startsWith('url(') || pc.position === 'fixed' || pc.content.includes('counter(')) return;
  // Lay out generated ink against inert placeholders, using the host's actual
  // flex/grid sizing and text metrics. Only the generated box is kept.
  const frame = borderlessCopy(cs, b);
  frame.style.cssText += ';visibility:hidden;pointer-events:none;overflow:visible;';
  let primary;
  const pseudoNode = (which) => {
    const s = getComputedStyle(n, which);
    if (!s || secured(s) || s.display === 'none' || ['none', 'normal'].includes(s.content)) return;
    const x = html('span');
    copy(
      x,
      s,
      typeStyle +
        ' ' +
        flowStyle +
        ' ' +
        boxStyle +
        ' ' +
        layoutStyle +
        ' width height min-height max-height min-width max-width opacity filter',
    );
    if (which === pseudo) {
      x.textContent = text;
      primary = x;
    } else {
      x.textContent = s.content.replace(/^"|"$/g, '');
      x.style.visibility = 'hidden';
    }
    frame.append(x);
  };
  pseudoNode('::before');
  for (const child of n.childNodes) {
    if (child.nodeType === 3) {
      frame.append(document.createTextNode(child.data));
      continue;
    }
    if (child.nodeType !== 1) continue;
    const childStyle = getComputedStyle(child);
    if (childStyle.display === 'none') continue;
    const stub = html('span');
    copy(stub, childStyle, layoutStyle + ' display vertical-align');
    stub.style.boxSizing = 'border-box';
    stub.style.flex = 'none';
    if (childStyle.display === 'inline') stub.style.display = 'inline-block';
    setSize(stub, rect(child));
    frame.append(stub);
  }
  pseudoNode('::after');
  if (!primary) return;
  plane.append(frame);
  let pb, fb;
  try {
    pb = rect(primary);
    fb = rect(frame);
  } finally {
    frame.remove();
  }
  if (pb.w < 0.2 || pb.h < 0.2) return;
  const x = pb.x - fb.x,
    y = pb.y - fb.y;
  const absolute = { x: b.x + x, y: b.y + y, w: pb.w, h: pb.h };
  const node = flatten(html('div'), absolute);
  // Keep the real rotation and translation about the CSS transform origin.
  if (
    pc.display === 'inline' ||
    pc.transform !== 'none' ||
    pc.translate !== 'none' ||
    pc.rotate !== 'none' ||
    pc.scale !== 'none'
  ) {
    primary.style.visibility = 'visible';
    frame.style.left = px(-x);
    frame.style.top = px(-y);
    for (const child of frame.childNodes) {
      if (child.nodeType === 1 && child !== primary) child.style.visibility = 'hidden';
    }
    node.append(frame);
  } else {
    primary.style.cssText +=
      ';position:absolute;top:0;left:0;right:auto;bottom:auto;margin:0;visibility:visible;box-sizing:border-box;flex:none;';
    setSize(primary, absolute);
    node.append(primary);
  }
  return { node, b: absolute, style: pc };
}
function textLines(t, cs, m) {
  const r = document.createRange();
  r.selectNodeContents(t);
  const b = rect(r);
  if (b.w < 0.1 || b.h < 0.1 || !t.data.trim() || parseFloat(cs.fontSize) === 0) return;
  const owner = t.parentElement;
  const single = owner.childNodes.length === 1;
  const rects = [...r.getClientRects()].filter((q) => q.width > 0.05 && q.height > 0.05);
  if (!rects.length) return;
  // A collapsed space still has line height, which gives a rotated range
  // a nonzero screen width. Remove that contribution before testing it.
  function discarded() {
    const { width: w, height: h } = r.getBoundingClientRect();
    if (!m) return w < 0.1;
    const det = Math.abs(m.a * m.d) - Math.abs(m.b * m.c);
    if (Math.abs(det) < 0.002) return !r.getClientRects().length;
    return Math.abs((w * Math.abs(m.d) - h * Math.abs(m.c)) / det) < 0.1;
  }
  // Reuse the original line box for wrapped, justified and ellipsized blocks.
  if (single && (rects.length > 1 || cs.textOverflow === 'ellipsis') && cs.display !== 'inline') {
    const original = rect(owner),
      box = localSize(original, m, owner),
      label = borderlessCopy(cs, box);
    copy(
      label,
      cs,
      'overflow text-overflow line-clamp -webkit-line-clamp -webkit-box-orient text-wrap text-wrap-style',
    );
    if (owner.localName === 'button' && cs.display === 'block' && cs.textOverflow === 'ellipsis') {
      const center = (rects[0].top + rects[0].bottom) * 0.5;
      const natural = parseFloat(cs.lineHeight) || rects[0].height;
      label.style.paddingTop = px(Math.max(0, center - box.y - natural / 2 - parseFloat(cs.borderTopWidth)));
    }
    label.textContent = t.data;
    return [original, orient(label, m, original, box)];
  }
  const out = flatten(html('div'), b);
  function run(text, q) {
    const line = html('span');
    copy(line, cs, typeStyle + ' text-decoration-thickness text-underline-offset');
    if (cs.textDecorationLine === 'none') {
      for (let a = owner.parentElement; a && a !== document.body; a = a.parentElement) {
        const parentStyle = getComputedStyle(a);
        if (parentStyle.textDecorationLine !== 'none') {
          copy(line, parentStyle, 'text-decoration text-decoration-thickness text-underline-offset');
          break;
        }
        if (parentStyle.display !== 'inline' && parentStyle.display !== 'inline-flex') break;
      }
    }
    line.style.cssText +=
      ';text-align:left;display:block;position:absolute;margin:0;width:max-content;white-space:pre;';
    const fr = localSize({ x: q.x, y: q.y, w: q.width, h: q.height }, m, {
      h: parseFloat(cs.fontSize) * 1.19,
    });
    line.style.lineHeight = px(fr.h);
    if (m) {
      line.style.transformOrigin = px(fr.w / 2) + ' ' + px(fr.h / 2);
      line.style.transform = cssBasis(m);
    }
    place(line, fr.x - b.x, fr.y - b.y);
    line.textContent =
      cs.whiteSpace.startsWith('pre') || cs.whiteSpace === 'break-spaces'
        ? text
        : text.replace(/[\t\n\f\r ]+/g, ' ');
    out.append(line);
  }
  if (rects.length === 1 || rects.length > 30) {
    let text = t.data;
    if (!cs.whiteSpace.startsWith('pre')) {
      // Discard only whitespace that layout really discarded. A visible leading
      // space after an inline <em> or a link must not shift the following glyphs.
      const pos = text.search(/[^\t\r\n\f ]/);
      if (pos > 0) {
        r.setEnd(t, pos);
        if (discarded()) text = text.slice(pos);
      }
      text = text.replace(/[\t\r\n\f ]+$/, '');
    }
    if (rects.length > 30) {
      const block = borderlessCopy(cs, rect(owner));
      block.textContent = t.data;
      return [rect(owner), block];
    }
    run(text, rects[0]);
  } else {
    let from = 0;
    for (let i = 0; i < rects.length; i++) {
      const q = rects[i];
      let to = t.length;
      if (i < rects.length - 1) {
        let lo = from,
          hi = t.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          r.setStart(t, mid);
          r.setEnd(t, mid + 1);
          const probe = r.getBoundingClientRect();
          // A rotated line's screen bounds can cover the following line.
          // Compare the baseline-normal coordinate in the type's own basis.
          const prior = m
            ? ((probe.y + probe.height / 2 - q.y - q.height / 2) * m.a -
                (probe.x + probe.width / 2 - q.x - q.width / 2) * m.b) /
                (m.a * m.d - m.b * m.c) <
              parseFloat(cs.fontSize) * 0.54
            : probe.y < q.bottom - 0.25;
          if (prior) lo = mid + 1;
          else hi = mid;
        }
        to = lo;
      }
      let start = from;
      if (!cs.whiteSpace.startsWith('pre') && cs.whiteSpace !== 'break-spaces') {
        const nonblank = t.data.slice(from, to).search(/[^\t\r\n\f ]/);
        if (nonblank > 0) {
          r.setStart(t, from);
          r.setEnd(t, from + nonblank);
          // At a soft wrap Chromium returns the caret on both lines. The
          // union has a large width even for a collapsed single space.
          if (i > 0 || discarded()) start += nonblank;
        }
      }
      run(t.data.slice(start, to).replace(/[\t\r\n\f ]+$/, ''), q);
      from = to;
    }
  }
  return [b, out];
}
function cropToClips(p, clips) {
  for (let i = clips.length - 1; i >= 0; i--) {
    const clip = clips[i];
    const { box: c, radius } = clip;
    const b = p.b;
    const x = Math.max(c.x, b.x),
      y = Math.max(c.y, b.y),
      r = Math.min(c.x + c.w, b.x + b.w),
      d = Math.min(c.y + c.h, b.y + b.h);
    if (x >= r || y >= d) return false;
    const hit = x > b.x + 0.01 || y > b.y + 0.01 || r < b.x + b.w - 0.01 || d < b.y + b.h - 0.01;
    if (!clip.shape && !hit && (radius === '0px' || (x > c.x + 32 && r < c.x + c.w - 32))) continue;
    if (clip.m) {
      maskTilted(p, clip, x, y, r, d);
      continue;
    }
    const frame = flatten(html('div'), c);
    applyMask(frame, clip);
    place(p.node, b.x - c.x, b.y - c.y);
    frame.append(p.node);
    const smaller = { x, y, w: r - x, h: d - y };
    const container = flatten(html('div'), smaller);
    place(frame, c.x - x, c.y - y);
    container.append(frame);
    p.node = container;
    p.b = smaller;
  }
  return true;
}

// Group actual paint into a small number of selectable branches. Keep every
// member, including an anchor near the end of a long navigation or item list.
function hierarchy(root, parts, anchor) {
  if (parts.length <= 20) return parts;
  const selected = anchor && root !== anchor && root.contains(anchor) ? anchor : null;
  const all = [];
  function visit(n, list, level) {
    if (!list.length) return;
    if (n === selected || list.length <= 6 || level >= 8) {
      all.push({ source: n, list, keep: n === selected });
      return;
    }
    const own = [],
      children = new Map();
    for (const p of list) {
      if (p.source === n) {
        own.push(p);
        continue;
      }
      let child = p.source;
      while (child && child.parentElement !== n) child = child.parentElement;
      if (!child) {
        own.push(p);
        continue;
      }
      if (!children.has(child)) children.set(child, []);
      children.get(child).push(p);
    }
    if (own.length) all.push({ source: n, list: own, keep: n === root && own.length < 6 });
    const crowded = children.size >= 3;
    for (const [el, items] of children) {
      if (
        (crowded && !el.contains(selected)) ||
        (items.length <= 5 && el !== selected && !el.contains(selected))
      ) {
        all.push({ source: el, list: items, keep: false });
      } else visit(el, items, level + 1);
    }
  }
  visit(root, parts, 0);
  const out = [];
  // A band follows an actual layout row. It can be split at an inspected
  // element, but groups never run diagonally across unrelated cells.
  const rows = [];
  for (const g of all) {
    const b = rect(g.source),
      tail = rows.at(-1);
    if (
      !tail ||
      g.keep ||
      tail.keep ||
      Math.abs(tail.mid - (b.y + b.h / 2)) > Math.max(3, Math.min(tail.h, b.h) * 0.35)
    ) {
      rows.push({ mid: b.y + b.h / 2, h: b.h, keep: g.keep, items: [g] });
    } else tail.items.push(g);
  }
  const batchSize = Math.max(1, Math.ceil(rows.filter((g) => !g.keep).length / 12));
  let queue = [];
  function flush() {
    if (!queue.length) return;
    const set = queue;
    queue = [];
    const flat = set.flatMap((g) => g.list);
    if (flat.length === 1) {
      out.push(flat[0]);
      return;
    }
    const left = Math.min(...flat.map((p) => p.b.x)),
      top = Math.min(...flat.map((p) => p.b.y));
    const right = Math.max(...flat.map((p) => p.b.x + p.b.w)),
      bottom = Math.max(...flat.map((p) => p.b.y + p.b.h));
    const b = { x: left, y: top, w: right - left, h: bottom - top };
    const node = flatten(html('div'), b);
    for (const p of flat) {
      place(p.node, p.b.x - left, p.b.y - top);
      if (p.alpha < 1) p.node.style.opacity = String(p.alpha);
      node.append(p.node);
    }
    const source = set[0].source;
    const count = set.length;
    const label =
      count === 1
        ? cap(nameOf(source)) + ' group'
        : count + (set.every((g) => g.source.matches('a')) ? ' links' : ' items');
    const fields = layoutFields(source);
    const bundle = set.map((g) => ({
      source: g.source,
      b: rect(g.source),
      label: g.list
        .find((p) => p.kind === 'type')
        ?.node.textContent.trim()
        .replace(/\s+/g, ' ')
        .slice(0, 52),
    }));
    out.push({
      source,
      b,
      kind: 'group',
      node,
      alpha: 1,
      label,
      fields,
      bundle,
      note: 'Grouped paint. Select a member and use Inspect to look inside.',
    });
  }
  let rowCount = 0;
  for (const band of rows) {
    if (band.keep) {
      flush();
      rowCount = 0;
      const g = band.items[0];
      if (g.list.length <= 12) out.push(...g.list);
      else {
        queue.push(g);
        flush();
      }
    } else {
      queue.push(...band.items);
      if (++rowCount >= batchSize) {
        flush();
        rowCount = 0;
      }
    }
  }
  flush();
  return out;
}
function memberOf(p, x, y) {
  if (!p?.bundle?.length) return p?.source;
  for (const m of p.bundle) {
    const b = m.b;
    const quad = [
      [0, 0],
      [b.w, 0],
      [b.w, b.h],
      [0, b.h],
    ].map(([u, v]) => projectPoint(p.mat, b.x - p.b.x + u, b.y - p.b.y + v));
    if (contained([x, y], quad)) return m.source;
  }
  return null;
}
function layoutFields(n) {
  const cs = getComputedStyle(n),
    fields = {};
  for (const name of ['display', 'width', 'height', 'padding', 'margin', 'gap', 'border-radius']) {
    const v = cs.getPropertyValue(name);
    if (v && v !== 'normal' && v !== '0px') fields[name] = v;
  }
  return fields;
}

// Snapshot only the CSS and geometry needed to explain visible paint.
const ctrl =
  'button,a[href],input,select,textarea,summary,label,[role="button"],[role="tab"],[role="link"],[role="menuitem"],[role="checkbox"],[role="switch"],[role="radio"],[role="combobox"]';
const surface = 'img,svg,video,canvas,iframe,input,select,textarea,object,embed,audio,math';
const round = (n) => Math.round(n * 100) / 100;
function colorAlpha(value) {
  if (!value || value === 'transparent') return 0;
  const a = value.match(/(?:rgba?\([^)]*,[^,]*,.*?,|\/)\s*([.\d]+)(%)?\s*\)$/);
  return a ? Number(a[1]) / (a[2] ? 100 : 1) : 1;
}
const colorVisible = (v) => colorAlpha(v) > 0;
const hasFill = (cs) => colorVisible(cs.backgroundColor) || cs.backgroundImage !== 'none';
// Utility classes can reserve transparent entries for an optional focus
// ring. Such entries or a zero-area shadow should not become a part.
function visibleShadow(value) {
  const color = value.trim().match(/^[a-z0-9-]+\([^)]*\)/i)?.[0];
  if (color && !colorVisible(color)) return false;
  const [x, y, blur, spread] = (value.match(/-?[\d.]+px/g) || []).map(parseFloat);
  return !Number.isFinite(x) || !!blur || Math.max(Math.abs(x), Math.abs(y)) + (spread || 0) > 0;
}
const textFill = (cs) => cs.backgroundClip === 'text' && hasFill(cs);
const secured = (cs) => !!cs.webkitTextSecurity && cs.webkitTextSecurity !== 'none';
function protectedControl(n) {
  if (!n.matches('input,textarea,select')) return false;
  return (
    n.type === 'password' ||
    /(?:^|\s)(?:(?:current|new)-password|one-time-code|cc-number|cc-csc)(?:\s|$)/i.test(n.autocomplete)
  );
}
const sides = ['Top', 'Right', 'Bottom', 'Left'];
const hasOutline = (cs) =>
  cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 && colorVisible(cs.outlineColor);
const hasBorder = (cs) =>
  sides.some(
    (side) => parseFloat(cs['border' + side + 'Width']) > 0 && colorVisible(cs['border' + side + 'Color']),
  ) ||
  hasOutline(cs) ||
  cs.borderImageSource !== 'none';
const cap = (s) => s[0].toUpperCase() + s.slice(1);
function nameOf(n) {
  return n?.localName || 'element';
}
function prefer(n) {
  // Custom checkboxes often put a transparent native hit area above the
  // visible label. Inspect the actual paint, skipping transparent ancestors.
  for (let a = n; a && a !== document.body; a = a.parentElement) {
    if (getComputedStyle(a).opacity === '0') n = a.parentElement;
  }
  if (!n || n === document.documentElement || n === document.body) return null;
  return n.closest(ctrl) || n.closest('svg') || n;
}
function rect(n) {
  const b = n.getBoundingClientRect();
  return { x: b.x, y: b.y, w: b.width, h: b.height };
}
function dims(r) {
  return Math.round(r.w) + ' × ' + Math.round(r.h);
}
function copy(n, cs, keys) {
  for (const k of keys.split(' ')) {
    const value = cs.getPropertyValue(k);
    if (value) n.style.setProperty(k, value);
  }
}
const typeStyle =
  'font-family font-size font-weight font-style font-stretch font-kerning font-feature-settings font-optical-sizing font-variation-settings font-variant letter-spacing line-height color text-shadow text-decoration text-transform text-rendering white-space word-spacing direction -webkit-text-fill-color -webkit-text-stroke -webkit-font-smoothing writing-mode';
const boxStyle =
  'box-sizing padding border-width border-style border-color border-image border-radius background-color background-image background-size background-position-x background-position-y background-repeat background-attachment background-origin background-clip background-blend-mode box-shadow outline outline-offset clip-path mask mix-blend-mode';
function flatten(n, b) {
  n.style.cssText +=
    ';position:absolute;top:0;left:0;margin:0;box-sizing:border-box;min-width:0;min-height:0;max-width:none;max-height:none;width:' +
    px(b.w) +
    ';height:' +
    px(b.h) +
    ';pointer-events:none;';
  return n;
}
function paintBox(cs, b, kind) {
  const node = html('div');
  copy(node, cs, boxStyle);
  if (kind === 'fill') copy(node, cs, 'backdrop-filter');
  if (kind !== 'shadow') node.style.boxShadow = 'none';
  if (kind !== 'rim') {
    node.style.borderColor = 'transparent';
    node.style.borderImage = 'none';
    node.style.outline = 'none';
  }
  if (kind !== 'fill') node.style.background = 'none';
  return flatten(node, b);
}
// A <use> instance inherits from its use site, except for paint explicitly
// set on the referenced geometry. Preserve currentColor until instantiation.
const svgPaint =
  'color fill fill-opacity fill-rule stroke stroke-width stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity paint-order vector-effect opacity visibility stop-color stop-opacity';
function shape(n, copyStyle = true) {
  // Construct inert vector primitives. Do not copy event handlers, HTML, or script.
  if (n.nodeType === 3) return document.createTextNode(n.data);
  if (
    n.nodeType !== 1 ||
    n.namespaceURI !== ns ||
    /^(script|style|foreignObject|animate.*|set|a)$/i.test(n.localName)
  )
    return null;
  if (secured(getComputedStyle(n))) return null;
  const v = vector(n.localName);
  for (const a of n.attributes) {
    if (/^on|^style$|^class$/i.test(a.name) || (/href$/i.test(a.name) && !a.value.startsWith('#'))) continue;
    // setAttribute('xlink:href', ...) loses the SVG link namespace.
    if (a.name === 'xlink:href') {
      if (!n.hasAttribute('href')) v.setAttribute('href', a.value);
    } else v.setAttribute(a.name, a.value);
  }
  const cs = getComputedStyle(n);
  if (n.localName === 'symbol') copyStyle = false;
  if (copyStyle) copy(v, cs, svgPaint);
  else if (n.style.length || n.hasAttribute('class')) {
    const base = n.parentElement && getComputedStyle(n.parentElement);
    for (const key of svgPaint.split(' ')) {
      const set = n.style.getPropertyValue(key),
        value = cs.getPropertyValue(key);
      if (set && !set.includes('var(')) v.style.setProperty(key, set);
      else if (value && !n.hasAttribute(key) && value !== base?.getPropertyValue(key)) {
        v.style.setProperty(
          key,
          (key === 'stroke' || key === 'fill') && value === cs.color ? 'currentColor' : value,
        );
      }
    }
  }
  if (copyStyle && (n.localName === 'text' || n.localName === 'tspan')) copy(v, cs, typeStyle);
  for (const c of n.childNodes) {
    const child = shape(c, copyStyle);
    if (child) v.append(child);
  }
  return v;
}
function atomic(n, cs, b) {
  let v;
  if (n.localName === 'svg') {
    v = shape(n);
    v.style.opacity = '1';
    // Referenced symbols and paint servers outside this SVG are no
    // longer in scope in the shadow tree. Copy only local dependencies.
    const ids = new Set(),
      refs = new Set();
    const collect = (node) => {
      for (const el of [node, ...node.querySelectorAll('*')]) {
        if (el.id) ids.add(el.id);
        const href = el.getAttribute('href');
        if (href?.startsWith('#')) refs.add(href.slice(1));
        for (const a of el.attributes) {
          if (!a.value.includes('url(')) continue;
          for (const url of a.value.matchAll(/url\(\s*['"]?#([^'"\s)]+)['"]?\s*\)/gi)) refs.add(url[1]);
        }
      }
    };
    collect(v);
    const defs = vector('defs');
    const root = n.getRootNode();
    // Set iteration includes dependencies discovered on copied nodes.
    for (const id of refs) {
      if (ids.has(id)) continue;
      if (defs.childElementCount >= 64) break;
      const target = root.getElementById(id);
      if (!target || target.namespaceURI !== ns) continue;
      const item = shape(target, /^(linearGradient|radialGradient|pattern)$/.test(target.localName));
      if (item) {
        collect(item);
        defs.append(item);
      }
    }
    if (defs.childElementCount) v.prepend(defs);
  } else if (n.matches('img,video,canvas')) {
    v = html('canvas');
    const w = n.naturalWidth || n.videoWidth || n.width || b.w,
      h = n.naturalHeight || n.videoHeight || n.height || b.h;
    const scale = Math.min(1, 3072 / Math.max(w, h));
    v.width = w * scale;
    v.height = h * scale;
    try {
      v.getContext('2d').drawImage(n, 0, 0, v.width, v.height);
    } catch {
      return notice(n, b);
    }
    copy(v, cs, 'object-fit object-position');
  } else if (n.matches('input,textarea,select')) {
    if (n.type === 'file' || n.type === 'image') return notice(n, b);
    v = html(n.localName);
    if (n.localName === 'input') {
      v.type = n.type;
      v.checked = n.checked;
      for (const prop of ['min', 'max', 'step', 'multiple', 'indeterminate']) v[prop] = n[prop];
    }
    if (n.localName === 'select') {
      const option = html('option');
      option.textContent = n.selectedOptions[0]?.textContent || '';
      v.append(option);
    } else {
      v.placeholder = n.placeholder;
      v.value = n.value;
      if (n.placeholder && !v.value) {
        const hint = getComputedStyle(n, '::placeholder');
        const props = {
          ink: 'color',
          fill: '-webkit-text-fill-color',
          style: 'font-style',
          weight: 'font-weight',
          spacing: 'letter-spacing',
          opacity: 'opacity',
        };
        for (const [k, name] of Object.entries(props))
          v.style.setProperty('--hint-' + k, hint.getPropertyValue(name));
      }
    }
    v.tabIndex = -1;
    v.setAttribute('inert', '');
    v.setAttribute('autocomplete', 'off');
    v.disabled = n.disabled;
    if (n.localName === 'textarea') {
      v.rows = n.rows;
      v.cols = n.cols;
      v.wrap = n.wrap;
    }
    copy(v, cs, typeStyle + ' appearance text-align text-indent accent-color resize color-scheme');
    // Explicitly setting even a default border opts a form control out of
    // native theming. Keep the browser's own paint where it matches.
    v.style.visibility = 'hidden';
    plane.append(v);
    const custom = [];
    try {
      const defaults = getComputedStyle(v);
      for (const key of (boxStyle + ' filter').split(' '))
        if (defaults.getPropertyValue(key) !== cs.getPropertyValue(key)) custom.push(key);
    } finally {
      v.remove();
      v.style.visibility = '';
    }
    copy(v, cs, custom.join(' '));
    return flatten(v, b);
  } else {
    return notice(n, b);
  }
  copy(v, cs, boxStyle);
  copy(v, cs, 'filter');
  return flatten(v, b);
}
function notice(n, b) {
  const v = html('div');
  v.style.cssText =
    'display:grid;place-items:center;overflow:hidden;background:repeating-linear-gradient(-45deg,#dedbd7 0 1px,#eeecea 1px 7px);font:500 12px/1.2 -apple-system,sans-serif;color:#4b4947;border:1px solid #c8c5c2;border-radius:4px';
  const tag = textNode('span', nameOf(n) + ' · unavailable');
  tag.style.cssText = 'padding:4px 6px;background:#f5f4f1;border-radius:4px';
  v.append(tag);
  return flatten(v, b);
}
// background-clip:text and the glyphs are one inseparable coat. Remap
// the gradient to each measured line to preserve its original phase.
function clipLetters([b, node], n, cs) {
  let owner = n,
    ink = cs;
  if (!colorVisible(cs.webkitTextFillColor)) {
    while (owner.parentElement && !textFill(ink)) {
      owner = owner.parentElement;
      ink = getComputedStyle(owner);
    }
  }
  if (!textFill(ink)) return;
  const box = rect(owner),
    lines = node.querySelectorAll('span');
  for (const line of lines.length ? lines : [node]) {
    copy(
      line,
      ink,
      'background-color background-image background-size background-position-x background-position-y background-repeat background-origin background-clip',
    );
    if (
      (owner !== n || n.childNodes.length > 1) &&
      ink.backgroundSize === 'auto' &&
      ink.backgroundImage.includes('gradient(')
    ) {
      // Leave space for italic overhang at the ends of a run.
      const pad = lines.length ? Math.ceil((parseFloat(cs.fontSize) || 0) * 0.4) : 0;
      if (pad) {
        line.style.padding = '0 ' + px(pad);
        line.style.margin = '0 ' + px(-pad);
      }
      line.style.backgroundSize = px(box.w) + ' ' + px(box.h);
      line.style.backgroundRepeat = 'no-repeat';
      line.style.backgroundPosition =
        px(box.x - b.x + pad - (parseFloat(line.style.left) || 0)) +
        ' ' +
        px(box.y - b.y - (parseFloat(line.style.top) || 0));
    }
  }
  return owner === n;
}
function analyze(root, anchor) {
  const bounds = rect(root),
    pieces = [],
    bases = new WeakMap();
  // Keep group effects after all child paints are composited. Applying
  // opacity separately to a label and its solid backing changes both.
  const rootStyle = getComputedStyle(root),
    filters = [];
  let opacity = Number(rootStyle.opacity),
    contextClips = [];
  if (!root.matches(surface) && rootStyle.filter !== 'none') filters.push(rootStyle.filter);
  for (
    let n = root.parentElement || root.getRootNode().host;
    n;
    n = n.parentElement || n.getRootNode().host
  ) {
    const cs = getComputedStyle(n);
    opacity *= Number(cs.opacity);
    if (cs.filter !== 'none') filters.push(cs.filter);
    if (n === document.scrollingElement) continue;
    const m = basisOf(n, bases);
    const next = insideMasks([], cs, localSize(rect(n), m, n), m);
    if (next.length) contextClips = next.concat(contextClips);
  }
  let work = 0;
  function add(source, kind, label, b, node, fields, alpha, clips, style, note) {
    if (!node || !b.w || !b.h) return;
    const values = {};
    for (const p of fields.split(' ')) {
      const val = style.getPropertyValue(p);
      if (val) values[p] = val;
    }
    const p = { source, kind, label, b, node, fields: values, alpha, note };
    if (kind === 'rim') p.strokes = sides.map((side) => parseFloat(style['border' + side + 'Width']) || 0);
    if (cropToClips(p, clips)) {
      if (p.b === b && bases.get(source) && kind !== 'pseudo')
        p.face = {
          m: bases.get(source),
          b: localSize(
            b,
            bases.get(source),
            kind === 'type' ? { h: parseFloat(style.fontSize) * 1.19 } : source,
          ),
        };
      pieces.push(p);
      return p;
    }
  }
  function scan(n, alpha = 1, clips = []) {
    if (
      n.nodeType !== 1 ||
      n === host ||
      n.matches('script,style,template,noscript,link,meta,br,wbr,source,title,head')
    )
      return;
    if (++work > 820 || pieces.length > 960) throw Error('Choose a smaller section.');
    const cs = getComputedStyle(n),
      b = rect(n);
    if (n !== root) alpha *= Number(cs.opacity);
    if (
      !alpha ||
      cs.display === 'none' ||
      cs.visibility !== 'visible' ||
      cs.contentVisibility === 'hidden' ||
      ((!b.w || !b.h) && cs.display !== 'contents')
    )
      return;
    // Omit protected content before traversing descendants or reading a
    // control value. A mask can come from CSS as well as input[type=password].
    if (secured(cs) || protectedControl(n))
      return add(
        n,
        'surface',
        'Protected',
        b,
        notice(n, b),
        'width height',
        alpha,
        clips,
        cs,
        'Masked or protected content omitted.',
      );
    const m = basisOf(n, bases),
      local = localSize(b, m, n);
    const mounted = (node) => orient(node, m, b, local);
    if (n.matches(surface)) {
      const names = {
        svg: 'Icon',
        img: 'Image',
        input: 'Field',
        canvas: 'Canvas',
        video: 'Video frame',
        iframe: 'Embedded frame',
      };
      const unknown = n.matches('iframe,object,embed,audio,math,input[type="file"],input[type="image"]');
      const description = unknown
        ? 'Embedded or protected content. Internal paint is unavailable.'
        : n.matches('canvas,video')
          ? 'Single captured frame. Playback and drawing commands are not individual layers.'
          : null;
      return add(
        n,
        'surface',
        names[n.localName] || cap(nameOf(n)),
        b,
        mounted(atomic(n, cs, local)),
        n.localName === 'svg' ? 'width height color fill stroke' : 'width height object-fit border-radius',
        alpha,
        clips,
        cs,
        description,
      );
    }
    const own = (kind, label, fields) =>
      add(n, kind, label, b, mounted(paintBox(cs, local, kind)), fields, alpha, clips, cs);
    const shadows = cs.boxShadow === 'none' ? [] : cs.boxShadow.split(/,(?![^()]*\))/).filter(visibleShadow);
    const shadowLayer = (inset) => {
      const group = shadows.filter((x) => x.includes('inset') === inset);
      if (!group.length) return;
      const v = paintBox(cs, local, 'shadow');
      v.style.boxShadow = group.join(',');
      const note =
        group.length < shadows.length
          ? 'Showing the ' + (inset ? 'inset' : 'outer') + ' shadow. Copy includes the complete box-shadow.'
          : null;
      const p = add(
        n,
        inset ? 'inset' : 'shadow',
        inset ? 'Inset shadow' : 'Shadow',
        b,
        mounted(v),
        'box-shadow',
        alpha,
        clips,
        cs,
        note,
      );
      if (p) p.shadow = group.join(', ');
    };
    shadowLayer(false);
    if (hasFill(cs) && !textFill(cs)) own('fill', 'Fill', 'background-color background-image border-radius');
    shadowLayer(true);
    if (hasBorder(cs)) {
      const outline = hasOutline(cs) ? ' outline outline-offset' : '';
      const image = cs.borderImageSource !== 'none' ? ' border-image' : '';
      const border = cs.border ? 'border' : 'border-top border-right border-bottom border-left';
      own('rim', 'Border', border + ' border-radius' + image + outline);
    }
    clips = insideMasks(clips, cs, local, m);
    const generatedInk = (which, { style, b: frame, node }) => {
      const keys =
        'content width height color background-color background-image border-radius' +
        (hasBorder(style) ? ' border' : '') +
        (style.boxShadow !== 'none' ? ' box-shadow' : '');
      const world = turnBox(m, local, frame);
      add(n, 'pseudo', which, world, orient(node, m, world, frame), keys, alpha, clips, style);
    };
    const order = [];
    const queueGenerated = (which) => {
      const ink = generated(n, which, cs, local);
      if (!ink) return;
      order.push({ ink, which, z: Number(ink.style.zIndex) || 0, order: Number(ink.style.order) || 0 });
    };
    queueGenerated('::before');
    for (const child of n.childNodes) {
      if (child === host || (child.nodeType !== 1 && child.nodeType !== 3)) continue;
      const style = child.nodeType === 1 ? getComputedStyle(child) : null;
      order.push({ child, z: Number(style?.zIndex) || 0, order: Number(style?.order) || 0 });
    }
    // A negative positioned ::after can be the enamel behind a label. It
    // enters the same sibling ordering pass as a real element.
    queueGenerated('::after');
    order.sort((a, b) => a.z - b.z || a.order - b.order);
    for (const { child, ink, which } of order) {
      if (ink) {
        generatedInk(which, ink);
        continue;
      }
      if (child.nodeType === 3) {
        const text = textLines(child, cs, m);
        if (text) {
          const bg = clipLetters(text, n, cs);
          if (
            bg === undefined &&
            !colorVisible(cs.webkitTextFillColor) &&
            cs.textShadow === 'none' &&
            !parseFloat(cs.webkitTextStrokeWidth) &&
            cs.textDecorationLine === 'none'
          )
            continue;
          add(
            n,
            'type',
            'Type',
            text[0],
            text[1],
            'font-family font-size font-weight line-height letter-spacing color' +
              (bg ? ' background-color background-image background-clip -webkit-text-fill-color' : ''),
            alpha,
            clips,
            cs,
          );
        }
      } else scan(child, alpha, clips);
    }
  }
  if (opacity > 0) scan(root, 1, contextClips);
  const parts = hierarchy(root, pieces, anchor);
  const first = parts.find((p) => p.source === root);
  if (first && rootStyle.filter !== 'none') first.fields.filter = rootStyle.filter;
  if (first && rootStyle.opacity !== '1') first.fields.opacity = rootStyle.opacity;
  for (const p of parts) {
    const shell = html('div');
    shell.className = 'slice';
    setSize(shell, p.b);
    shell.append(p.node);
    p.shell = shell;
  }
  return { root, bounds, parts, bases, opacity, filter: filters.join(' ') || 'none' };
}

// Positive Z points toward the viewer. Camera is Rz · Ry · Rx followed by
// perspective. Picking and rules use exactly the matrix used by CSS paint.
const rad = Math.PI / 180;
function camera(ax, ay, az) {
  const a = Math.cos(ax),
    b = Math.sin(ax),
    c = Math.cos(ay),
    d = Math.sin(ay),
    e = Math.cos(az),
    f = Math.sin(az);
  return [
    c * e,
    c * f,
    -d,
    b * d * e - a * f,
    b * d * f + a * e,
    b * c,
    a * d * e + b * f,
    a * d * f - b * e,
    a * c,
  ];
}
function matrix(R, x, y, z, O, s, focal) {
  const [a, b, c, d, e, f, g, h, i] = R;
  const U = (x * a + y * d + z * g) * s,
    V = (x * b + y * e + z * h) * s,
    W = (x * c + y * f + z * i) * s;
  const px = (-c * s) / focal,
    py = (-f * s) / focal,
    pt = 1 - W / focal;
  return [
    s * a + px * O.x,
    s * b + px * O.y,
    0,
    px,
    s * d + py * O.x,
    s * e + py * O.y,
    0,
    py,
    0,
    0,
    1,
    0,
    U + pt * O.x,
    V + pt * O.y,
    0,
    pt,
  ];
}
const home = (b) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, b.x, b.y, 0, 1];
const blend = (a, b, t) => a.map((n, i) => mix(n, b[i], t));
function projectPoint(m, u, v) {
  const w = m[3] * u + m[7] * v + m[15];
  return [(m[0] * u + m[4] * v + m[12]) / w, (m[1] * u + m[5] * v + m[13]) / w];
}
const corners = (b, m) =>
  [
    [0, 0],
    [b.w, 0],
    [b.w, b.h],
    [0, b.h],
  ].map(([x, y]) => projectPoint(m, x, y));
function contained([x, y], q) {
  let signs = 0;
  for (let i = 0; i < 4; i++) {
    const [a, b] = q[i],
      [c, d] = q[(i + 1) % 4];
    signs += Math.sign((c - a) * (y - b) - (d - b) * (x - a));
  }
  return Math.abs(signs) === 4;
}
function extents(pts) {
  const x = pts.map((p) => p[0]),
    y = pts.map((p) => p[1]);
  const l = Math.min(...x),
    r = Math.max(...x),
    t = Math.min(...y),
    b = Math.max(...y);
  return { x: (r + l) * 0.5, y: (t + b) * 0.5, w: Math.max(1, r - l), h: Math.max(1, b - t) };
}
function isLight(c, threshold = 169) {
  if (!c) return false;
  // Resolve modern CSS colors in the browser's sRGB space as well.
  let rgb;
  if (/^rgba?\(/i.test(c)) rgb = c.match(/[\d.]+/g).map(Number);
  else {
    const ctx = html('canvas').getContext('2d');
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    rgb = ctx.getImageData(0, 0, 1, 1).data;
  }
  const [r, g, b] = rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > threshold;
}
function pageTint(n) {
  while (n) {
    const c = getComputedStyle(n).backgroundColor;
    if (colorAlpha(c) > 0.48) return isLight(c);
    n = n.parentElement || n.getRootNode().host;
  }
  const scheme = getComputedStyle(document.documentElement).colorScheme;
  if (
    scheme.includes('dark') &&
    (!scheme.includes('light') || matchMedia('(prefers-color-scheme: dark)').matches)
  )
    return false;
  return true;
}
function foreground(p) {
  return p.kind === 'surface' || p.kind === 'type' || p.symbol;
}
// Place the coatings in paint order. Components keep siblings parallel and
// spread their own coatings locally so a line of links stays a line of links.
function arrange(subject, anchor) {
  const { root, bounds: B, parts } = subject;
  const dense = parts.some((p) => p.bundle);
  const lines = parts.filter((p) => p.kind === 'type');
  const content =
    parts.some((p) => p.kind === 'surface' && p.b.h > 58 && p.b.w > 80) ||
    lines.some(
      (p) => Math.abs(p.b.y + p.b.h / 2 - (lines[0].b.y + lines[0].b.h / 2)) > Math.max(8, p.b.h * 0.65),
    );
  const simple =
    !dense &&
    parts.length <= 10 &&
    (!content || parts.length === 1) &&
    (root.matches(ctrl) || (!root.querySelector(ctrl) && B.h < B.w * 0.68));
  subject.simple = simple;
  subject.paper = pageTint(root.parentElement);
  // A sentence with an inline link or word in bold is one continuous
  // piece of typesetting. Keep each style pickable while sharing a plane.
  const sentences = new Map();
  for (const p of lines) {
    let n = p.source;
    while (n !== root && n.parentElement && ['inline', 'contents'].includes(getComputedStyle(n).display))
      n = n.parentElement;
    if (!sentences.has(n)) sentences.set(n, []);
    sentences.get(n).push(p);
  }
  for (const [block, runs] of sentences)
    if (runs.length > 1) {
      const frame = extents(
        runs.flatMap(({ b }) => [
          [b.x, b.y],
          [b.x + b.w, b.y + b.h],
        ]),
      );
      const line = { block, frame };
      for (const run of runs) run.line = line;
    }
  const labels = lines;
  const mass = (p) => clamp(Math.sqrt(p.b.w * p.b.h), 8, 140);
  subject.white = labels.length
    ? labels.reduce(
        (sum, p) => sum + mass(p) * (isLight(p.fields.color, subject.paper ? 169 : 132) ? 1 : -1),
        0,
      ) > 0
    : !subject.paper;
  if (!simple && !subject.paper && labels.some((p) => isLight(p.fields.color, 132))) subject.white = true;
  for (const p of labels) {
    p.darkOnDark = subject.white && !subject.paper && !isLight(p.fields.color, 114);
    // A pale badge can sit beside dark type. Once it leaves its own
    // backing it needs the same contact shadow as a pale primary label.
    p.pale = subject.paper && isLight(p.fields.color, 169);
  }
  // Treat small inline ::before and ::after glyphs like icons. A
  // generated plate behind an entire control still gets its own level.
  if (simple)
    for (const p of parts) {
      if (p.kind !== 'pseudo' || p.b.w > 64 || p.b.h > 64 || p.b.w > B.w * 0.42) continue;
      p.symbol = lines.some(
        (l) => Math.abs(l.b.y + l.b.h / 2 - p.b.y - p.b.h / 2) < Math.max(l.b.h, p.b.h) * 0.6,
      );
    }
  const station = [0];
  for (let i = 1; i < parts.length; i++) {
    const a = parts[i - 1],
      b = parts[i];
    const same = foreground(a) && foreground(b);
    station.push(
      station.at(-1) + (a.line && a.line === b.line ? 0 : same ? 0.2 : a.kind === 'rim' ? 0.83 : 1),
    );
  }
  const last = station.at(-1),
    spread = clamp(Math.max(B.h * 1.02, B.w * 0.23), 52, 122);
  const total = Math.min(last * spread, Math.max(215, B.w * 0.762), Math.max(280, innerHeight * 0.72));
  const anchorBox = anchor && rect(anchor);
  // Give a lift control its own opening angle inside a taller assembly.
  // Leave a berth for the coatings beneath its former position. Keep large
  // pieces of media on their own plane, independent of this local motion.
  const berth =
    anchorBox && anchor.matches(ctrl) && B.h > B.w * 0.48 && anchorBox.h < B.h * 0.36
      ? clamp(Math.min(anchorBox.h / 60, B.h / 376, anchorBox.w / 170), 0.32, 1.12)
      : 0;
  const offset = anchorBox ? anchorBox.x + anchorBox.w / 2 - B.x - B.w / 2 : 0;
  const opposite =
    anchorBox &&
    anchor.matches(ctrl) &&
    anchorBox.h < B.h * 0.34 &&
    Math.abs(offset) > B.w * 0.16 &&
    parts.some(
      (p) =>
        p.kind === 'surface' &&
        p.b.w > B.w * 0.27 &&
        p.b.h > B.h * 0.47 &&
        (p.b.x + p.b.w / 2 - B.x - B.w / 2) * offset < 0,
    );
  const room = opposite ? clamp((B.h / anchorBox.h - 6) / 3, 0, 1) : 0;
  // A cover, its caption and the backing of a vertical card need room
  // between them. Only use this layout when the artwork genuinely sits
  // above all the type. Keep inline runs together on the middle plane.
  const covers = parts.filter((p) => p.kind === 'surface' && p.b.w > B.w * 0.48 && p.b.h > B.h * 0.32);
  const cover =
    !simple &&
    !dense &&
    !anchor &&
    covers.length === 1 &&
    B.h > B.w * 0.82 &&
    parts.some((p) => p.source === root && p.kind === 'fill') &&
    lines.length &&
    lines.every((p) => p.b.y >= covers[0].b.y + covers[0].b.h - 0.5)
      ? covers[0]
      : null;
  const distance = cover ? clamp(B.h / 360, 0.48, 1.32) : 0;
  for (const [i, p] of parts.entries()) {
    p.rank = last === 0 ? 0 : station[i] / last - 0.5;
    p.dx = p.dy = 0;
    p.fromX = p.b.x - B.x - B.w * 0.5;
    p.fromY = p.b.y - B.y - B.h * 0.5;
    if (simple) {
      p.lift = total * p.rank;
      continue;
    }
    let family = p.line?.block || p.source;
    while (family && family !== root && family.parentElement !== root) family = family.parentElement;
    const group = family || root;
    const local = group.matches(ctrl) && group !== root;
    const front = anchor && anchor !== root && anchor.contains(p.source);
    const first = group === root;
    const steps = { shadow: 0, fill: 1, inset: 1.55, rim: 2, surface: 3, type: 3.24, pseudo: 2.75 };
    const k = steps[p.kind] ?? 2;
    if (dense) {
      // A shared plane preserves the hit box of every grid cell. Elevate only
      // the chosen item, keeping its type inside the reserved row height.
      p.lift = first ? -39 + k * 7 : front ? k * 3.1 : 0;
      continue;
    }
    if (p.line?.block === root) {
      p.lift = 56;
      p.dx = 5;
      p.dy = 0;
      continue;
    }
    const band = rect(group);
    const tall = B.h > B.w * 0.48;
    const midY = (band.y + band.h * 0.5 - B.y - B.h / 2) / B.h;
    const midX = (band.x + band.w * 0.5 - B.x - B.w / 2) / B.w;
    const module = band.h > B.h * 0.32 || (band.w > B.w * 0.7 && band.h > B.h * 0.25);
    const z = first
      ? -102 + 8 * k
      : front
        ? -45 + k * (tall ? 55 : 49) + (k > 2 ? 19 : 0)
        : local
          ? 4 + 6 * k
          : module
            ? 45 + k * 2
            : -10 + 6 * k;
    const lower = anchorBox && band.y >= anchorBox.y;
    const rise = anchor && !lower && !module ? (tall ? -28 : -15) : 0;
    const lead = front && k > 2 ? (tall ? -26 : -29) : 0;
    p.lift = z;
    p.dx = first ? 0 : z * 0.1 + midX * B.w * (tall ? 0.035 : 0.16);
    p.dy = first ? 29 : midY * B.h * (tall ? 0.23 : 0.24) + (lower ? (front ? 49 : 63) : rise) + lead;
    if (cover) {
      if (first) {
        p.dy += 38 * distance;
        p.lift -= 28 * distance;
        p.hinge = 12;
      } else {
        p.lift += (p === cover ? 51 : 75) * distance;
        if (p === cover || p.kind === 'type') p.hinge = -9;
      }
    } else if (opposite) {
      // Side-by-side media and controls. Tip the base toward the eye, so
      // the raised caption and the lower coatings both clear its edges.
      const dir = Math.sign(offset),
        u = clamp(anchorBox.h / 60, 0.48, 1.25);
      if (first) {
        p.dx = dir * mix(52, 39, room) * u;
        p.dy = mix(57, 39, room) * u;
        p.hinge = -25;
        p.lift = (-45 + 8 * k) * u;
      } else if (module && !front) p.dy += 25 * u;
      else {
        p.dx -= dir * 22 * u;
        if (front) {
          p.hinge = k <= 2 ? 27 : 0;
          p.dy += u * (k > 2 ? mix(44, 26, room) : mix(16, 25, room) + Math.max(0, 2 - k) * 19);
        } else p.dy += u * (lower ? mix(41, 56, room) : mix(57, 19, room));
      }
    } else if (berth) {
      if (first) {
        p.dx = -8 * berth;
        p.dy += 99 * berth;
      } else if (front) {
        p.hinge = k <= 2 ? 25 : 0;
        // A short label should not leap as far as a full-size control.
        // Shrink its local stack so it clears the preceding paragraph.
        const height = Math.min(1, berth);
        p.lift *= height;
        p.dy -= lead * (1 - height);
        p.dy += (-7 + Math.max(0, 2 - k) * 27) * berth;
      } else if (lower) p.dy += 32 * berth;
      else if (!module) {
        p.lift -= 18 * berth;
        p.dy -= 15 * berth;
      }
    }
  }
  if (simple)
    for (const p of parts) {
      if ((p.kind !== 'surface' && !p.symbol) || p.b.w > 72) continue;
      const near = lines
        .filter((l) => Math.abs(l.b.y + l.b.h / 2 - p.b.y - p.b.h / 2) < Math.max(p.b.h, l.b.h) * 0.65)
        .map((l) => ({ l, gap: Math.max(p.b.x - l.b.x - l.b.w, l.b.x - p.b.x - p.b.w) }))
        .filter((o) => o.gap >= -0.1)
        .sort((a, b) => a.gap - b.gap)[0];
      if (near) p.neighbor = near;
    }
  return subject;
}
function compute(subject) {
  const { bounds: B, parts, simple } = subject,
    w = innerWidth,
    h = innerHeight;
  const start = { x: B.x + B.w / 2, y: B.y + B.h / 2 };
  const angle = Math.pow(depth, simple ? 0.66 : 0.9);
  const glide = simple ? Math.sin(depth * Math.PI) * depth : 0;
  const pitch = (view.pitch - (simple ? 0 : 14)) * rad * angle;
  const yaw = (view.yaw - glide * 12) * rad * angle,
    roll = (view.roll - glide * 2) * rad * depth;
  const R = camera(pitch, yaw, roll);
  const face = camera(pitch * (1 - 0.34 * depth), yaw * (1 - 0.24 * depth), roll);
  // Let raised lettering tip toward the eye, pivoting about the true centre
  // of its plane. The local matrix also drives picking and annotations.
  function layerMatrix(p, origin, scale, lens) {
    if (!p.hinge && (!simple || !foreground(p))) return matrix(R, p.x, p.y, p.z, origin, scale, lens);
    const cx = p.line ? p.line.frame.x - p.b.x : p.b.w / 2,
      cy = p.line ? p.line.frame.y - p.b.y : p.b.h / 2;
    const m = matrix(R, p.x + cx, p.y + cy, p.z, origin, scale, lens);
    const coating = p.hinge
      ? camera(clamp(pitch + p.hinge * rad * depth, -78 * rad, 78 * rad), yaw, roll)
      : face;
    const local = matrix(coating, 0, 0, 0, origin, scale, lens);
    for (let i = 0; i < 8; i++) m[i] = local[i];
    for (let i = 0; i < 4; i++) m[12 + i] -= m[i] * cx + m[4 + i] * cy;
    return m;
  }
  const focus = Math.max(950, B.w * 3.45, B.h * 3),
    zero = { x: 0, y: 0 };
  const points = [];
  for (const p of parts) {
    const d = simple ? depth ** 0.78 + 0.16 * p.rank * Math.sin(depth * Math.PI) : depth;
    p.z = d * p.lift;
    p.x = p.fromX + p.dx * d;
    p.y = p.fromY + p.dy * d;
  }
  // In a deep orbit a leading icon can pass through the first letter.
  // Slide it along the projected baseline by the minimum distance that
  // keeps the two silhouettes apart. Work before fitting or hit-testing.
  for (const p of parts) {
    if (p.neighbor && depth > 0.001) {
      const { l, gap } = p.neighbor;
      const line = corners(l.b, layerMatrix(l, zero, 1, focus)),
        m = layerMatrix(p, zero, 1, focus);
      const icon = corners(p.b, m);
      const dx = line[1][0] - line[0][0],
        dy = line[1][1] - line[0][1];
      const side = Math.sign(p.b.x - l.b.x) / Math.max(0.1, Math.hypot(dx, dy));
      const a = dx * side,
        b = dy * side;
      const along = ([x, y]) => x * a + y * b;
      const clear = Math.min(...icon.map(along)) - Math.max(...line.map(along));
      const correction = Math.max(0, Math.min(gap, 4) - clear) * ease(clamp(depth * 4, 0, 1));
      const shift = correction * (m[3] * p.b.w * 0.5 + m[7] * p.b.h * 0.5 + m[15]);
      p.x += shift * (a * R[0] + b * R[1]);
      p.y += shift * (a * R[3] + b * R[4]);
      p.z += shift * (a * R[6] + b * R[7]);
    }
    points.push(...corners(p.b, layerMatrix(p, zero, 1, focus)));
  }
  const fit = extents(points),
    pad = Math.min(24, w * 0.049);
  const limit = Math.max(0.008, Math.min((w - 2 * pad) / fit.w, (h - 106) / fit.h));
  const side =
    simple &&
    B.w > w * 0.18 &&
    w / h > 1.22 &&
    (start.x > w * 0.635 || start.x < w * 0.365) &&
    B.w < w * 0.49;
  const central = simple && !side && B.w < w * 0.32 && start.y > h * 0.44 && start.y < h * 0.65;
  const landscape = central && w / h > 1.32;
  const maxS = simple
    ? Math.min(
        side ? (w * 0.542) / fit.w : Infinity,
        landscape ? (h * 0.411) / fit.h : Infinity,
        clamp(1.18 + 265 / B.w, 1.22, 3.1),
      )
    : 1.25;
  const ceiling = Math.max(0.008, Math.min((w - 16) / fit.w, (h - 86) / fit.h));
  const normalScale = Math.min(limit, maxS);
  subject.zoomMax = clamp(ceiling / normalScale, 0.28, 2.6);
  const aim = Math.min(ceiling, normalScale * view.zoom);
  // The apparent silhouette can grow wider midway through a turn. Frame
  // the current hull as well as the destination, keeping a true pickup
  // even when the original component already went outside the viewport.
  const lock = ease(clamp(depth / 0.52, 0, 1)),
    border = 8 * lock;
  const left = border + Math.min(0, B.x) * (1 - lock),
    top = border + Math.min(0, B.y) * (1 - lock);
  const right = w - border + Math.max(0, B.x + B.w - w) * (1 - lock);
  const bottom = h - Math.min(70, h * 0.18) * lock + Math.max(0, B.y + B.h - h) * (1 - lock);
  const s = depth === 0 ? 1 : Math.min(mix(1, aim, depth), (right - left) / fit.w, (bottom - top) / fit.h);

  const x = simple
    ? landscape
      ? clamp(start.x, w * 0.28, w * 0.72)
      : clamp(start.x, w * (side ? 0.24 : central ? 0.445 : 0.37), w * (side ? 0.76 : central ? 0.555 : 0.63))
    : w * 0.5;
  const y = simple ? clamp(start.y + (central ? Math.min(90, h * 0.17) : 0), h * 0.32, h * 0.745) : h * 0.455;
  const edge = Math.min(70, h * 0.18);
  const margin = Math.max(8, Math.min(pad, (w - fit.w * s) / 2));
  const cx = clamp(x, (fit.w * s) / 2 + margin, w - (fit.w * s) / 2 - margin);
  const cy = clamp(y, (fit.h * s) / 2 + Math.min(22, h - fit.h * s - edge), h - (fit.h * s) / 2 - edge);
  const O = { x: mix(start.x, cx - fit.x * s, depth), y: mix(start.y, cy - fit.y * s, depth) };
  if (depth > 0) {
    O.x = clamp(O.x, left + (fit.w / 2 - fit.x) * s, right - (fit.w / 2 + fit.x) * s);
    O.y = clamp(O.y, top + (fit.h / 2 - fit.y) * s, bottom - (fit.h / 2 + fit.y) * s);
  }
  const safeFocus = focus * s;
  for (const p of parts) p.to = layerMatrix(p, O, s, safeFocus);
  subject.screen = { x: O.x + fit.x * s, y: O.y + fit.y * s, w: fit.w * s, h: fit.h * s, side, central };
}
// Chromium underpaints fine SVG strokes inside projective transforms. On
// small glyphs use the tangent plane of the projection at the glyph centre.
// Its origin and local scale stay exact. Hit-testing uses this matrix too.
function tangent(m, b) {
  const u = b.w / 2,
    v = b.h / 2,
    d = m[3] * u + m[7] * v + m[15];
  const [x, y] = projectPoint(m, u, v);
  const a = (m[0] - x * m[3]) / d,
    f = (m[1] - y * m[3]) / d;
  const c = (m[4] - x * m[7]) / d,
    g = (m[5] - y * m[7]) / d;
  return [a, f, 0, 0, c, g, 0, 0, 0, 0, 1, 0, x - u * a - v * c, y - u * f - v * g, 0, 1];
}
function paintPart(p, m, alpha, a) {
  const ink = p.kind === 'type',
    icon = p.kind === 'surface' && p.source.localName === 'svg';
  const small = (ink || icon) && Math.max(p.b.w, p.b.h) < 152;
  if (small) m = tangent(m, p.b);
  p.mat = m;
  p.quad = corners(p.b, m);
  p.opacity = alpha;
  if (p.face) {
    const b = p.face.b;
    p.quad = [
      [0, 0],
      [b.w, 0],
      [b.w, b.h],
      [0, b.h],
    ].map(([u, v]) => {
      const [x, y] = turnPoint(p.face.m, b, u, v);
      return projectPoint(m, x - p.b.x, y - p.b.y);
    });
  }
  // Keep vector type and fine strokes dense on standard-DPI displays.
  const ss =
    depth > 0.001 && !p.bundle && !small && Math.max(p.b.w, p.b.h) < 740
      ? clamp(Math.ceil(3 / devicePixelRatio), 1, p.kind === 'surface' ? 2 : 3)
      : 1;
  if (p.ss !== ss) {
    p.shell.style.width = px(ss * p.b.w);
    p.shell.style.height = px(ss * p.b.h);
    if (p.node.localName === 'svg' && p.node.hasAttribute('viewBox')) {
      p.node.style.width = px(ss * p.b.w);
      p.node.style.height = px(ss * p.b.h);
    } else p.node.style.zoom = ss;
    p.ss = ss;
  }
  const paleInk = ink ? p.pale : scene.white && scene.paper;
  if (ink) {
    if (!p.lines)
      p.lines = [...(p.node.querySelector('span') ? p.node.querySelectorAll('span') : [p.node])].map(
        (el) => ({ el, shadow: el.style.textShadow }),
      );
    for (const line of p.lines) {
      const extra =
        px(ss * 1.1 * a) +
        ' ' +
        px(ss * 5 * a) +
        ' ' +
        px(ss * 6 * a) +
        ' rgba(42,27,17,' +
        a * (paleInk ? 0.39 : 0.17) +
        ')';
      const edge = p.darkOnDark
        ? [
            [0.75, 0],
            [-0.75, 0],
            [0, 0.75],
            [0, -0.75],
          ]
            .map(
              ([dx, dy]) =>
                px(dx * ss * a) +
                ' ' +
                px(dy * ss * a) +
                ' ' +
                px(ss * 0.65 * a) +
                ' rgba(255,255,255,' +
                a * 0.91 +
                ')',
            )
            .join(',') +
          ', 0 0 ' +
          px(ss * 4 * a) +
          ' rgba(235,237,239,' +
          a * 0.7 +
          ')'
        : '0 ' +
          px(ss * 0.8 * a) +
          ' ' +
          px(ss * 1.4 * a) +
          ' rgba(33,24,19,' +
          a * (paleInk ? 0.66 : 0.12) +
          ')';
      const contrast = paleInk ? '0 0 ' + px(ss * 0.85 * a) + ' rgba(25,33,27,' + a * 0.69 + '), ' : '';
      line.el.style.textShadow =
        a > 0.003
          ? contrast + edge + ', ' + extra + (line.shadow && line.shadow !== 'none' ? ', ' + line.shadow : '')
          : line.shadow;
    }
  }
  if (!depth && !travel && !selection) {
    place(p.shell, p.b.x, p.b.y);
    p.shell.style.transform = 'none';
    p.shell.style.willChange = 'auto';
    p.shell.style.filter = '';
    p.shell.style.opacity = alpha;
    return;
  }
  p.shell.style.willChange = small ? 'auto' : 'transform';
  p.shell.style.left = p.shell.style.top = '0px';
  const css = m.slice();
  for (let i = 0; i < 8; i++) css[i] /= ss;
  p.shell.style.transform = 'matrix3d(' + css.join(',') + ')';
  p.shell.style.opacity = alpha;
  const spread = p.kind === 'fill' ? 13 : p.kind === 'rim' ? 8 : p.kind === 'type' ? 6 : 10;
  const offset = ss * spread * a;
  const edge = foreground(p);
  const pale = edge && scene.white && scene.paper;
  const lift = (pale ? 0.43 : edge ? 0.21 : 0.22) * a,
    ambient = (pale ? 0.86 : edge ? 0.11 : 0.12) * a;
  p.shell.style.filter =
    a > 0.003 && !ink && (!icon || paleInk) && p.kind !== 'shadow' && p.kind !== 'inset'
      ? 'drop-shadow(0 ' +
        px(ss * 0.8 * a) +
        ' ' +
        px(ss * 0.55 * a) +
        ' rgba(45,31,20,' +
        ambient +
        ')) drop-shadow(' +
        px(offset * 0.28) +
        ' ' +
        px(offset) +
        ' ' +
        px(offset * 0.87) +
        ' rgba(36,23,15,' +
        lift +
        '))'
      : '';
}
function lightTable(s) {
  const { x, y, w, h, side, central } = s.screen;
  const light = s.paper;
  // Keep unrelated page copy from showing through lifted type. The
  // projected ink may extend above the centre of the card's backdrop.
  let inkTop = Infinity;
  for (const p of s.parts) {
    if (p.kind !== 'type' || !p.quad || p.opacity <= 0.05) continue;
    for (const pt of p.quad) inkTop = Math.min(inkTop, pt[1]);
  }
  const tint = s.white ? (light ? '207,206,203' : '37,38,42') : light ? '247,246,243' : '180,181,184';
  const w0 = Math.max(w * 1.34, Math.min(innerWidth * 0.86, 720), 465);
  const h0 = Math.max(h * 0.85, Math.min(222, innerHeight * 0.45));
  // A solid centre hides the original page ink. Feather the mask along the
  // exposed edge instead of filtering the viewport on every pointer move.
  veil.style.maskComposite = 'add';
  veil.style.background = 'rgb(' + tint + ')';
  veil.style.maskImage =
    selection && mode === 'normal'
      ? 'none'
      : 'radial-gradient(ellipse ' +
        px(w0) +
        ' ' +
        px(h0) +
        ' at ' +
        px(x) +
        ' ' +
        px(y + 16) +
        ',#000 53%,rgba(0,0,0,.99) 58%,rgba(0,0,0,.26) 80%,transparent 99%)';
  if (
    !s.simple &&
    s.bounds.w < innerWidth * 0.95 &&
    s.bounds.h < innerHeight * 0.95 &&
    (!selection || mode !== 'normal')
  ) {
    // Hide the recess around a card even when perspective foreshortens
    // its front edge well above the original bottom corner.
    const B = s.bounds;
    const l = Math.min(B.x - 9, x - w * 0.46),
      r = Math.max(B.x + B.w + 9, x + w * 0.46);
    const t = Math.min(B.y - 9, y - h * 0.41, inkTop - 10),
      b = Math.max(B.y + B.h + 9, y + h * 0.45);
    const ramp = (direction, a, z, d) =>
      'linear-gradient(' +
      direction +
      ',transparent ' +
      px(a - d) +
      ',#000 ' +
      px(a) +
      ',#000 ' +
      px(z) +
      ',transparent ' +
      px(z + d) +
      ')';
    veil.style.maskImage = ramp('to right', l, r, 117) + ',' + ramp('to bottom', t, b, 68);
    veil.style.maskComposite = 'intersect';
  } else if (s.simple && s.white && light && central && (!selection || mode !== 'normal')) {
    // A pale label and a black plate need different amounts of contrast.
    const top = y - h / 2;
    const start = Math.min(top + Math.min(11, h * 0.05), s.bounds.y - 25, inkTop - 29);
    veil.style.background =
      'radial-gradient(ellipse ' +
      px(w * 0.83) +
      ' ' +
      px(Math.max(116, h * 0.64)) +
      ' at ' +
      px(x - w * 0.12) +
      ' ' +
      px(y - h * 0.28) +
      ',#afb6b1 5%,#dde1dd 53%,#f7f7f3 98%)';
    veil.style.maskImage =
      'linear-gradient(180deg,transparent ' +
      px(start) +
      ',#000 ' +
      px(Math.min(start + 30, s.bounds.y - 3, inkTop - 3)) +
      ')';
  } else if (side && (!selection || mode !== 'normal')) {
    const right = x > innerWidth / 2,
      edge = (right ? x : innerWidth - x) - w / 2;
    veil.style.maskImage = `linear-gradient(to ${right ? 'right' : 'left'},
      transparent ${px(edge - 76)}, rgba(0,0,0,.15) ${px(edge - 53)},
      rgba(0,0,0,.88) ${px(edge - 3)}, #000 ${px(edge + 14)})`;
  } else if (
    s.simple &&
    s.paper &&
    !s.white &&
    innerWidth / innerHeight < 1.22 &&
    y > innerHeight * 0.53 &&
    (!selection || mode !== 'normal')
  ) {
    const top = y - h / 2;
    veil.style.maskImage = `linear-gradient(180deg,
      transparent ${px(top - 78)}, rgba(0,0,0,.06) ${px(top - 65)},
      rgba(0,0,0,.25) ${px(top - 55)}, rgba(0,0,0,.72) ${px(top - 39)},
      rgba(0,0,0,.94) ${px(top - 26)}, #000 ${px(top - 14)})`;
  }
  if (selection && depth < 0.5) veil.style.maskImage = 'none';
  veil.style.opacity = ease(clamp(Math.max(depth * 2.56, selection ? isolation : 0), 0, 1));
}
function project() {
  if (!scene) return;
  plane.style.opacity = scene.opacity;
  plane.style.filter = scene.filter;
  compute(scene);
  const a = clamp(Math.max(depth * 1.45, selection ? isolation : 0), 0, 1);
  for (const p of scene.parts) {
    let m = p.to,
      alpha = p.alpha;
    if (travel) {
      const old = p.depart;
      const t = old?.shared
        ? 1 - (1 - travel.t) ** (p.kind === 'type' ? 1.85 : 1.19)
        : ease(clamp((travel.t - 0.05) / 0.95, 0, 1));
      m = blend(old?.mat || home(p.b), p.to, t);
      alpha = mix(old?.opacity ?? 0, p.alpha, t);
      if (old?.shared && old.opacity < 0.1 && p.kind === 'surface' && p.b.w < 64) {
        alpha = mix(old.opacity, p.alpha, ease(clamp((t - 0.23) / 0.4, 0, 1)));
      }
      if (!old?.shared && !travel.maskAtEnd && p.kind === 'type') {
        const point = projectPoint(p.to, p.b.w / 2, p.b.h / 2);
        const near = travel.sharedInk.some(
          (q) => Math.abs(point[1] - q.y) < 130 && Math.abs(point[0] - q.x) < q.w * 0.66 + p.b.w * 0.55,
        );
        if (near) alpha *= ease(clamp((travel.t - 0.74) / 0.23, 0, 1));
      }
    }
    if (selection && isolation > 0) {
      const prev = pinFrom?.get(p);
      if (p === selection) {
        const goal = focusMatrix(p);
        m = blend(prev?.m || m, goal, isolation);
        if (prev) alpha = mix(prev.alpha, alpha, isolation);
      } else {
        // Small nearby glyphs must not read like accents on the isolated type.
        const quiet = selection.kind === 'type' && p.kind === 'surface' && p.b.w < 64;
        alpha = mix(
          prev?.alpha ?? alpha,
          alpha * (quiet ? 0.022 : p.kind === 'rim' ? 0.07 : 0.15),
          quiet ? ease(clamp(isolation * 3.6, 0, 1)) : isolation,
        );
        if (prev) m = blend(prev.m, m, isolation);
      }
    }
    paintPart(p, m, alpha, a * (travel && !p.depart?.shared ? ease(travel.t) : 1));
  }
  if (travel) {
    for (const p of travel.retire) {
      const t = travel.t;
      paintPart(
        p,
        blend(p.depart.mat, home(p.b), t),
        p.depart.opacity * (travel.maskAtEnd ? 1 : 1 - t * t),
        a * (1 - t),
      );
    }
  }
  if (travel && travel.maskAtEnd) {
    const was = veil.style.cssText;
    lightTable(scene);
    travel.matte.style.cssText = veil.style.cssText + ';position:absolute;inset:0;pointer-events:none;';
    veil.style.cssText = was;
    veil.style.opacity = (1 - ease(travel.t)) * travel.maskStrength;
    travel.matte.style.opacity = ease(clamp(travel.t * 1.45, 0, 1));
  } else {
    lightTable(scene);
    if (travel) {
      veil.style.opacity = Number(veil.style.opacity) * ease(travel.t);
      travel.matte.style.opacity = travel.maskStrength * (1 - ease(clamp((travel.t - 0.25) / 0.67, 0, 1)));
    }
  }
  protectLettering();
  updateDock();
  registration(a);
  annotate();
  positionInspector();
}
function focusMatrix(p) {
  const w = innerWidth,
    h = innerHeight,
    compact = mode !== 'normal',
    side = compact && scene.screen.side;
  const pw = inspector.offsetWidth,
    ph = inspector.offsetHeight;
  const wide = !compact && w >= 840;
  const usable = side
    ? Math.min(w - 56, w - 2 * Math.abs(scene.screen.x - w * 0.5) - 44)
    : w - (wide ? pw + 100 : 56);
  const clear = h - (compact ? 142 : wide ? 130 : ph + 140);
  const R = camera(13 * rad, -6 * rad, -4 * rad),
    x = -p.b.w / 2,
    y = -p.b.h / 2;
  const focal = Math.max(1300, p.b.w * 3.4, p.b.h * 3.4);
  const fit = extents(corners(p.b, matrix(R, x, y, 0, { x: 0, y: 0 }, 1, focal)));
  const scale = clamp(Math.min(usable / fit.w, clear / fit.h), 0.025, 2.35);
  const gap = wide ? 32 : 22;
  const centerX = side ? scene.screen.x : wide ? (w - pw - gap) / 2 : w / 2;
  const centerY = compact
    ? Math.max(h * 0.49, scene.screen.y - scene.screen.h * 0.2)
    : wide
      ? (h - 70) / 2
      : (h - ph - 92 - gap) / 2;
  const cx = clamp(centerX, (fit.w * scale) / 2 + 17, w - (fit.w * scale) / 2 - 17);
  const cy = clamp(centerY, (fit.h * scale) / 2 + 16, h - (fit.h * scale) / 2 - 88);
  const O = { x: cx - fit.x * scale, y: cy - fit.y * scale };
  p.panel = wide
    ? { x: cx + (fit.w * scale) / 2 + gap, y: cy - ph / 2 }
    : { x: (w - pw) / 2, y: cy + (fit.h * scale) / 2 + gap };
  return matrix(R, x, y, 0, O, scale, focal * scale);
}
// In projection a fine border can pass directly through the raised type.
// Knock back just the covered section as the lettering travels over it.
function toPlane(m, [x, y]) {
  const a = m[0] - x * m[3],
    b = m[4] - x * m[7],
    c = m[1] - y * m[3],
    d = m[5] - y * m[7];
  const e = x * m[15] - m[12],
    f = y * m[15] - m[13],
    det = a * d - b * c;
  if (Math.abs(det) < 0.00001) return [0, 0];
  return [(d * e - b * f) / det, (a * f - c * e) / det];
}
function protectLettering() {
  if (!scene.simple && scene.parts.length > 45) return;
  for (const rim of scene.parts) {
    if (rim.kind !== 'rim') continue;
    const masks = [];
    if (depth > 0.015) {
      for (const p of scene.parts) {
        if (p.kind !== 'type' && p.node.localName !== 'svg') continue;
        if (!scene.simple && !rim.source.contains(p.source)) continue;
        if (masks.length === 5) break;
        const q = extents(p.quad.map((pt) => toPlane(rim.mat, pt)));
        if (q.x - q.w / 2 > rim.b.w || q.x + q.w / 2 < 0) continue;
        if (Math.min(Math.abs(q.y), Math.abs(q.y - rim.b.h)) > q.h * 0.86 + 6) continue;
        const s = rim.ss || 1;
        masks.push(
          'radial-gradient(ellipse ' +
            px((q.w * 0.72 + 8) * s) +
            ' ' +
            px((q.h * 0.88 + 5) * s) +
            ' at ' +
            px(q.x * s) +
            ' ' +
            px(q.y * s) +
            ',#0001 44%,#000 98%)',
        );
      }
    }
    rim.shell.style.maskImage = masks.join(',') || 'none';
    rim.shell.style.maskComposite = 'intersect';
  }
}
function registration(a) {
  rays.replaceChildren();
  if (!scene.simple || depth < 0.25 || selection || travel) return;
  const { parts } = scene;
  const shell = parts.find((p) => p.kind === 'rim') || parts.find((p) => p.kind === 'fill');
  const base = parts[0];
  if (!shell) return;
  let str = '';
  const join = (start, end) => {
    str += 'M' + end.join(' ') + 'L' + start.join(' ');
  };
  if (shell !== base) {
    for (const x of [0.047, 0.953])
      for (const y of [0.15, 0.85]) {
        join(
          projectPoint(shell.mat, shell.b.w * x, shell.b.h * y),
          projectPoint(base.mat, base.b.w * x, base.b.h * y),
        );
      }
  }
  for (const p of parts) {
    if (p === shell || !foreground(p)) continue;
    const u = p.b.w * 0.5,
      v = p.b.h;
    join(
      projectPoint(p.mat, u, v + 2),
      projectPoint(shell.mat, p.b.x - shell.b.x + u, p.b.y - shell.b.y + v + 2),
    );
  }
  const path = vector('path');
  path.setAttribute('d', str);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', scene.white ? '#fff' : '#76685b');
  path.setAttribute('stroke-width', '1');
  path.setAttribute('stroke-dasharray', '2 3');
  path.setAttribute('opacity', 0.66 * clamp((a - 0.45) / 0.55, 0, 1));
  rays.append(path);
}

// Optional presentation pointer. Because it belongs to the page overlay, a
// normal screen recorder and a browser-only tab capture see the same motion.
function makePointer() {
  const n = vector('svg');
  n.id = 'pointer';
  n.setAttribute('viewBox', '0 0 24 30');
  const a = vector('path');
  a.setAttribute('d', 'M1.6 1.7V23L7.2 17.9L11.5 27.8L16.5 25.45L12.1 15.95H20.1Z');
  for (const [name, val] of Object.entries({
    fill: '#1d1d1d',
    stroke: '#fff',
    'stroke-width': 1.65,
    'stroke-linejoin': 'round',
  }))
    a.setAttribute(name, val);
  n.append(a);
  stage.append(n);
  let last = 0,
    x,
    y,
    raf,
    pressed = false,
    first = true,
    entered = -Infinity;
  abort.signal.addEventListener('abort', () => cancelAnimationFrame(raf), { once: true });
  function redraw(now = performance.now()) {
    if (!stage.classList.contains('present') || x == null) {
      n.style.opacity = 0;
      return;
    }
    const age = now - last,
      opacity = pressed || reduced || !scene ? 1 : clamp((1020 - age) / 280, 0, 1);
    const entrance = pressed || reduced ? 1 : ease(clamp((now - entered) / 90, 0, 1));
    n.style.opacity = opacity * entrance;
    n.style.transform =
      'translate3d(' +
      px(x - 1.6) +
      ',' +
      px(y - 1.7) +
      ',0) scale(' +
      (pressed && !reduced ? 0.84 : 1) +
      ')';
    if (((opacity && scene) || entrance < 1) && !pressed && !reduced) raf = requestAnimationFrame(redraw);
  }
  function event(e) {
    if (e.type === 'pointerleave') x = null;
    else {
      x = e.clientX;
      y = e.clientY;
    }
    if (e.type !== 'pointermove') pressed = e.type === 'pointerdown';
    const now = performance.now();
    const returning = scene && e.type === 'pointermove' && !pressed && now - last > 1020;
    if ((first || returning) && stage.classList.contains('present')) {
      entered = now;
      first = false;
    }
    last = now;
    cancelAnimationFrame(raf);
    redraw();
  }
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointerleave', 'pointercancel'])
    on(stage, type, event, { capture: type !== 'pointerleave' });
  return () => {
    stage.classList.toggle('present');
    cancelAnimationFrame(raf);
    redraw();
  };
}

// The list reuses the tools panel. It refers to the actual projected
// contributions, including each measured source of a collapsed layout band.
let preview, branch;
function highlight(part) {
  if (preview) preview.shell.classList.remove('preview');
  preview = part && !selection ? part : null;
  if (preview) preview.shell.classList.add('preview');
  plane.classList.toggle('browsing', !!preview);
}
function layerTitle(p) {
  if (p.kind === 'type') return p.node.textContent.trim().replace(/\s+/g, ' ').slice(0, 52) || p.label;
  if (p.bundle?.length > 1) {
    const first = p.bundle[0].label,
      last = p.bundle.at(-1).label;
    if (first && last && first !== last) return first.slice(0, 15) + ' … ' + last.slice(0, 15);
  }
  return p.label;
}
function layerDetail(p) {
  const f = p.fields;
  if (p.kind === 'type') return f['font-size'] + ' · ' + f['font-weight'];
  if (p.kind === 'fill') return f['background-image'] !== 'none' ? 'Gradient' : 'Color';
  if (p.kind === 'rim') return f.border?.split(' ').slice(0, 2).join(' ') || 'Edges';
  if (p.kind === 'shadow' || p.kind === 'inset') return summary(p)[1];
  if (p.bundle?.length > 1) return layerTitle(p) === p.label ? '' : p.label;
  return dims(p.b);
}
function specimen(p) {
  const chip = html('i');
  chip.className = 'specimen';
  const kind = p.kind,
    fields = p.fields;
  if (kind === 'type') {
    chip.textContent = 'Aa';
    chip.style.fontWeight = fields['font-weight'];
  } else if (kind === 'fill') {
    chip.style.backgroundColor = fields['background-color'];
    const image = fields['background-image'];
    // Never request a URL to draw a thumbnail.
    if (image && /gradient\(/.test(image) && !/url\(|image-set\(|paint\(/i.test(image))
      chip.style.backgroundImage = image;
    chip.classList.add('sample');
  } else if (kind === 'rim' || kind === 'shadow' || kind === 'inset') {
    chip.classList.add(kind);
  } else chip.append(glyph(p.bundle ? 'stack' : p.kind === 'surface' ? 'surface' : 'enter'));
  return chip;
}
function layerList(parent) {
  hideMenu();
  hideTip();
  shadow.activeElement?.blur();
  if (mode !== 'normal') setMode('normal');
  branch = parent;
  const rows = parent ? parent.bundle : [...scene.parts].reverse();
  menu.className = 'layer-list';
  menu.hidden = false;
  shadow.getElementById('layers')?.setAttribute('aria-expanded', 'true');
  const title = html('header');
  menu.append(title);
  if (parent) button(title, 'All layers  Backspace', 'back', () => layerList());
  title.append(
    textNode('strong', parent ? 'Inspect element' : 'Layers'),
    textNode('span', String(rows.length)),
  );
  button(title, 'Close layer list  L', 'exit', hideMenu);
  for (const item of rows) {
    const p = parent || item;
    const name = parent ? item.label || nameOf(item.source) : layerTitle(p);
    const desc = parent ? '<' + nameOf(item.source) + '>' : layerDetail(p);
    const group = !parent && p.bundle?.length > 1;
    const act = () => {
      if (group) return layerList(p);
      hideMenu();
      if (parent && item.source !== scene.root) drillIn(item.source);
      else selectPiece(p);
    };
    const row = button(menu, (group ? 'Browse ' : parent ? 'Inspect ' : 'Select ') + name, null, act);
    row.className = 'layer-row';
    if (p === selection) row.classList.add('on');
    if (!parent) row.append(specimen(p));
    row.append(textNode('span', name));
    if (desc) row.append(textNode('code', desc));
    if (group || parent) row.append(glyph('next'));
    for (const type of ['pointerenter', 'focus']) row.addEventListener(type, () => highlight(p));
    for (const type of ['pointerleave', 'blur']) row.addEventListener(type, () => highlight(null));
  }
  const anchor = shadow.getElementById('layers');
  const view = scene.screen;
  const room = view.x - view.w / 2,
    far = view.x + view.w / 2;
  let x = anchor?.offsetWidth
    ? rect(anchor).x - menu.offsetWidth / 2 + 16
    : (innerWidth - menu.offsetWidth) / 2;
  if (room > menu.offsetWidth + 40) x = Math.min(x, room - menu.offsetWidth - 20);
  else if (innerWidth - far > menu.offsetWidth + 40) x = Math.max(x, far + 20);
  menu.style.left = px(clamp(x, 9, innerWidth - menu.offsetWidth - 9));
  menu.scrollTop = 0;
}
function toggleLayers() {
  if (!scene) return;
  if (!menu.hidden && menu.classList.contains('layer-list')) hideMenu();
  else layerList();
}

function button(parent, title, icon, act, id) {
  const b = html('button');
  b.title = title;
  b.setAttribute('aria-label', title);
  b.type = 'button';
  if (id) b.id = id;
  if (icon) b.append(glyph(icon));
  b.addEventListener('click', act);
  parent.append(b);
  return b;
}
function divider() {
  const n = html('i');
  n.className = 'divider';
  dock.append(n);
}
let toastTimer;
function message(text) {
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.hidden = false;
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2150);
}
function updateDock() {
  if (!range) return;
  const n = Math.round(depth * 1000);
  range.value = n;
  range.style.setProperty('--amount', n / 10 + '%');
  range.setAttribute('aria-valuetext', Math.round(n / 10) + ' percent');
  const text = Math.round(n / 10) + '%';
  if (percent.textContent !== text) percent.textContent = text;
  if (logo) setMark(logo, depth);
}
// Fade tool changes independently, so measuring cannot halt a camera move.
const fades = new Map();
function stopFade(n) {
  cancelAnimationFrame(fades.get(n));
  fades.delete(n);
  n.style.opacity = n.style.pointerEvents = '';
}
function fadeTool(n, show, ms) {
  stopFade(n);
  if (reduced || !live || (!show && n.hidden)) {
    n.hidden = !show;
    return;
  }
  const start = performance.now();
  n.hidden = false;
  n.style.pointerEvents = show ? '' : 'none';
  const step = (now) => {
    if (!live) return;
    const t = clamp((now - start) / ms, 0, 1);
    n.style.opacity = show ? ease(t) : 1 - ease(t);
    if (t < 1) fades.set(n, requestAnimationFrame(step));
    else {
      stopFade(n);
      n.hidden = !show;
    }
  };
  step(start);
}
let dockFrame;
function dockVisibility(show, instant = false) {
  if (!show && dock.contains(shadow.activeElement)) shadow.activeElement.blur();
  cancelAnimationFrame(dockFrame);
  const enter = show && dock.hidden,
    exit = !show && !dock.hidden;
  const reset = () => {
    dock.hidden = !show;
    dock.style.pointerEvents = dock.style.opacity = dock.style.translate = '';
  };
  if ((!enter && !exit) || instant || reduced || !scene) return reset();
  const start = performance.now(),
    duration = show ? 160 : 112;
  dock.hidden = false;
  dock.style.pointerEvents = show ? '' : 'none';
  const step = (now) => {
    if (!live) return;
    const t = clamp((now - start) / duration, 0, 1);
    const v = show ? 1 - (1 - t) ** 3 : 1 - ease(t);
    dock.style.opacity = v;
    dock.style.translate = '0 ' + px((1 - v) * 5);
    if (t < 1) dockFrame = requestAnimationFrame(step);
    else reset();
  };
  step(start);
}
function bar() {
  if (mode === 'hidden') {
    dockVisibility(false);
    return;
  }
  dockVisibility(true);
  dock.replaceChildren();
  dock.classList.toggle('slim', mode === 'slim');
  dock.classList.toggle('picking', !scene);
  dock.classList.remove('upper');
  range = logo = percent = null;
  if (!scene) {
    const help = html('span');
    help.className = 'hint';
    const tools = button(dock, 'Exploded View · Tools and shortcuts  /', null, toggleMenu, 'brand');
    tools.append(mark(1));
    tools.setAttribute('aria-expanded', 'false');
    help.append('Click to inspect', textNode('kbd', '↑'), 'Parent', textNode('kbd', 'Esc'), 'Exit');
    dock.append(help);
    return;
  }
  logo = mark(depth);
  const brand = button(dock, 'Exploded View · Tools and shortcuts  /', null, toggleMenu, 'brand');
  brand.append(logo);
  {
    const word = textNode('strong', 'Exploded View');
    word.className = 'brandname';
    brand.append(word);
  }
  brand.setAttribute('aria-expanded', String(!menu.hidden));
  if (mode !== 'slim') {
    divider();
    const up = button(dock, 'Expand to parent  ↑', 'up', parent, 'parent');
    const name = textNode('span', nameOf(scene.root));
    name.className = 'name';
    up.prepend(name);
    up.disabled = !parentOf(scene.root);
    const down = button(dock, 'Return to child  ↓', 'down', child, 'back');
    down.disabled = !downPath.length;
    const list = button(dock, 'Layers  L', 'stack', toggleLayers, 'layers');
    list.setAttribute('aria-expanded', String(!menu.hidden && menu.classList.contains('layer-list')));
    list.append(textNode('span', String(scene.parts.length)), ' ');
    divider();
  }
  range = html('input');
  range.type = 'range';
  range.min = '0';
  range.max = '1000';
  range.id = 'depth';
  range.step = '1';
  range.setAttribute('aria-label', 'Separation');
  range.title = 'Separation · Shift + drag anywhere';
  dock.append(range);
  range.addEventListener('input', () => {
    manual();
    depth = range.valueAsNumber / 1000;
    project();
  });
  percent = html('output');
  percent.id = 'amount';
  percent.setAttribute('for', 'depth');
  dock.append(percent);
  if (mode !== 'slim') {
    divider();
    rulerButton = button(dock, 'Measure spacing  M', 'measure', stepMeasure, 'ruler');
    syncRuler();
    button(dock, 'Reset camera  R', 'reset', reset, 'reset');
    playButton = button(
      dock,
      playing ? 'Stop camera  Space' : 'Play a camera move  Space',
      playing ? 'pause' : 'play',
      play,
      'play',
    );
  } else divider();
  button(dock, 'Reassemble and close  Esc', 'exit', dismiss, 'exit');
  updateDock();
}
function setMode(m) {
  mode = m;
  hideMenu();
  hideTip();
  if (selection) showInspector();
  bar();
  project();
}
function toggle() {
  setMode(mode === 'hidden' ? 'normal' : 'hidden');
}
let preSlim = 'normal';
function slim() {
  if (mode !== 'slim') preSlim = mode;
  setMode(mode === 'slim' ? preSlim : 'slim');
}
function hideMenu() {
  highlight(null);
  branch = null;
  menu.hidden = true;
  menu.className = '';
  menu.replaceChildren();
  for (const id of ['brand', 'layers']) shadow.getElementById(id)?.setAttribute('aria-expanded', 'false');
}
function toggleMenu() {
  if (!menu.hidden) return hideMenu();
  hideTip();
  shadow.activeElement?.blur();
  if (mode === 'hidden') setMode('normal');
  menu.hidden = false;
  shadow.getElementById('brand')?.setAttribute('aria-expanded', 'true');
  menu.replaceChildren(textNode('b', 'Exploded View'));
  const add = (title, key, action) => {
    const b = button(menu, title, null, () => {
      hideMenu();
      action();
    });
    b.append(title, textNode('kbd', key));
    return b;
  };
  const note = textNode(
    'small',
    scene
      ? 'Drag to orbit. Scroll to zoom. Click a layer for CSS.'
      : 'Point and click, or Tab through visible controls and press Enter. Use ↑ and ↓ to change levels.',
  );
  menu.append(note, html('hr'));
  if (scene) {
    add('Parent component', '↑', parent).disabled = !parentOf(scene.root);
    add('Previous component', '↓', child).disabled = !downPath.length;
    add('Layers', 'L', toggleLayers);
    add('Next layer', '→', () => cyclePiece(1));
    add('Measure spacing', 'M', stepMeasure);
    add('Next measurement', ']', () => cycleMeasure(1));
    add('Reset camera', 'R', reset);
    menu.append(html('hr'));
    add(playing ? 'Stop camera' : 'Play camera', 'Space', play);
    add('Compact slider', 'D', slim);
    add('Presentation pointer', 'C', pointer);
    add('Save visible tab as PNG', 'S', saveStill);
  }
  add('Hide controls', 'H', toggle);
  menu.append(html('hr'));
  add('Close immediately', '⇧ Esc', finish);
  menu.style.left = px(clamp(dock.getBoundingClientRect().left, 9, innerWidth - menu.offsetWidth - 9));
}
function summary(p) {
  const f = p.fields;
  const radius = f['border-radius'];
  const ink = f['font-family']?.split(',')[0].replace(/['"]/g, '');
  if (p.kind === 'type') return [ink || 'Type', f['font-size'] + ' · ' + f['font-weight']];
  if (p.kind === 'surface') return [p.label, dims(p.b)];
  if (p.kind === 'rim')
    return [p.label, radius && radius !== '0px' ? 'Radius ' + radius : f.border || dims(p.b)];
  if (p.kind === 'shadow' || p.kind === 'inset')
    return [p.label, (p.shadow?.match(/-?[\d.]+px/g) || []).slice(0, 3).join(' ')];
  if (p.kind === 'fill')
    return ['Fill', f['background-image'] !== 'none' ? 'Gradient' : f['background-color']];
  return [p.label, dims(p.b)];
}
let tipFrame;
function hideTip() {
  cancelAnimationFrame(tipFrame);
  tip.hidden = true;
}
function showTip(p, x, y) {
  hideTip();
  if (mode !== 'normal' || !p || selection || travel || tween || drag || !menu.hidden) return;
  const start = performance.now();
  const check = (now) => {
    if (!live || selection || travel || tween || drag || !menu.hidden) return;
    if (now - start < 135) {
      tipFrame = requestAnimationFrame(check);
      return;
    }
    placeTip(p, x, y);
  };
  tipFrame = requestAnimationFrame(check);
}
function placeTip(p, x, y) {
  if (mode !== 'normal' || !p || selection || travel || tween || drag || menu.hidden === false) {
    tip.hidden = true;
    return;
  }
  const [key, desc] = summary(p);
  tip.hidden = false;
  tip.replaceChildren(textNode('b', key), textNode('span', desc));
  const w = tip.offsetWidth,
    h = tip.offsetHeight;
  const badge = !value.hidden && rect(value);
  const blocks = (u, v) =>
    badge &&
    u + w + 6 > badge.x &&
    u < badge.x + badge.w + 6 &&
    v + h + 6 > badge.y &&
    v < badge.y + badge.h + 6;
  for (const [a, b] of [
    [x + 18, y + 19],
    [x + 18, y - h - 18],
    [x - w - 18, y + 19],
    [x - w - 18, y - h - 18],
  ]) {
    const u = clamp(a, 8, innerWidth - w - 8),
      v = clamp(b, 6, innerHeight - h - 68);
    if (blocks(u, v) || (x >= u - 3 && x <= u + w + 3 && y >= v - 3 && y <= v + h + 3)) continue;
    place(tip, u, v);
    return;
  }
  hideTip();
}
const copyStates = new WeakMap();
async function copyCSS(b, text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Legacy fallback on ordinary HTTP pages without Clipboard API access.
    const tmp = html('textarea');
    tmp.style.cssText = 'position:fixed;left:-1000px;top:0;opacity:0';
    tmp.value = text;
    stage.append(tmp);
    const old = shadow.activeElement;
    let ok = false;
    try {
      tmp.focus({ preventScroll: true });
      tmp.select();
      ok = document.execCommand('copy');
    } catch {}
    tmp.remove();
    old?.focus({ preventScroll: true });
    if (!ok) {
      message('Clipboard blocked. Select the CSS to copy it manually.');
      return;
    }
  }
  if (b.isConnected) {
    const state = copyStates.get(b) || { children: [...b.childNodes], aria: b.getAttribute('aria-label') };
    cancelAnimationFrame(state.timer);
    const compact = !!b.closest('.compact');
    if (compact) {
      const check = glyph('check');
      check.style.color = '#adf2b8';
      b.replaceChildren(...state.children.slice(0, -1), check);
    } else if (!b.classList.contains('property'))
      b.replaceChildren(glyph('check'), document.createTextNode('Copied'));
    b.classList.add('copied');
    b.setAttribute('aria-label', 'Copied');
    const start = performance.now();
    const reset = (now) => {
      if (!b.isConnected || !live) return;
      if (now - start < 1100) {
        state.timer = requestAnimationFrame(reset);
        return;
      }
      b.replaceChildren(...state.children);
      b.classList.remove('copied');
      b.setAttribute('aria-label', state.aria);
      copyStates.delete(b);
    };
    state.timer = requestAnimationFrame(reset);
    copyStates.set(b, state);
  }
}
function inspectorFields(p) {
  return Object.entries(p.fields).filter(
    ([k, v]) =>
      v && !(k === 'background-image' && v === 'none') && !(k === 'letter-spacing' && v === 'normal'),
  );
}
function showInspector() {
  const p = selection;
  stopFade(inspector);
  inspector.replaceChildren();
  inspector.hidden = !p;
  if (!p) return;
  inspector.style.opacity = 0;
  inspector.style.pointerEvents = 'none';
  inspector.scrollTop = 0;
  const compact = mode !== 'normal';
  inspector.classList.toggle('compact', compact);
  const pairs = inspectorFields(p);
  if (compact) {
    const first = {
      type: 'font-weight',
      fill: 'border-radius',
      rim: 'border-radius',
      surface: 'width',
      shadow: 'box-shadow',
      inset: 'box-shadow',
    }[p.kind];
    const [k, v] = pairs.find(([k, v]) => k === first && v !== '0px') || pairs[0] || ['width', px(p.b.w)];
    const b = button(inspector, 'Copy ' + k, null, () => copyCSS(b, k + ': ' + v + ';'));
    b.setAttribute('aria-label', 'Copy ' + k + ' ' + v);
    b.append(textNode('span', k), textNode('code', v), glyph('copy'));
    return;
  }
  const title = html('header');
  inspector.append(title);
  title.append(
    textNode('strong', p.label),
    textNode('small', nameOf(p.member || p.source) + ' · ' + dims(p.member ? rect(p.member) : p.b)),
  );
  button(title, 'Back to layers  Backspace', 'exit', () => selectPiece(null));
  for (const [k, v] of pairs) {
    const line = button(inspector, 'Copy ' + k, null, () => copyCSS(line, k + ': ' + v + ';'));
    line.setAttribute('aria-label', 'Copy ' + k + ' ' + v);
    line.className = k.length + v.length > 35 ? 'property long' : 'property';
    line.append(textNode('span', k), textNode('code', v));
  }
  if (p.note) inspector.append(textNode('small', p.note));
  const foot = html('footer');
  inspector.append(foot);
  if ((p.member || p.source) !== scene.root) {
    const drill = button(foot, 'Inspect this element', 'enter', () => drillIn(p.member || p.source));
    drill.append('Inspect');
  } else {
    const next = button(foot, 'Next layer  →', 'next', () => cyclePiece(1));
    next.append('Next layer');
  }
  const all = button(foot, 'Copy all displayed CSS', 'copy', () =>
    copyCSS(all, pairs.map(([k, v]) => k + ': ' + v + ';').join('\n')),
  );
  all.className = 'copy';
  all.append('Copy CSS');
}
function positionInspector() {
  if (!selection || inspector.hidden || !selection.quad) return;
  const q = extents(selection.quad),
    w = inspector.offsetWidth,
    h = inspector.offsetHeight;
  const enter = ease(clamp((isolation - 0.32) / 0.65, 0, 1));
  inspector.style.opacity = enter;
  inspector.style.pointerEvents = enter > 0.4 ? '' : 'none';
  inspector.style.translate = '0 ' + px(8 * (1 - enter));
  let x = q.x - w / 2,
    y = q.y + q.h / 2 + 21;
  if (mode === 'normal' && selection.panel) {
    x = selection.panel.x;
    y = selection.panel.y;
  } else if (y + h > innerHeight - 80 && q.y - q.h * 0.5 - 22 > h + 12) y = q.y - q.h * 0.5 - 22 - h;
  place(
    inspector,
    clamp(x, 10, innerWidth - w - 10),
    clamp(y, 12, innerHeight - h - (mode !== 'hidden' ? 80 : 12)),
  );
}
function cyclePiece(dir) {
  if (!scene) return;
  const list = scene.parts;
  const i = selection ? list.indexOf(selection) : dir === 1 ? -1 : 0;
  selectPiece(list[(i + dir + list.length) % list.length]);
}
function selectPiece(p) {
  stop();
  hideTip();
  hideMenu();
  const from = isolation;
  const next = p === selection ? null : p;
  if (next) {
    if (selection && isolation > 0) {
      pinFrom = new Map(scene.parts.map((q) => [q, { m: q.mat, alpha: q.opacity }]));
    }
    selection = next;
    isolation = 0;
    plane.append(p.shell);
    showInspector();
  } else {
    inspector.hidden = true;
  }
  animateFrames(
    355,
    (t) => {
      isolation = next ? ease(t) : from * (1 - ease(t));
      project();
    },
    () => {
      pinFrom = null;
      if (!next) {
        selection = null;
        isolation = 0;
        plane.replaceChildren(...scene.parts.map((p) => p.shell));
        project();
      }
    },
  );
}
function clearSelection() {
  if (!selection) return;
  if (inspector.contains(shadow.activeElement)) shadow.activeElement.blur();
  selection = null;
  isolation = 0;
  fadeTool(inspector, false, 115);
  plane.replaceChildren(...scene.parts.map((p) => p.shell));
}

// Rules are drawn on the measured element's own plane, then projected. Padding
// comes from the inner border edge. Margin starts at the outer border edge.
// For a gap, report the resolved gap property, not all leftover flex space.
const ruleMemory = new WeakMap();
function spacing(subject) {
  const result = [],
    seen = new Set(),
    seenBoxes = new Set(),
    { root, parts } = subject;
  const push = (source, name, size, b, a, z, touches = []) => {
    if (!Number.isFinite(size) || Math.abs(size) < 0.01) return;
    const key = name + '|' + size + '|' + b.x + '|' + b.y;
    if (seen.has(key)) return;
    seen.add(key);
    const owns = parts.filter((p) => p.source === source);
    const draw =
      owns.find((p) => p.kind === 'rim') ||
      owns.find((p) => p.kind === 'fill') ||
      owns[0] ||
      parts.find((p) => source.contains(p.source)) ||
      parts[0];
    if (!draw) return;
    const turn = basisOf(source, subject.bases);
    const local = ([u, v]) => {
      const [x, y] = turnPoint(turn, b, u, v);
      return [x - draw.b.x, y - draw.b.y];
    };
    const mates = touches.map(
      ({ el, paint }) =>
        paint ||
        parts.find((p) => el.contains(p.source) && ['type', 'surface'].includes(p.kind)) ||
        parts.find((p) => el.contains(p.source)),
    );
    result.push({ source, name, size, draw, start: local(a), end: local(z), mates });
  };
  function box(n) {
    if (seenBoxes.has(n)) return;
    seenBoxes.add(n);
    const cs = getComputedStyle(n),
      m = basisOf(n, subject.bases),
      b = localSize(rect(n), m, n);
    if (b.w < 1 || b.h < 1) return;
    const list = ['left', 'right', 'top', 'bottom'];
    for (const kind of ['padding', 'margin']) {
      for (const side of list) {
        const name = kind + '-' + side,
          size = parseFloat(cs.getPropertyValue(name));
        const border =
          kind === 'padding' ? parseFloat(cs.getPropertyValue('border-' + side + '-width')) || 0 : 0;
        const horizontal = side === 'left' || side === 'right';
        const reverse = side === 'right' || side === 'bottom';
        const d = (reverse ? -1 : 1) * (kind === 'padding' ? 1 : -1);
        const from = reverse ? (horizontal ? b.w : b.h) - border : border;
        const p = (t) => (horizontal ? [t, b.h * 0.5] : [b.w * 0.5, t]);
        push(n, name, size, b, p(from), p(from + d * size));
      }
    }
    if (!/grid|flex/.test(cs.display)) return;
    const position = (world, el) => {
      if (!m) return world;
      const local = localSize(world, m, el),
        inv = m.inverse();
      const dx = world.x + world.w / 2 - b.x - b.w / 2,
        dy = world.y + world.h / 2 - b.y - b.h / 2;
      return {
        ...local,
        x: b.x + b.w / 2 + inv.a * dx + inv.c * dy - local.w / 2,
        y: b.y + b.h / 2 + inv.b * dx + inv.d * dy - local.h / 2,
      };
    };
    // A direct text run is an anonymous flex/grid item, and generated
    // content can participate in layout too. Retain the actual paint for
    // both witnesses, since both may share the same DOM owner.
    const children = [];
    const include = (el, paint, style) => {
      if (style && ['fixed', 'absolute'].includes(style.position)) return;
      const world = paint ? paint.b : rect(el);
      if (world.w <= 0 || world.h <= 0) return;
      const fallback = paint ? { h: parseFloat(paint.fields['font-size']) * 1.19 } : el;
      children.push({ el, paint, style, b: position(world, fallback) });
    };
    let scanned = 0;
    function collect(owner) {
      for (const p of parts) {
        if (p.source !== owner || p.bundle) continue;
        if (p.kind === 'type') include(owner, p, null);
        else if (p.kind === 'pseudo') include(owner, p, getComputedStyle(owner, p.label));
      }
      for (const el of owner.children) {
        if (++scanned > 96 || children.length >= 20) break;
        const style = getComputedStyle(el);
        if (style.display === 'contents') collect(el);
        else if (style.display !== 'none') include(el, null, style);
      }
    }
    collect(n);
    if (children.length < 2) return;
    const vertical = /^(vertical|sideways)/.test(cs.writingMode);
    for (const row of [false, true]) {
      const betweenRows = row !== vertical;
      if (
        cs.display.includes('flex') &&
        cs.flexWrap === 'nowrap' &&
        betweenRows !== cs.flexDirection.startsWith('column')
      )
        continue;
      const name = betweenRows ? 'row-gap' : 'column-gap',
        val = cs.getPropertyValue(name);
      if (!val.endsWith('px') || parseFloat(val) <= 0) continue;
      const size = parseFloat(val);
      let chosen;
      for (let i = 0; i < Math.min(20, children.length); i++) {
        const item = children[i],
          a = item.b;
        for (const next of children.slice(0, 20)) {
          const z = next.b;
          const start = row ? a.y + a.h : a.x + a.w;
          const space = (row ? z.y : z.x) - start;
          if (space < size - 0.6) continue;
          const u = row ? Math.max(a.x, z.x) : Math.max(a.y, z.y);
          const v = row ? Math.min(a.x + a.w, z.x + z.w) : Math.min(a.y + a.h, z.y + z.h);
          if (v <= u) continue;
          const center = (u + v) / 2;
          const extra = parseFloat(item.style?.[row ? 'marginBottom' : 'marginRight']) || 0;
          const pos = (t) => (row ? [center - b.x, t - b.y] : [t - b.x, center - b.y]);
          if (!chosen || chosen.space > space)
            chosen = {
              space,
              first: pos(start + extra),
              last: pos(start + extra + size),
              owners: [item, next],
            };
        }
      }
      if (chosen) push(n, name, size, b, chosen.first, chosen.last, chosen.owners);
    }
  }
  box(root);
  for (const n of root.children) if (seenBoxes.size < 36) box(n);
  for (const p of parts) if (seenBoxes.size < 36) box(p.source);
  // Put a different kind of spacing on each of the first few stops.
  const ordered = [];
  for (const main of ['padding', 'gap', 'margin']) {
    let found = result.find((i) => i.name.includes(main) && i.source === root);
    // On a symmetric control the trailing edge has more clear space away
    // from the lettering and leading icon in the default three-quarter view.
    if (main === 'padding' && subject.simple && found?.name === 'padding-left') {
      found =
        result.find((i) => i.source === root && i.name === 'padding-right' && i.size === found.size) || found;
    }
    if (found) ordered.push(found);
  }
  for (const m of result) if (!ordered.includes(m)) ordered.push(m);
  return ordered;
}
let ruleFrame,
  ruleProgress = 1,
  ruleOut = false;
function traceRule() {
  hideTip();
  cancelAnimationFrame(ruleFrame);
  ruleOut = !measure && !value.hidden;
  if (reduced || (!measure && !ruleOut)) {
    ruleProgress = 1;
    ruleOut = false;
    annotate();
    return;
  }
  const start = performance.now(),
    from = ruleOut ? ruleProgress : 0;
  const step = (now) => {
    if (!live) return;
    const t = clamp((now - start) / (ruleOut ? 125 : 235), 0, 1);
    ruleProgress = ruleOut ? from * (1 - t) : t;
    if (t < 1) ruleFrame = requestAnimationFrame(step);
    else {
      ruleOut = false;
      ruleProgress = 1;
    }
    annotate();
  };
  step(start);
}
function syncRuler() {
  rulerButton?.classList.toggle('on', measure);
  rulerButton?.setAttribute('aria-pressed', String(measure));
}
function stepMeasure() {
  if (!scene) return;
  if (playing) stop();
  if (selection) {
    stop();
    clearSelection();
    measure = false;
    project();
  }
  if (!scene.rules.length) {
    message('No nonzero padding, margins or gaps found.');
    measure = false;
  } else measure = !measure;
  syncRuler();
  traceRule();
}
function cycleMeasure(delta) {
  if (!scene) return;
  if (playing) stop();
  if (!scene.rules.length) return stepMeasure();
  if (selection) {
    stop();
    clearSelection();
    project();
  }
  measure = true;
  syncRuler();
  ruleIndex = (ruleIndex + delta + scene.rules.length) % scene.rules.length;
  const { source, name } = scene.rules[ruleIndex];
  ruleMemory.set(scene.root, { source, name });
  traceRule();
}
function annotate() {
  guides.replaceChildren();
  witnesses.replaceChildren();
  value.hidden = true;
  if ((!measure && !ruleOut) || !scene || selection || travel || closing) return;
  const m = scene.rules[ruleIndex];
  if (!m) return;
  const [x, y] = projectPoint(m.draw.mat, ...m.start),
    [x2, y2] = projectPoint(m.draw.mat, ...m.end);
  const length = Math.hypot(x2 - x, y2 - y);
  if (length < 0.05) return;
  const nx = ((y2 - y) / length) * 5,
    ny = (-(x2 - x) / length) * 5;
  const draw = ease(clamp(ruleProgress * 1.42, 0, 1)),
    reveal = ease(clamp((ruleProgress - 0.27) / 0.73, 0, 1));
  const u = mix(x, x2, draw),
    v = mix(y, y2, draw);
  const ticks =
    'M' +
    (x - nx) +
    ' ' +
    (y - ny) +
    'l' +
    2 * nx +
    ' ' +
    2 * ny +
    'M' +
    x +
    ' ' +
    y +
    'L' +
    u +
    ' ' +
    v +
    'M' +
    (u - nx * draw) +
    ' ' +
    (v - ny * draw) +
    'l' +
    2 * nx * draw +
    ' ' +
    2 * ny * draw;
  for (const [stroke, sw] of [
    ['#ffffffdf', 3.6],
    ['#fa501c', 1.9],
  ]) {
    const line = vector('path');
    line.setAttribute('d', ticks);
    line.setAttribute('stroke', stroke);
    line.setAttribute('stroke-width', sw);
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('opacity', Math.min(1, draw * 4));
    guides.append(line);
  }
  // Extend a gap to its two real painted neighbours, even when the icon,
  // its label and the flex container have moved to three different planes.
  for (const [i, p] of m.mates.entries()) {
    if (!p) continue;
    const [dx, dy] = i ? m.end : m.start;
    const [tx, ty] = projectPoint(p.mat, dx + m.draw.b.x - p.b.x, dy + m.draw.b.y - p.b.y);
    const rule = vector('path');
    rule.setAttribute('d', 'M' + (i ? x2 : x) + ' ' + (i ? y2 : y) + 'L' + tx + ' ' + ty);
    rule.setAttribute('stroke', '#ff6438');
    rule.setAttribute('stroke-dasharray', '2 3');
    rule.setAttribute('stroke-width', '1');
    rule.setAttribute('opacity', draw * 0.83);
    witnesses.append(rule);
  }
  value.hidden = false;
  value.style.opacity = reveal;
  value.style.translate = '0 ' + px(4 * (1 - reveal));
  value.classList.toggle('clean', mode !== 'normal');
  const key = m.name + ':' + m.size + ':' + mode + ':' + ruleIndex + ':' + scene.rules.length;
  if (value.dataset.item !== key) {
    value.replaceChildren();
    const many = mode === 'normal' && scene.rules.length > 1;
    value.classList.toggle('multi', many);
    const holder = many
      ? button(value, 'Next measurement  ]   ·   Previous  [', null, () => cycleMeasure(1), 'next-rule')
      : value;
    holder.append(
      textNode('small', mode === 'normal' ? m.name : m.name.includes('gap') ? 'gap' : m.name.split('-')[0]),
    );
    holder.append(textNode('b', round(m.size) + 'px'));
    if (many) {
      holder.append(textNode('i', ruleIndex + 1 + '/' + scene.rules.length), glyph('next'));
      holder.setAttribute(
        'aria-label',
        m.name +
          ' ' +
          round(m.size) +
          ' pixels. Next measurement. ' +
          (ruleIndex + 1) +
          ' of ' +
          scene.rules.length,
      );
    }
    value.title = m.name + ': ' + round(m.size) + 'px';
    value.dataset.item = key;
  }
  const w = value.offsetWidth,
    h = value.offsetHeight;
  const horiz = Math.abs(x - x2) >= Math.abs(y - y2);
  const right = x2 >= x;
  let sx = horiz ? x2 + (right ? 10 : -w - 10) : x2 + 14;
  let sy =
    y2 - h * 0.5 + (horiz ? clamp(((y2 - y) / Math.max(1, Math.abs(x2 - x))) * (w * 0.48 + 10), -14, 14) : 0);
  if (sx < 6 || sx + w > innerWidth - 6) {
    sx = (x + x2) * 0.5 - w / 2;
    sy = Math.min(y, y2) - h - 11;
  }
  // Favor the side of the mark that leaves nearby lettering readable.
  if (mode === 'normal') {
    const midX = (x + x2) / 2,
      midY = (y + y2) / 2;
    const bounds = extents(m.draw.quad);
    const options = [
      [sx, sy],
      [Math.min(x, x2) - w - 11, midY - h * 0.5],
      [Math.max(x, x2) + 11, midY - h * 0.5],
      [midX - w * 0.5, Math.min(y, y2) - h - 12],
      [midX - w * 0.5, Math.max(y, y2) + 12],
      [midX - w * 0.5, bounds.y - bounds.h / 2 - h - 10],
      [midX - w * 0.5, bounds.y + bounds.h / 2 + 10],
      [midX + 12, midY - h - 12],
      [midX - w - 12, midY + 12],
      [midX + 12, midY + 12],
      [midX - w - 12, midY - h - 12],
    ];
    const obstacles = scene.parts
      .filter((p) => p.kind === 'type' || (p.kind === 'surface' && p.b.w < 82))
      .map((p) => extents(p.quad));
    obstacles.push({ x: midX, y: midY, w: Math.abs(x - x2) + 13, h: Math.abs(y - y2) + 13 });
    let best = Infinity;
    for (const [i, [x0, y0]] of options.entries()) {
      const X = clamp(x0, 8, innerWidth - w - 8),
        Y = clamp(y0, 8, innerHeight - h - 70);
      const distance = Math.hypot(midX - clamp(midX, X, X + w), midY - clamp(midY, Y, Y + h));
      let score =
        2 * i +
        Math.hypot(x0 - X, y0 - Y) +
        0.05 * Math.hypot(X + w * 0.5 - midX, Y + h * 0.5 - midY) +
        Math.max(0, distance - 18);
      for (const o of obstacles) {
        const dx = (w + o.w) * 0.5 + 4 - Math.abs(X + w * 0.5 - o.x),
          dy = (h + o.h) * 0.5 + 4 - Math.abs(Y + h * 0.5 - o.y);
        if (dx > 0 && dy > 0) score += 210 + Math.min(dx, dy) * 4;
      }
      if (score < best) {
        best = score;
        sx = X;
        sy = Y;
      }
    }
    const tx = clamp(midX, sx + 5, sx + w - 5),
      ty = clamp(midY, sy + 5, sy + h - 5);
    if (Math.hypot(tx - midX, ty - midY) > 27) {
      const leader = vector('path');
      leader.setAttribute('d', 'M' + midX + ' ' + midY + 'L' + tx + ' ' + ty);
      leader.setAttribute('stroke', '#f45428');
      leader.setAttribute('stroke-width', '1');
      leader.setAttribute('stroke-dasharray', '2 3');
      leader.setAttribute('opacity', reveal * 0.87);
      witnesses.append(leader);
    }
  }
  // In the clean view align a compact annotation with a shallow dimension.
  // The interactive badge always faces forward to keep its hit target steady.
  const slope = mode !== 'normal' && horiz ? clamp(Math.atan((y2 - y) / (x2 - x)), -0.3, 0.3) : 0;
  const extraY = Math.max(0, (Math.abs(Math.sin(slope)) * w + Math.cos(slope) * h - h) / 2);
  value.style.rotate = slope ? slope + 'rad' : '';
  place(value, clamp(sx, 8, innerWidth - w - 8), clamp(sy, 8 + extraY, innerHeight - h - 64 - extraY));
}

// Native tab pixels only. The request happens on an explicit Save action,
// never when arming, hovering, inspecting, or animating the page.
let saving = false;
async function saveStill() {
  if (!scene || saving || closing || document.visibilityState !== 'visible') return;
  if (drag || travel) {
    message('Finish the move before saving.');
    return;
  }
  saving = true;
  const subject = scene;
  if (playing) {
    stop();
    bar();
    project();
  }
  hideMenu();
  hideTip();
  toast.hidden = true;
  stage.classList.add('capturing');
  annotate();
  const painted = () => new Promise((r) => requestAnimationFrame(r));
  try {
    await painted();
    await painted();
    if (!live || closing || scene !== subject || document.visibilityState !== 'visible') return;
    const shot = await chrome.runtime.sendMessage({ kind: 'save-visible-png' });
    if (!live || closing || scene !== subject || document.visibilityState !== 'visible') return;
    if (!shot?.png?.startsWith('data:image/png;base64,')) {
      message('Could not capture this tab. Keep it in front and try again.');
      return;
    }
    const binary = atob(shot.png.split(',')[1]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const header = new DataView(bytes.buffer);
    const url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
    const link = html('a');
    link.download = 'exploded-view.png';
    link.href = url;
    link.hidden = true;
    try {
      shadow.append(link);
      link.click();
      message('PNG requested · ' + header.getUint32(16) + ' × ' + header.getUint32(20));
    } finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
  } catch {
    if (live) message('Capture unavailable. Check Chrome’s download settings and try again.');
  } finally {
    saving = false;
    stage.classList.remove('capturing');
    if (live) annotate();
  }
}

const host = html('div');
host.setAttribute('popover', 'manual');
host.setAttribute('aria-label', 'Exploded View');
host.style.cssText =
  'all:initial!important;display:block!important;position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;z-index:2147483647!important;pointer-events:none!important;overflow:visible!important;';
const shadow = host.attachShadow({ mode: 'closed' });
const style = el('ev-style', 'style', shadow);
style.textContent = css;
const stage = el('stage', 'div', shadow);
const veil = el('veil'),
  rays = vector('svg');
rays.id = 'rays';
stage.append(rays);
const witnesses = vector('svg');
witnesses.id = 'witnesses';
stage.append(witnesses);
const plane = el('plane'),
  guides = vector('svg');
guides.id = 'guides';
stage.append(guides);
const aim = el('aim'),
  tag = el('tag'),
  value = el('value'),
  tip = el('tip'),
  dock = el('dock'),
  menu = el('menu'),
  inspector = el('inspector'),
  toast = el('toast');
plane.setAttribute('aria-hidden', 'true');
rays.setAttribute('aria-hidden', 'true');
guides.setAttribute('aria-hidden', 'true');
dock.setAttribute('role', 'toolbar');
dock.setAttribute('aria-label', 'Exploded View');
toast.setAttribute('role', 'status');
inspector.setAttribute('aria-label', 'CSS for selected layer');
for (const n of [aim, tag, value, tip, menu, inspector, toast]) n.hidden = true;
let originalFocus = document.activeElement;
while (originalFocus?.shadowRoot?.activeElement) originalFocus = originalFocus.shadowRoot.activeElement;
// Only descendants of the current modal are interactive. An unrelated
// top-layer popover could look armed yet let an action in the modal fire.
const currentModal =
  document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('dialog:modal') ||
  document.querySelector('dialog:modal');
// A manual popover outside an existing light-dismiss popover can close the
// very menu being inspected. Mount inside the open native popup if present.
const floating = [...(currentModal || document).querySelectorAll(':popover-open')]
  .reverse()
  .find((n) => n.popover === 'auto' || n.popover === 'hint');
const mount = floating || currentModal || document.documentElement;
mount.append(host);
try {
  host.showPopover();
} catch {}
if (originalFocus?.matches('iframe,frame')) {
  stage.tabIndex = -1;
  stage.style.outline = 'none';
  stage.focus({ preventScroll: true });
}
const abort = new AbortController();
const on = (n, t, f, opts = {}) => n.addEventListener(t, f, { ...opts, signal: abort.signal });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const initial = () => ({ pitch: 49, yaw: -15, roll: -10, zoom: 1 });
let live = true,
  scene,
  mask,
  focusNode,
  under,
  range,
  logo,
  percent,
  rulerButton,
  playButton;
let drag,
  tween,
  downPath = [],
  travel,
  selection,
  pinFrom,
  isolation = 0,
  playing = false,
  closing = false;
let mode = 'normal',
  measure = false,
  ruleIndex = 0,
  depth = 0,
  view = initial(),
  pickPoint,
  lockedPick,
  resizeFrame,
  keyboardPick = false;
const pointer = makePointer();
function finish() {
  if (!live) return;
  live = false;
  cancelAnimationFrame(ruleFrame);
  cancelAnimationFrame(dockFrame);
  cancelAnimationFrame(tween);
  cancelAnimationFrame(resizeFrame);
  cancelAnimationFrame(tipFrame);
  clearTimeout(toastTimer);
  abort.abort();
  mask?.cancel();
  const owned = document.activeElement === host;
  for (const id of fades.values()) cancelAnimationFrame(id);
  fades.clear();
  host.remove();
  delete globalThis[instance];
  if (
    (owned || document.activeElement === document.body) &&
    originalFocus?.isConnected &&
    originalFocus !== document.body
  )
    originalFocus.focus({ preventScroll: true });
}
globalThis[instance] = finish;
function endTravel() {
  if (!travel) return;
  travel.matte?.remove();
  plane.replaceChildren(...scene.parts.map((p) => p.shell));
  for (const p of travel.retire) p.shell.remove();
  for (const p of scene.parts) delete p.depart;
  if (travel.maskAtEnd) {
    mask?.cancel();
    mask = hideSource(scene.root);
  }
  travel = null;
}
function stop() {
  cancelAnimationFrame(tween);
  tween = null;
  pinFrom = null;
  endTravel();
  if (playing) {
    measure = playing.prior;
    playing = false;
    syncRuler();
    annotate();
    if (playButton) {
      playButton.replaceChildren(glyph('play'));
      playButton.title = 'Play a camera move  Space';
      playButton.setAttribute('aria-label', playButton.title);
    }
  }
}
function manual() {
  stop();
  clearSelection();
  hideMenu();
  hideTip();
}
function animateFrames(duration, step, done) {
  if (reduced || !duration) {
    step(1);
    done?.();
    return;
  }
  const t0 = performance.now();
  function update(now) {
    if (!live) return;
    if (scene && !scene.root.isConnected) {
      finish();
      return;
    }
    // Fractional refresh times can miss the end by a few ULPs. Commit that
    // final sample at home instead of painting an epsilon-scale transform.
    const u = now - t0 >= duration - 0.001 ? 1 : clamp((now - t0) / duration, 0, 1);
    step(u);
    if (u < 1) tween = requestAnimationFrame(update);
    else {
      tween = null;
      done?.();
    }
  }
  tween = requestAnimationFrame(update);
}
function release(t) {
  const u = t < 0.05 ? 0.05 * (t / 0.05) ** 1.24 : t;
  return 1 - (1 - u) ** 3.25;
}
function reveal(from, duration = 1380) {
  if (from >= 1) {
    project();
    return;
  }
  animateFrames(duration, (t) => {
    depth = mix(from, 1, release(t));
    project();
  });
}
function dismiss() {
  if (!scene || depth < 0.001 || closing) return finish();
  closing = true;
  stop();
  dockVisibility(false);
  hideMenu();
  tip.hidden = inspector.hidden = toast.hidden = true;
  measure = false;
  const d = depth,
    iso = isolation;
  animateFrames(
    stage.classList.contains('present') ? 1350 : 660,
    (t) => {
      const phase = t * t * (1.43 - 0.43 * t);
      depth = d * (1 - phase);
      isolation = iso * (1 - ease(clamp(t * 3, 0, 1)));
      project();
    },
    finish,
  );
}
function reset() {
  if (!scene) return;
  manual();
  const old = { ...view },
    d = depth;
  animateFrames(540, (t) => {
    const u = ease(t);
    for (const [key, v] of Object.entries(initial())) view[key] = mix(old[key], v, u);
    depth = mix(d, 1, u);
    project();
  });
}
function play() {
  if (!scene) return;
  if (playing) {
    stop();
    bar();
    return;
  }
  if (reduced) {
    message('Camera playback is off while reduced motion is enabled.');
    return;
  }
  manual();
  playing = { prior: measure };
  bar();
  const old = { ...view },
    d = depth,
    prior = measure;
  animateFrames(
    5730,
    (t) => {
      const f = t * 5.73;
      if (f <= 0.67) {
        const u = ease(f / 0.67);
        depth = d * (1 - u);
        for (const [key, v] of Object.entries(initial())) view[key] = mix(old[key], v, u);
      } else {
        view = initial();
        depth = release(clamp((f - 0.78) / 1.42, 0, 1));
        const ride = ease(clamp((f - 2.36) / 1.67, 0, 1)) * (1 - ease(clamp((f - 4.1) / 1.63, 0, 1)));
        view.yaw += ride * 27;
        view.pitch -= ride * 14;
        view.roll += ride * 7;
      }
      const next = prior || (f > 2.17 && f < 4.2 && !!scene.rules.length);
      if (measure !== next) {
        measure = next;
        syncRuler();
        traceRule();
      }
      project();
    },
    () => {
      measure = prior;
      playing = false;
      bar();
      project();
    },
  );
}
function aimAt(n, x, y) {
  const landing = n && aim.hidden;
  focusNode = n;
  aim.hidden = tag.hidden = !n;
  if (!n) {
    stopFade(aim);
    stopFade(tag);
  }
  if (landing && stage.classList.contains('present')) {
    fadeTool(aim, true, 90);
    fadeTool(tag, true, 105);
  }
  if (!n) return;
  const b = rect(n),
    m = basisOf(n),
    local = localSize(b, m, n);
  if (!dock.hidden && !scene && menu.hidden && innerHeight > 190) {
    // The picker hint should never sit over a sticky checkout bar or a
    // navigation item. Move it only when the current position is in the way.
    const d = rect(dock);
    const small = b.h < innerHeight * 0.47;
    const blocks =
      small && b.x < d.x + d.w + 4 && b.x + b.w > d.x - 4 && b.y < d.y + d.h + 4 && b.y + b.h > d.y - 4;
    const over = x >= d.x && x <= d.x + d.w && y >= d.y && y <= d.y + d.h;
    if (blocks || over) dock.classList.toggle('upper');
  }
  place(aim, local.x, local.y, local.w, local.h);
  aim.style.transform = m ? cssBasis(m) : 'none';
  aim.style.borderRadius = getComputedStyle(n).borderRadius;
  tag.replaceChildren(textNode('b', nameOf(n)), textNode('span', dims(b)));
  const py = b.y > 48 ? b.y - 33 : b.y + b.h + 40 < innerHeight ? b.y + b.h + 10 : y + 22;
  place(
    tag,
    clamp(x - tag.offsetWidth * 0.42, 7, innerWidth - tag.offsetWidth - 8),
    clamp(py, 6, innerHeight - 41),
  );
}
function pick(x, y) {
  keyboardPick = false;
  tag.removeAttribute('aria-live');
  pickPoint = { x, y };
  if (lockedPick && Math.hypot(x - lockedPick.x, y - lockedPick.y) <= 6) return;
  lockedPick = null;
  stage.style.pointerEvents = 'none';
  let candidate = document.elementFromPoint(x, y);
  while (candidate?.shadowRoot) {
    const inner = candidate.shadowRoot.elementFromPoint(x, y);
    if (!inner || candidate === inner) break;
    candidate = inner;
  }
  const n = prefer(candidate);
  stage.style.pointerEvents = '';
  if (n !== under || downPath.length) {
    downPath = [];
    under = n;
  }
  aimAt(n, x, y);
}
// Let Tab scan controls currently on screen without scrolling the underlying
// document, focusing a live field or activating a page's keyboard shortcut.
function previewControl(n) {
  if (!n?.matches?.(ctrl) || n.disabled || n.closest('[inert]') || n.contains(host)) return false;
  const b = rect(n);
  if (!b.w || !b.h || b.x + b.w <= 0 || b.y + b.h <= 0 || b.x >= innerWidth || b.y >= innerHeight)
    return false;
  const x = (Math.max(0, b.x) + Math.min(innerWidth, b.x + b.w)) / 2,
    y = (Math.max(0, b.y) + Math.min(innerHeight, b.y + b.h)) / 2;
  stage.style.pointerEvents = 'none';
  let target = document.elementFromPoint(x, y);
  while (target?.shadowRoot) {
    const child = target.shadowRoot.elementFromPoint(x, y);
    if (!child || target === child) break;
    target = child;
  }
  stage.style.pointerEvents = '';
  if (!target || !n.contains(target) || prefer(n) !== n) return false;
  keyboardPick = true;
  lockedPick = null;
  downPath = [];
  under = n;
  pickPoint = { x, y };
  tag.setAttribute('aria-live', 'polite');
  aimAt(n, x, y);
  return true;
}
function tabPicker(step) {
  const list = [...(currentModal || document).querySelectorAll(ctrl)];
  let i = list.indexOf(under);
  if (i < 0 && step < 0) i = 0;
  for (let count = 0; count < list.length; count++) {
    i = (i + step + list.length) % list.length;
    if (previewControl(list[i])) return;
  }
  message('No visible controls. Point at an element to inspect it.');
}
function hideSource(n) {
  // A cancellable animation does not overwrite inline styles, layout, DOM
  // hierarchy, element listeners, or form state. Canceling reveals live paint.
  const a = n.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: 'both' });
  if (getComputedStyle(n).opacity === '0') return a;
  // Author-important opacity beats keyframes. Only in this case, patch two
  // inline declarations temporarily and restore the original priorities.
  a.cancel();
  const hadStyle = n.hasAttribute('style');
  const props = ['transition-property', 'opacity'].map((k) => [
    k,
    n.style.getPropertyValue(k),
    n.style.getPropertyPriority(k),
  ]);
  n.style.setProperty('transition-property', 'none', 'important');
  n.style.setProperty('opacity', '0', 'important');
  return {
    cancel() {
      for (const [k, v, priority] of props.reverse()) {
        const expected = k === 'opacity' ? '0' : 'none';
        if (n.style.getPropertyValue(k) === expected && n.style.getPropertyPriority(k) === 'important') {
          if (v) n.style.setProperty(k, v, priority);
          else n.style.removeProperty(k);
        }
        if (k === 'opacity') void getComputedStyle(n).opacity;
      }
      if (!hadStyle && n.style.length === 0) n.removeAttribute('style');
    },
  };
}
function open(n, resize = false) {
  if (!n || !n.isConnected || n.contains(host) || closing) {
    if (resize) finish();
    return;
  }
  if (!n.getClientRects().length || getComputedStyle(n).visibility === 'hidden') {
    if (resize) finish();
    else message('This part is no longer visible. Pick again.');
    return false;
  }
  const previous = scene;
  manual();
  mask?.cancel();
  mask = null;
  let next;
  try {
    const anchor = resize ? previous?.anchor : n.contains(previous?.root || null) ? previous?.root : null;
    next = arrange(analyze(n, anchor), anchor);
    next.anchor = anchor;
    next.rules = spacing(next);
  } catch {
    if (previous) mask = hideSource(previous.root);
    message('This element could not be separated. Try a smaller component.');
    return false;
  }
  if (!next.parts.length) {
    if (previous) mask = hideSource(previous.root);
    message('No visible paint. Try the parent with ↑.');
    return false;
  }
  scene = next;
  watchSelection(n);
  stopFade(aim);
  aim.hidden = tip.hidden = menu.hidden = true;
  const remembered = ruleMemory.get(n);
  ruleIndex = Math.max(
    0,
    scene.rules.findIndex((r) => r.name === remembered?.name && remembered?.source === r.source),
  );
  if (!previous && !tag.hidden && stage.classList.contains('present')) fadeTool(tag, false, 140);
  else tag.hidden = true;
  if (!scene.rules.length) measure = false;
  stage.style.cursor = 'grab';
  if (!previous || resize) {
    plane.replaceChildren(...scene.parts.map((p) => p.shell));
    mask = hideSource(n);
    if (!resize) depth = 0;
    bar();
    project();
    if (!resize) reveal(0);
    return true;
  }
  const inbound = previous.root.contains(n);
  mask = hideSource(inbound ? previous.root : n);
  const old = new Set(previous.parts);
  for (const p of scene.parts) {
    const same = [...old].find((q) => q.source === p.source && q.kind === p.kind);
    if (same) {
      p.depart = { mat: same.mat, opacity: same.opacity, shared: true };
      old.delete(same);
    } else {
      p.depart = { mat: home(p.b), opacity: inbound ? 0 : p.alpha };
    }
  }
  const retire = [...old];
  for (const p of retire) p.depart = { mat: p.mat, opacity: p.opacity };
  // On the way out, the new siblings start exactly behind the current mask.
  // On the way in, the retiring siblings pass behind the destination mask.
  const matte = html('div');
  matte.style.cssText = veil.style.cssText;
  matte.style.cssText += ';position:absolute;inset:0;pointer-events:none;';
  travel = { retire, matte, maskAtEnd: inbound, maskStrength: Number(veil.style.opacity), t: 0 };
  const shared = next.parts.filter((p) => p.depart.shared),
    entering = next.parts.filter((p) => !p.depart.shared);
  travel.sharedInk = shared.filter((p) => p.kind === 'type').map((p) => extents(corners(p.b, p.depart.mat)));
  plane.replaceChildren(
    ...retire.map((p) => p.shell),
    ...entering.map((p) => p.shell),
    matte,
    ...shared.map((p) => p.shell),
  );
  depth = 1;
  bar();
  project();
  animateFrames(
    1250,
    (t) => {
      travel.t = ease(1 - (1 - t) ** 1.65);
      project();
    },
    () => {
      endTravel();
      project();
    },
  );
  return true;
}
function parentOf(n) {
  if (!n) return;
  let a = n.parentElement;
  while (a && getComputedStyle(a).display === 'contents') a = a.parentElement;
  while (
    a &&
    a.children.length === 1 &&
    !a.matches('article,section,main,nav,form,header,footer,li,button,a')
  ) {
    const b = rect(a),
      r = rect(n);
    if (
      Math.abs(b.w - r.w) > 2 ||
      Math.abs(b.h - r.h) > 2 ||
      colorVisible(getComputedStyle(a).backgroundColor)
    )
      break;
    a = a.parentElement;
    while (a && getComputedStyle(a).display === 'contents') a = a.parentElement;
  }
  if (a && a !== document.body && a !== document.documentElement && !a.contains(host)) return a;
}
function parent() {
  const n = scene?.root || focusNode;
  const a = parentOf(n);
  if (!a) {
    if (n) message('At the outermost component.');
    return;
  }
  downPath.push(n);
  if (scene) {
    if (!open(a)) downPath.pop();
  } else {
    lockedPick = pickPoint;
    aimAt(a, rect(a).x, rect(a).y);
  }
}
function child() {
  const n = downPath.pop();
  if (!n) return;
  if (scene) open(n);
  else {
    lockedPick = pickPoint;
    aimAt(n, rect(n).x, rect(n).y);
  }
}
function drillIn(n) {
  if (!n?.isConnected || n === scene.root) return;
  downPath = [];
  open(n);
}
// An outlined plane can sit over another face. Hit the stroke itself
// or look through its centre to the visible paint on the other side.
function onEdge(x, y, p) {
  const q = p.quad,
    b = p.face?.b || p.b;
  return q.some(([a, c], i) => {
    const [u, v] = q[(i + 1) % 4],
      other = q[(i + 3) % 4];
    const distance =
      Math.abs((x - a) * (v - c) - (y - c) * (u - a)) / Math.max(0.01, Math.hypot(u - a, v - c));
    const density = Math.hypot(a - other[0], c - other[1]) / Math.max(1, i % 2 ? b.w : b.h);
    return distance <= Math.max(3, (p.strokes?.[i] || 1) * density + 1.25);
  });
}
function hit(x, y) {
  let hollow;
  for (let i = scene.parts.length - 1; i >= 0; i--) {
    const p = scene.parts[i];
    if (!p.quad || !contained([x, y], p.quad) || (p.bundle && !memberOf(p, x, y))) continue;
    if ((p.kind === 'rim' || p.kind === 'inset') && !onEdge(x, y, p)) {
      hollow ??= p;
      continue;
    }
    if (hollow && p.kind === 'shadow') return hollow;
    return p;
  }
  return hollow;
}
function chromeUI(n) {
  return dock.contains(n) || value.contains(n) || menu.contains(n) || inspector.contains(n);
}
function move(e) {
  if (closing) return;
  const { clientX: x, clientY: y } = e;
  if (chromeUI(e.target) && !drag) {
    hideTip();
    return;
  }
  if (!scene) {
    pick(x, y);
    return;
  }
  if (drag) {
    const dx = x - drag.x,
      dy = y - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 3 && !drag.moved) {
      drag.moved = true;
      manual();
    }
    if (!drag.moved) return;
    if (drag.shift) depth = clamp(drag.depth + dx / Math.min(300, innerWidth * 0.55), 0, 1);
    else {
      view.yaw = clamp(drag.yaw + dx * 0.4, -67, 67);
      view.pitch = clamp(drag.pitch - dy * 0.4, -52, 73);
    }
    project();
    return;
  }
  showTip(hit(x, y), x, y);
}
on(stage, 'pointermove', move);
on(stage, 'pointerleave', hideTip);
on(stage, 'pointerdown', (e) => {
  if (chromeUI(e.target) || closing) return;
  e.preventDefault();
  if (!menu.hidden) {
    hideMenu();
    return;
  }
  if (!scene) {
    if (!focusNode || keyboardPick) pick(e.clientX, e.clientY);
    return;
  }
  if (e.button !== 0) return;
  stage.setPointerCapture(e.pointerId);
  hideTip();
  drag = { ...view, x: e.clientX, y: e.clientY, depth, shift: e.shiftKey };
  stage.style.cursor = drag.shift ? 'ew-resize' : 'grabbing';
});
on(stage, 'pointerup', (e) => {
  if (!drag) return;
  const click = !drag.moved;
  drag = null;
  stage.style.cursor = 'grab';
  if (click && !closing && e.button === 0) {
    const p = hit(e.clientX, e.clientY);
    if (selection) selectPiece(null);
    else if (p) {
      if (p.bundle) {
        p.member = memberOf(p, e.clientX, e.clientY);
        p.fields = layoutFields(p.member || p.source);
      }
      selectPiece(p);
    }
  }
});
on(stage, 'pointercancel', () => {
  drag = null;
  stage.style.cursor = scene ? 'grab' : 'crosshair';
});
on(stage, 'click', (e) => {
  if (chromeUI(e.target)) return;
  e.stopPropagation();
  e.preventDefault();
  if (!scene && focusNode && !closing) open(focusNode);
});
on(
  stage,
  'wheel',
  (e) => {
    if (e.ctrlKey) return;
    if (menu.contains(e.target) || inspector.contains(e.target)) {
      for (let n = e.target; n && n !== stage; n = n.parentElement) {
        if (n.scrollHeight > n.clientHeight && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return;
      }
      e.preventDefault();
      return;
    }
    e.preventDefault();
    if (!scene || closing) return;
    manual();
    // Keep the virtual wheel at the same stop as the visible assembly, so
    // the first tick in the opposite direction always has an effect.
    view.zoom = clamp(
      Math.min(view.zoom, scene.zoomMax) * Math.exp(-e.deltaY * 0.00115),
      0.28,
      scene.zoomMax,
    );
    project();
  },
  { passive: false },
);
for (const event of [
  'click',
  'pointerdown',
  'pointerup',
  'mousedown',
  'mouseup',
  'dblclick',
  'auxclick',
  'wheel',
  'contextmenu',
]) {
  on(shadow, event, (e) => {
    e.stopPropagation();
    if (['contextmenu', 'auxclick'].includes(event)) e.preventDefault();
  });
}
// Preserve native activation inside the shadow tree while preventing a
// key release from also triggering a document's shortcut or submit handler.
const overlayKey = (e) =>
  e.isTrusted && !e.isComposing && (e.key === 'Enter' || (!e.metaKey && !e.ctrlKey && !e.altKey));
for (const type of ['keypress', 'keyup'])
  on(
    window,
    type,
    (e) => {
      if (overlayKey(e)) e.stopImmediatePropagation();
    },
    { capture: true },
  );
on(
  window,
  'beforeinput',
  (e) => {
    if (e.isTrusted && e.cancelable) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  },
  { capture: true },
);
// IME updates are not all cancelable. Return control to the live editor.
on(window, 'compositionstart', finish, { capture: true });
on(
  window,
  'keydown',
  (e) => {
    if (!overlayKey(e)) return;
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey || e.altKey)) {
      e.stopImmediatePropagation();
      e.preventDefault();
      return;
    }
    const k = e.key.toLowerCase();
    if (closing && k !== 'escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    const focused = shadow.activeElement;
    if (k === 'tab') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!scene && menu.hidden) {
        tabPicker(e.shiftKey ? -1 : 1);
        return;
      }
      const controls = [
        ...shadow.querySelectorAll(
          menu.hidden ? '#dock button,#dock input,#inspector button,#value button' : '#menu button',
        ),
      ].filter((n) => !n.disabled && n.offsetWidth && n.offsetHeight);
      if (controls.length) {
        const i = controls.indexOf(focused);
        const next =
          controls[
            i < 0
              ? e.shiftKey
                ? controls.length - 1
                : 0
              : (i + controls.length + (e.shiftKey ? -1 : 1)) % controls.length
          ];
        next.focus({ preventScroll: true });
        for (const panel of [menu, inspector])
          if (panel.contains(next)) {
            const r = rect(next),
              p = rect(panel);
            const head = panel.querySelector('header'),
              foot = panel.querySelector('footer');
            const top = head && !head.contains(next) ? rect(head).y + head.offsetHeight + 5 : p.y + 6;
            const bottom = foot && !foot.contains(next) ? rect(foot).y - 5 : p.y + p.h - 6;
            if (r.y < top) panel.scrollTop -= top - r.y;
            else if (r.y + r.h > bottom) panel.scrollTop += r.y + r.h - bottom;
          }
      }
      return;
    }
    if ((k === 'enter' || k === ' ') && focused?.matches('button')) {
      e.stopImmediatePropagation();
      return;
    }
    if (k === 'backspace' && branch) {
      e.preventDefault();
      e.stopImmediatePropagation();
      layerList();
      return;
    }
    if (k === 'backspace' && selection) {
      e.preventDefault();
      e.stopImmediatePropagation();
      selectPiece(null);
      return;
    }
    if (k === 'escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.shiftKey) finish();
      else dismiss();
      return;
    }
    if (!menu.hidden && !['/', '?', 'l', 'shift', 'control', 'meta', 'alt'].includes(k)) hideMenu();
    const commands = {
      arrowup: parent,
      arrowdown: child,
      h: toggle,
      c: pointer,
      '/': toggleMenu,
      '?': toggleMenu,
      ...(scene
        ? {
            m: stepMeasure,
            l: toggleLayers,
            s: saveStill,
            d: slim,
            r: reset,
            ' ': play,
            ']': () => cycleMeasure(1),
            '[': () => cycleMeasure(-1),
            arrowright: () => cyclePiece(1),
            arrowleft: () => cyclePiece(-1),
          }
        : { enter: () => open(focusNode) }),
    };
    if (focused === range && ['arrowleft', 'arrowright', 'home', 'end'].includes(k)) {
      e.stopImmediatePropagation();
      return;
    }
    e.stopImmediatePropagation();
    e.preventDefault();
    if (!e.repeat || k.startsWith('arrow')) commands[k]?.();
  },
  { capture: true },
);
// A page can open a dialog or remove the inspected control while armed.
// Never pass a pending picker click through to a newly exposed control.
for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'auxclick', 'dblclick']) {
  on(
    window,
    type,
    (e) => {
      if (e.composedPath().includes(host) || !e.isTrusted) return;
      if (!host.isConnected) {
        finish();
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      if (type === 'click') finish();
    },
    { capture: true },
  );
}
on(window, 'resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    if (scene) open(scene.root, true);
    else aimAt(null);
  });
});
function checkPresence() {
  if (
    !host.isConnected ||
    (scene && !scene.root.isConnected) ||
    (currentModal && !currentModal.matches(':modal'))
  )
    finish();
}
const observe = new MutationObserver(checkPresence);
const nested = new MutationObserver(checkPresence);
function watchSelection(n) {
  nested.disconnect();
  for (let tree = n.getRootNode(); tree?.host; tree = tree.host.getRootNode()) {
    nested.observe(tree, { subtree: true, childList: true });
  }
}
observe.observe(document.documentElement, { subtree: true, childList: true });
if (currentModal) observe.observe(currentModal, { attributes: true, attributeFilter: ['open'] });
if (floating)
  on(floating, 'toggle', () => {
    if (!floating.matches(':popover-open')) finish();
  });
abort.signal.addEventListener(
  'abort',
  () => {
    observe.disconnect();
    nested.disconnect();
  },
  { once: true },
);

on(window, 'pagehide', finish);
bar();
stage.style.cursor = 'crosshair';
if (document.elementFromPoint(innerWidth * 0.5, innerHeight * 0.5) !== host) {
  finish();
  return 'unsupported';
}
previewControl(originalFocus);

})();
