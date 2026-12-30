/* ds4a Props panel: edits the preview's CSS variables live and copies the result out as overlay YAML.
   Inlined by build-preview.py after PAGE_JS. Token paths are overlay paths (`rounded.md`,
   `typography.title-h1.fontSize`, `components.button.gap`, ...) plus three panel-only roots:
   `family.<group>` (the font of all titles, labels or paragraphs), `shadow.<name>` and `motion.<name>` (prose tables).
   `typography.<step>.phone` holds a step name; the step's own name means one size and exports as `same`. */
(() => {
  const D = JSON.parse(document.getElementById('ds-model').textContent);
  const root = document.documentElement, panel = document.getElementById('props');
  const toneSel = document.getElementById('tone');
  const all = (s, c = document) => [...c.querySelectorAll(s)];
  const slug = s => s.replace(/[^\w-]/g, '-');
  const LEN = /^(-?\d*\.?\d+)(px|r?em|%|m?s|deg)?$/;
  const WIDTH = /^(?=.*[1-9])\d*\.?\d+(px|r?em)$/i;
  const BORDER = /^(\d*\.?\d+px) (solid|dashed|dotted|double) (.+)$/;
  const TYPE_PROPS = [['fontSize', 'Size'], ['fontWeight', 'Weight'], ['lineHeight', 'Line height'], ['letterSpacing', 'Letter spacing']];
  const FOUNDATIONS = [['color', 'Color'], ['typography', 'Typography'], ['spacing', 'Spacing'], ['radius', 'Radius'], ['elevation', 'Shadows and motion']];
  const ROOT_VIEW = { colors: 'color', family: 'typography', typography: 'typography', spacing: 'spacing', rounded: 'radius', shadow: 'elevation', motion: 'elevation' };
  const cur = () => D.tones[root.dataset.tone];

  function h(tag, props = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k in el && k !== 'list') el[k] = v; else el.setAttribute(k, v);
    }
    el.append(...kids.flat(Infinity).filter(x => x != null));
    return el;
  }

  // ── State: edits per scope. The light and dark prints of a project share one scope. ──
  const base = {};
  for (const e of Object.values(D.tones)) {
    const b = base[e.scope] = base[e.scope] || {};
    e.colors.forEach(([k, v]) => { b[(e.dark ? 'colors.dark.' : 'colors.') + k] = v; });
    ['rounded', 'spacing', 'shadow', 'motion'].forEach(g => e[g].forEach(([k, v]) => { b[`${g}.${k}`] = v; }));
    e.type.forEach(([n, spec]) => Object.entries(spec).forEach(([k, v]) => { b[`typography.${n}.${k}`] = v; }));
    b['phone-below'] = e.phoneBelow;
    e.families.forEach(([key, stack]) => { b['family.' + key] = stack; });
    Object.entries(e.components).forEach(([c, ps]) => ps.forEach(([k, v]) => { b[`components.${c}.${k}`] = v; }));
  }
  const KEY = 'ds4a-props:' + location.pathname;
  let edits = {}, from = {}, history = [], gesture = null, dropped = 0;
  try {
    const s = JSON.parse(localStorage.getItem(KEY)) || {};
    if (s.v === 2) ({ edits, from } = s); else edits = s;
  } catch { /* storage blocked: edits last until reload */ }
  // Drop edits that were applied and rebuilt (now equal the base) or whose token is gone. Also drop
  // edits made on top of a value the project has since changed: the project wins over a stale edit.
  for (const s in edits) {
    if (!base[s]) { delete edits[s]; continue; }
    for (const p in edits[s]) {
      const same = base[s][p] === edits[s][p], stale = from[s] && p in from[s] && from[s][p] !== base[s][p];
      if (stale && !same) dropped++;
      if (same || stale || !(p in base[s])) delete edits[s][p];
    }
  }
  const mine = () => edits[cur().scope] = edits[cur().scope] || {};
  const colorPath = k => (cur().dark ? 'colors.dark.' : 'colors.') + k;
  const val = p => {
    if (p in mine()) return mine()[p];
    // A color the dark print does not define follows the light one.
    const k = p.startsWith('colors.dark.') && p.slice(12);
    if (k && !cur().darkKeys.includes(k) && 'colors.' + k in mine()) return mine()['colors.' + k];
    return base[cur().scope][p];
  };
  const color = k => val(colorPath(k));

  function save() {  // each edit is stored with the built value it replaced
    from = Object.fromEntries(Object.entries(edits).map(([s, ps]) => [s, Object.fromEntries(Object.keys(ps).map(p => [p, base[s][p]]))]));
    try { localStorage.setItem(KEY, JSON.stringify({ v: 2, edits, from })); } catch { /* see above */ }
  }
  function snapshot(id) {  // one undo step per drag or typed value
    if (id && id === gesture) return;
    history.push(JSON.stringify(edits)); gesture = id;
    if (history.length > 100) history.shift();
  }
  function set(p, v) {
    if (val(p) === v) return;
    snapshot(p);
    if (v === base[cur().scope][p]) delete mine()[p]; else mine()[p] = v;
    changed();
  }
  function changed() { save(); paint(); sync(); }

  // ── Tokens → page ──
  const isColor = v => cur().colors.some(([k]) => k === v);
  function toCss(v, key) {  // mirrors tone_vars() in build-preview.py
    if (isColor(v)) return `var(--color-${v})`;
    if (key === 'shadow' && cur().shadow.some(([n]) => n === v)) return `var(--shadow-${slug(v)})`;
    const names = { rounded: 'radius', spacing: 'space', colors: 'color' };
    return v.replace(/\{\{\s*(rounded|spacing|colors)\.([\w-]+)\s*\}\}/g, (_, g, k) => `var(--${names[g]}-${k})`);
  }
  // Repaints the Phone sample typography() in build-preview.py gives every type row: the step it uses, its values, its size.
  function phoneSample(row, n) {
    const target = val(`typography.${n}.phone`), live = row.querySelector('[data-live-phone]');
    live.previousElementSibling.textContent = target;
    live.textContent = TYPE_PROPS.map(([x]) => val(`typography.${x === 'fontWeight' ? n : target}.${x}`)).join(' · ');
    row.querySelector('.tphone .tsample').className = `tsample t-${target} t-phone`;
  }
  let applied = [];
  function paint() {
    const e = cur(), vars = {};
    e.colors.forEach(([k, v]) => { if (color(k) !== v) vars['--color-' + k] = color(k); });
    for (const [p, v] of Object.entries(mine())) {
      const [g, ...rest] = p.split('.'), k = rest.join('.');
      if (g === 'rounded') vars['--radius-' + k] = v;
      else if (g === 'spacing') vars['--space-' + k] = v;
      else if (g === 'shadow') vars['--shadow-' + slug(k)] = v;
      else if (g === 'motion') vars['--mo-' + slug(k)] = v;
      else if (g === 'family') { vars['--ff-' + k] = v; loadFont(v); }
      else if (g === 'components') vars[`--c-${rest[0]}-${rest[1]}`] = toCss(v, rest[1]);
      else if (g === 'typography') {
        const n = rest[0], t = x => val(`typography.${n}.${x}`);
        const [ff] = e.families.find(([, , steps]) => steps.includes(n));
        vars['--t-' + n] = `${t('fontWeight')} ${t('fontSize')}/${t('lineHeight')} var(--ff-${ff})`;
        vars[`--t-${n}-ls`] = t('letterSpacing');
      }
    }
    const weights = Object.entries(mine()).filter(([p]) => /weight$/i.test(p)).map(([, v]) => v);
    e.families.forEach(([key]) => weights.forEach(w => loadWeight(first(val('family.' + key)), w)));
    applied.forEach(n => { if (!(n in vars)) root.style.removeProperty(n); });
    applied = Object.keys(vars);
    applied.forEach(n => root.style.setProperty(n, vars[n]));

    e.type.forEach(([n]) => { const el = document.querySelector(`.tv[data-for="${root.dataset.tone}"] [data-prop="typography.${CSS.escape(n)}"]`); if (el) phoneSample(el, n); });

    // Copy buttons hand out the value on screen, edits included.
    all(`.tv[data-for="${root.dataset.tone}"] [data-prop] [data-copy]`).forEach(b => {
      const p = b.closest('[data-prop]').dataset.prop;
      const [g, k] = [p.slice(0, p.indexOf('.')), p.slice(p.indexOf('.') + 1)];
      if (g === 'typography') {
        const t = x => val(`${p}.${x}`), [ff] = e.families.find(([, , steps]) => steps.includes(k));
        b.dataset.copy = `${t('fontWeight')} ${t('fontSize')}/${t('lineHeight')} ${val('family.' + ff)}`;
      } else b.dataset.copy = g === 'colors' ? color(k) : val(p);
    });

    // Values printed on the page.
    all(`.tv[data-for="${root.dataset.tone}"] [data-live]`).forEach(el => {
      const p = el.dataset.live, [g, k] = [p.slice(0, p.indexOf('.')), p.slice(p.indexOf('.') + 1)];
      el.textContent = g === 'colors' ? color(k) : g === 'family' ? first(val(p))
        : g === 'typography' ? TYPE_PROPS.map(([x]) => val(`${p}.${x}`)).join(' · ') : val(p);
    });
    all(`.tv[data-for="${root.dataset.tone}"] [data-cr]`).forEach(el => {
      const c = check(el.dataset.cr);
      el.textContent = c ? c.text : 'Contrast not computed';
      el.classList.toggle('bad', !!c && c.bad);
    });
    const pairs = D.pairs.map(([f, b, need]) => [f, b, need, ratio(color(f), color(b))]);
    const warns = pairs.filter(([, , need, r]) => r && r < need), unknown = pairs.filter(([f, b, , r]) => !r && color(f) && color(b)).length;
    const hero = document.querySelector(`.tv[data-for="${root.dataset.tone}"] .hero`);
    const dd = hero.querySelector('[data-contrast]'), ul = hero.querySelector('[data-warns]');
    dd.className = warns.length || unknown ? 'bad' : 'ok';
    dd.textContent = [warns.length ? `${warns.length} warning${warns.length > 1 ? 's' : ''}` : unknown ? '' : 'AA pass',
      unknown ? `${unknown} not checked` : ''].filter(Boolean).join(', ');
    ul.hidden = !warns.length;
    ul.replaceChildren(...warns.map(([f, b, need, r]) => h('li', {}, `${f} on ${b}: ${r.toFixed(2)}:1 (needs ${need.toFixed(1)}:1)`)));
    const bg = rgba(color('background'));
    panel.dataset.ui = bg && lum(bg) < .18 ? 'dark' : 'light';
  }

  // ── Color math ──
  const px = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  function rgba(s) {
    s = (s || '').trim();
    let m = s.match(/^#([\da-f]{3,8})$/i);
    if (m) {
      let x = m[1];
      if (x.length === 3 || x.length === 4) x = [...x].map(c => c + c).join('');
      if (x.length !== 6 && x.length !== 8) return null;
      const n = [0, 2, 4, 6].map(i => parseInt(x.slice(i, i + 2), 16));
      return [n[0], n[1], n[2], x.length === 8 ? +(n[3] / 255).toFixed(2) : 1];
    }
    m = s.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)$/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : m[5] ? m[4] / 100 : +m[4]];
    if (!s || /var\(|currentcolor/i.test(s) || !CSS.supports('color', s)) return null;
    px.clearRect(0, 0, 1, 1); px.fillStyle = s; px.fillRect(0, 0, 1, 1);  // oklch(), hsl(), names, ...
    const d = px.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], +(d[3] / 255).toFixed(2)];
  }
  // Saved colors are hex (or rgba with alpha), so resolve.py can check their contrast too.
  const plain = v => { const c = rgba(v); return !c ? v : /^(#|rgba?\()/i.test(v) ? v : c[3] < 1 ? `rgba(${c.join(',')})` : hex(c); };
  const hex = c => '#' + c.slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
  const lum = c => c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
    .reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  function ratio(a, b) {
    a = rgba(a); b = rgba(b);
    if (!a || !b || a[3] < 1 || b[3] < 1) return null;
    const [x, y] = [lum(a), lum(b)];
    return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
  }
  function check(k) {
    const [other, need] = D.against[k] || [], r = other && ratio(color(k), color(other));
    if (!r) return null;
    return { text: `${r.toFixed(1)}:1 · ${r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large' : 'fail'}`, bad: r < need, other, need };
  }

  // ── Fonts ──
  const first = stack => stack.split(',')[0].trim().replace(/^["']|["']$/g, '');
  const fonts = new Set(all('link[href*="css2?family="]').map(l => new URL(l.href).searchParams.get('family').split(':')[0]));
  function loadFont(stack) {
    const f = first(stack);
    if (!f || fonts.has(f) || D.systemFonts.includes(f.toLowerCase())) return;
    fonts.add(f);
    ['', ':wght@400;500;600;700'].forEach(w => {
      const link = h('link', { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f)}${w}&display=swap` });
      if (!w) link.onerror = () => { fonts.delete(f); say(`${f} did not load from Google Fonts. Unless it is installed, you see the fallback font.`); };
      document.head.append(link);
    });
  }

  const extraWeights = new Set();
  function loadWeight(f, w) {  // 400 to 700 come with the family; fetch other weights when picked
    const id = f + w;
    if (['400', '500', '600', '700'].includes(w) || extraWeights.has(id) || D.systemFonts.includes(f.toLowerCase())) return;
    extraWeights.add(id);
    document.head.append(h('link', { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f)}:wght@${w}&display=swap` }));
  }

  // ── Controls. Each takes a label, get() and set(v), and returns { el, sync }. ──
  let syncs = [], uid = 0;
  const trim = n => String(+n.toFixed(4));
  function numberField(label, get, put, o = {}) {
    const parse = () => { const m = String(get()).match(LEN); return m ? [+m[1], m[2] || o.unit || ''] : [0, o.unit || '']; };
    const [v0, u0] = parse();
    const step = o.step || (u0 === 'em' || u0 === 'rem' ? .005 : u0 === '' ? .01 : 1);
    const send = x => { x = String(x).trim().replace(',', '.'); if (x !== '' && isFinite(x)) put(trim(Math.max(o.min ?? -Infinity, +x)) + parse()[1]); };
    const done = () => { gesture = null; pull(true); };
    const num = h('input', { className: 'pp-in', type: 'text', inputMode: 'decimal', autocomplete: 'off', 'aria-label': label, oninput: () => send(num.value), onchange: done });
    num.addEventListener('keydown', e => {  // a text field, so decimals always show as 1.15 like the page
      const d = { ArrowUp: 1, ArrowDown: -1 }[e.key];
      if (!d) return;
      e.preventDefault(); send(parse()[0] + d * step * (e.shiftKey ? 10 : 1)); pull(true);
    });
    const unit = h('i', { 'aria-hidden': 'true' });
    let range = null;
    if (o.max !== undefined) {
      const max = o.fixed ? o.max : Math.max(o.max, Math.ceil(v0 * 1.25));
      range = h('input', { type: 'range', min: o.min ?? 0, max, step, 'aria-label': label + ' slider', oninput: () => send(range.value), onchange: done });
    }
    const pull = force => {
      const [v, u] = parse();
      if (force || document.activeElement !== num) num.value = v;
      if (range && document.activeElement !== range) range.value = v;
      if (range) range.setAttribute('aria-valuetext', v + u);
      unit.textContent = u;
    };
    const box = h('span', { className: 'pp-num' }, num, unit);
    return { el: range ? h('div', { className: 'pp-ctl' }, range, box) : box, sync: pull };
  }
  function selectField(label, options, get, put) {  // options: () => [[value, text]]
    const el = h('select', { 'aria-label': label, onchange: () => { put(el.value); gesture = null; } });
    return { el, sync() {
      const v = get(), opts = options();
      if (!opts.some(([x]) => x === v)) opts.push([v, v]);
      el.replaceChildren(...opts.map(([x, t]) => h('option', { value: x }, t)));
      el.value = v;
    } };
  }
  function textField(label, get, put, valid, error, attrs = {}) {
    const id = 'pp-e' + ++uid;
    const err = h('p', { className: 'pp-err', id, hidden: true });
    const el = h('input', { className: 'pp-in', type: 'text', spellcheck: false, autocomplete: 'off', 'aria-label': label, 'aria-describedby': id, ...attrs,
      onchange: () => {
        const v = el.value.trim(), ok = !!v && valid(v);
        el.setAttribute('aria-invalid', !ok);
        err.hidden = ok; err.textContent = ok ? '' : error;
        if (ok) { put(v); gesture = null; pull(); }
      } });
    const pull = () => { if (document.activeElement !== el || el.getAttribute('aria-invalid') !== 'true') { el.value = get(); el.setAttribute('aria-invalid', 'false'); err.hidden = true; } };
    return { el, err, sync: pull };
  }
  // Built into the panel instead of <input type="color">: the native popup is a separate window that
  // closes on focus or layout changes, so it could vanish mid-exploration. One is open at a time.
  let openPicker = null;
  const toHsv = ([r, g, b]) => {
    const M = Math.max(r, g, b), d = M - Math.min(r, g, b);
    const hue = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [hue * 60, M ? d / M : 0, M / 255];
  };
  const fromHsv = ([hue, s, v]) => [5, 3, 1].map(n => { const k = (n + hue / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))); });
  function pickerField(label, id, read, put, onclose) {
    let hsv = [0, 0, 0], alpha = 1;
    const emit = () => { const c = fromHsv(hsv); put(alpha < 1 ? `rgba(${c.join(',')},${alpha})` : hex(c)); draw(); };
    const end = () => { gesture = null; };
    const clamp = x => Math.min(1, Math.max(0, x));
    const thumb = h('i'), area = h('div', { className: 'pp-sv', tabIndex: 0, role: 'slider', 'aria-label': `${label} saturation and brightness`,
      'aria-valuemin': 0, 'aria-valuemax': 100 }, thumb);
    const at = e => { const r = area.getBoundingClientRect(); hsv = [hsv[0], clamp((e.clientX - r.left) / r.width), 1 - clamp((e.clientY - r.top) / r.height)]; emit(); };
    area.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); area.focus({ preventScroll: true }); area.setPointerCapture(e.pointerId); at(e); });
    area.addEventListener('pointermove', e => { if (area.hasPointerCapture(e.pointerId)) at(e); });
    ['pointerup', 'pointercancel'].forEach(n => area.addEventListener(n, end));
    area.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = e.shiftKey ? .1 : .01;
      hsv = [hsv[0], clamp(hsv[1] + d[0] * n), clamp(hsv[2] + d[1] * n)]; emit();
    });
    area.addEventListener('keyup', end);
    const hue = h('input', { type: 'range', className: 'pp-hue', min: 0, max: 359, step: 1, 'aria-label': label + ' hue', oninput: () => { hsv[0] = +hue.value; emit(); }, onchange: end });
    const op = h('input', { type: 'range', className: 'pp-op', min: 0, max: 100, step: 1, 'aria-label': label + ' opacity', oninput: () => { alpha = op.value / 100; emit(); }, onchange: end });
    const pct = h('span', { className: 'pp-hint' });
    const drop = 'EyeDropper' in window ? h('button', { className: 'pp-btn', type: 'button', onclick: async () => {
      try { hsv = toHsv(rgba((await new EyeDropper().open()).sRGBHex)); emit(); end(); } catch { /* cancelled */ }
    } }, 'Pick from screen') : null;
    const el = h('div', { className: 'pp-picker', id, hidden: true, role: 'group', 'aria-label': label + ' color picker' }, area,
      h('label', { className: 'pp-slide' }, h('span', { className: 'pp-hint' }, 'Hue'), hue, h('span')),
      h('label', { className: 'pp-slide' }, h('span', { className: 'pp-hint' }, 'Opacity'), op, pct),
      h('div', { className: 'pp-bar' }, drop, h('button', { className: 'pp-btn', type: 'button', onclick: () => onclose() }, 'Done')));
    el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); onclose(); } });
    function draw() {
      const c = fromHsv(hsv);
      area.style.backgroundColor = `hsl(${hsv[0]},100%,50%)`;
      thumb.style.cssText = `left:${hsv[1] * 100}%;top:${(1 - hsv[2]) * 100}%;background:${hex(c)}`;
      area.setAttribute('aria-valuenow', Math.round(hsv[1] * 100));
      area.setAttribute('aria-valuetext', `Saturation ${Math.round(hsv[1] * 100)}%, brightness ${Math.round(hsv[2] * 100)}%`);
      hue.value = hsv[0]; op.value = Math.round(alpha * 100); pct.textContent = op.value + '%';
      op.style.setProperty('--c', hex(c));
    }
    return { el, sync() {
      const c = read();
      // Keep our own hue and saturation while they still describe the color: grays and black have neither.
      if (c && (hex(c) !== hex(fromHsv(hsv)) || c[3] !== alpha)) {
        const n = toHsv(c);
        hsv = hex(c) === hex(fromHsv(hsv)) ? hsv : [n[1] ? n[0] : hsv[0], n[1], n[2]]; alpha = c[3];
      }
      draw();
    } };
  }
  function colorField(label, get, put) {
    const id = 'pp-c' + ++uid, fill = h('i');
    const well = h('button', { className: 'pp-well', type: 'button', 'aria-label': `Pick ${label}`, 'aria-expanded': 'false', 'aria-controls': id, onclick: () => toggle(picker.el.hidden) }, fill);
    // Values like color-mix(var(...)) are read back from the swatch they paint.
    const read = () => rgba(get()) || rgba(getComputedStyle(fill).backgroundColor);
    const picker = pickerField(label, id, read, put, () => { toggle(false); well.focus(); });
    function toggle(on) {
      if (on && openPicker) openPicker.close();
      picker.el.hidden = !on; well.setAttribute('aria-expanded', on); gesture = null;
      openPicker = on ? { el: picker.el, close: () => toggle(false) } : null;
      if (on) { picker.sync(); picker.el.scrollIntoView({ block: 'nearest' }); }
    }
    const text = textField(label, get, v => put(/^[\da-f]{6}$/i.test(v) ? '#' + v.toUpperCase() : plain(v)),
      v => CSS.supports('color', v) || /^[\da-f]{6}$/i.test(v), 'Not a color. Try #2563EB or rgba(0,0,0,0.4).');
    return { el: [h('div', { className: 'pp-ctl' }, well, text.el), text.err, h('div', {}, picker.el)],
      sync() { text.sync(); fill.style.background = toCss(get()); if (!picker.el.hidden) picker.sync(); } };
  }

  /** One labelled row with a reset button that shows only while the prop differs from the built value. */
  function row(p, name, ctls, extra) {
    ctls = [ctls].flat();
    const reset = h('button', { className: 'pp-reset', type: 'button', title: 'Reset', 'aria-label': `Reset ${name}`,
      onclick: () => { snapshot(); gesture = null; delete mine()[p]; changed(); const f = el.querySelector('input,select'); if (f) f.focus(); } });
    reset.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.6-3.7M3 2.5v3h3"/></svg>';
    const el = h('div', { className: 'pp-row', role: 'group', 'aria-label': name },
      h('div', { className: 'pp-top' }, h('span', { className: 'pp-name' }, name), extra && extra.el, reset), ctls.map(c => c.el));
    el.dataset.path = p;
    syncs.push(() => {
      const on = p in mine();
      el.classList.toggle('changed', on); reset.hidden = !on;
      if (extra) extra.sync();
      ctls.forEach(c => c.sync());
    });
    return el;
  }
  const group = (title, hint, rows) => h('section', { className: 'pp-group' }, h('h3', {}, title), hint && h('p', { className: 'pp-hint' }, hint), rows);

  // ── Rows per kind of prop ──
  function colorRow(k) {
    const p = colorPath(k), el = h('span', { className: 'pp-ratio' });
    return row(p, k, colorField(k, () => val(p), v => set(p, v)), { el, sync() {
      const c = check(k);
      el.textContent = c ? c.text : ''; el.title = c ? `Against ${c.other}. Needs ${c.need}:1.` : '';
      el.classList.toggle('bad', !!c && c.bad);
    } });
  }
  const tokenRow = (p, k, o) => {
    const get = () => val(p), put = v => set(p, v);
    return row(p, k, LEN.test(get()) ? numberField(k, get, put, o) : textCtl(k, get, put, v => !/[;{}<]/.test(v), 'Remove ; { } and < from the value.'));
  };
  function textCtl(...a) { const t = textField(...a); return { el: [h('div', { className: 'pp-ctl' }, t.el), t.err], sync: t.sync }; }
  const WEIGHTS = ['Thin', 'Extra light', 'Light', 'Regular', 'Medium', 'Semibold', 'Bold', 'Extra bold', 'Black'].map((n, i) => [String((i + 1) * 100), `${(i + 1) * 100} ${n}`]);
  const wrap = c => ({ el: h('div', { className: 'pp-ctl' }, c.el), sync: c.sync });
  const weightRow = (p, name) => row(p, name, wrap(selectField(name, () => [...WEIGHTS], () => val(p), v => set(p, v))));

  function compRow(comp, k) {
    const p = `components.${comp}.${k}`, get = () => val(p), put = v => set(p, v), v = get();
    const customWhen = (c, off) => ({ el: c.el, sync() { [c.el].flat().forEach(x => { if (!x.classList.contains('pp-err')) x.hidden = off(); }); if (!off()) c.sync(); } });
    if (/radius$/.test(k)) {
      const link = () => (get().match(/^\{\{\s*rounded\.([\w-]+)\s*\}\}$/) || [])[1];
      const pick = selectField(k + ' token', () => [...cur().rounded.map(([n]) => [n, `${n} · ${val('rounded.' + n)}`]), ['', 'Custom']],
        () => link() || '', n => put(n ? `{{rounded.${n}}}` : val('rounded.' + link())));
      return row(p, k, [wrap(pick), customWhen(numberField(k, () => link() ? val('rounded.' + link()) : get(), put, { min: 0, max: 48, unit: 'px', fixed: true }), () => !!link())]);
    }
    if (/weight$/.test(k)) return weightRow(p, k);
    if (k === 'shadow') return row(p, k, wrap(selectField(k, () => [...cur().shadow.map(([n]) => [n, n]), ['none', 'none']], get, put)));
    const m = v.match(BORDER);
    if (m) {
      const part = i => () => (get().match(BORDER) || m)[i];
      const join = (i, x) => { const n = [1, 2, 3].map(j => part(j)()); n[i - 1] = x; put(n.join(' ')); };
      const parts = [['Width', numberField(k + ' width', part(1), x => join(1, x), { min: 0, unit: 'px' })],
        ['Style', selectField(k + ' style', () => ['solid', 'dashed', 'dotted'].map(s => [s, s]), part(2), x => join(2, x))],
        ['Color', selectField(k + ' color', () => cur().colors.map(([c]) => [`var(--color-${c})`, c]), part(3), x => join(3, x))]];
      return row(p, k, partsCtl(parts));
    }
    if (isColor(v) || /(color|background|backdrop)$/.test(k)) {
      const pick = selectField(k + ' token', () => [...cur().colors.map(([c]) => [c, c]), ['', 'Custom']], () => isColor(get()) ? get() : '',
        c => put(c || color(get())));
      return row(p, k, [wrap(pick), customWhen(colorField(k, get, put), () => isColor(get()))]);
    }
    const bits = v.split(/\s+/);
    if (/padding/.test(k) && bits.length > 1 && bits.length < 5 && bits.every(b => LEN.test(b))) {
      const names = { 2: ['Vertical', 'Horizontal'], 3: ['Top', 'Horizontal', 'Bottom'], 4: ['Top', 'Right', 'Bottom', 'Left'] }[bits.length];
      return row(p, k, partsCtl(names.map((n, i) => [n, numberField(`${k} ${n.toLowerCase()}`, () => get().split(/\s+/)[i],
        x => { const b = get().split(/\s+/); b[i] = x; put(b.join(' ')); }, { min: 0, unit: 'px' })])));
    }
    const max = /font-size/.test(k) ? 48 : /width/.test(k) ? 960 : /max-height/.test(k) ? 640 : /height/.test(k) ? 12 : /rotation/.test(k) ? 360 : 64;
    return tokenRow(p, k, { min: /font-size/.test(k) ? 8 : 0, max, unit: 'px' });
  }
  function partsCtl(parts) {
    return { el: h('div', { className: 'pp-ctl' }, h('div', { className: 'pp-parts' }, parts.map(([n, c]) => h('div', { className: 'pp-part' }, h('span', { 'aria-hidden': 'true' }, n), c.el)))),
      sync() { parts.forEach(([, c]) => c.sync()); } };
  }

  const sizeOf = (n, get = val) => { const m = (get(`typography.${n}.fontSize`) || '').match(/^(\d*\.?\d+)(px|r?em)?$/); return m ? m[1] * (/em/.test(m[2]) ? 16 : 1) : null; };
  // Mirrors phone_min_px() and default_phone_target() in resolve.py.
  const phoneMin = n => /^paragraph-(xl|lg|md)$/.test(n) ? 16 : 14;
  function defaultPhone(n, get) {
    const [cat, size] = n.split('-'), scale = cat === 'title' ? ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] : /^(label|paragraph)$/.test(cat) ? ['xl', 'lg', 'md', 'sm', 'xs'] : [];
    const i = scale.indexOf(size), to = `${cat}-${scale[Math.min(i + (cat === 'title' ? 2 : 1), scale.length - 1)]}`;
    if (i < 0 || !cur().type.some(([x]) => x === to)) return n;
    const own = sizeOf(n, get), phone = sizeOf(to, get);
    if (phone !== null && phone < phoneMin(n)) return n;
    return own === null || phone === null ? (cat === 'title' ? to : n) : phone < own ? to : n;
  }
  // Steps the current one can take on a phone: its own category, never a larger size.
  function phoneSteps() {
    const now = val(`typography.${step}.phone`), max = sizeOf(step), cat = n => n.split('-')[0];
    const fits = n => n === now || cat(n) === cat(step) && (max === null || sizeOf(n) === null || sizeOf(n) <= max);
    return [[step, 'Same size'], ...cur().type.map(([n]) => n).filter(n => n !== step && fits(n)).map(n => [n, `${n} · ${val(`typography.${n}.fontSize`)}`])];
  }

  function phoneRow(p) {
    const pick = selectField('On a phone', phoneSteps, () => val(p), v => set(p, v)), hint = h('p', { className: 'pp-hint', id: 'pp-phone-hint' });
    pick.el.setAttribute('aria-describedby', hint.id);
    return row(p, 'On a phone', [wrap(pick), { el: hint, sync() {
      const n = val(p), size = sizeOf(n), min = phoneMin(step);
      hint.hidden = size === null || size >= min;
      hint.textContent = hint.hidden ? '' : `${val(`typography.${n}.fontSize`)} is small for a phone. ${min}px or more is easier to read.`;
    } }]);
  }

  // ── Views ──
  const LABEL = { title: 'Titles', label: 'Labels', paragraph: 'Paragraphs', code: 'Code' };
  const famName = key => LABEL[key.replace(/-\d+$/, '')] || key;
  let view = 'color', step = null, follow = true;
  const VIEWS = {
    color() {
      const names = cur().colors.map(([k]) => k), extra = names.filter(k => !D.known.includes(k));
      return [...D.groups, ['Palette', extra]].map(([g, ks]) => [g, ks.filter(k => names.includes(k))])
        .filter(([, ks]) => ks.length).map(([g, ks]) => group(g, null, ks.map(colorRow)));
    },
    typography() {
      const e = cur(), steps = e.type.map(([n]) => n);
      if (!steps.includes(step)) step = steps[0];
      const fams = e.families.map(([key, , ns]) => {
        const p = 'family.' + key, name = famName(key) + (ns[0].split('-')[0] === key ? '' : ` (${ns.join(', ')})`);
        const t = textCtl(name + ' font', () => first(val(p)), v => {
          if (v.includes(',')) return set(p, v);
          const generic = /^(system-ui|-apple-system|serif|sans-serif|monospace|ui-[\w-]+)$/.test(v);
          const rest = base[e.scope][p].split(',').slice(1).map(s => s.trim()).filter(s => first(s) !== v);
          set(p, v === first(base[e.scope][p]) ? base[e.scope][p] : [generic ? v : `"${v}"`, ...rest].join(', '));
        }, v => !/[;{}<"]/.test(v) || v.includes(','), 'Type a font name, like Inter.', { list: 'pp-fonts' });
        return row(p, name, t);
      });
      const pick = h('select', { id: 'pp-step', 'aria-label': 'Text style', onchange: () => { step = pick.value; show('typography', 'typography.' + step, true); } },
        steps.map(n => h('option', { value: n, selected: n === step }, n)));
      const p = 'typography.' + step, get = k => () => val(`${p}.${k}`), put = k => v => set(`${p}.${k}`, v);
      const lh = /px$/.test(get('lineHeight')()) ? { min: 8, max: 120 } : { min: .8, max: 2.2 };
      const ls = get('letterSpacing')(), px = /px$/.test(ls);
      const rows = [
        row(p + '.fontSize', 'Size', numberField('Size', get('fontSize'), put('fontSize'), { min: 1, max: 120, unit: 'px' })),
        weightRow(p + '.fontWeight', 'Weight'),
        row(p + '.lineHeight', 'Line height', numberField('Line height', get('lineHeight'), put('lineHeight'), lh)),
        row(p + '.letterSpacing', 'Letter spacing', numberField('Letter spacing', get('letterSpacing'), put('letterSpacing'),
          px ? { min: -4, max: 4, step: .01 } : { min: -.1, max: .2, step: .001, unit: 'em' })),
        phoneRow(p + '.phone'),
      ];
      const below = row('phone-below', 'Phone width', textCtl('Phone width', () => val('phone-below'), v => set('phone-below', v.toLowerCase()), v => WIDTH.test(v), 'Not a width. Try 48rem or 768px.'));
      return [group('Font', 'Each one sets every style in its group. Installed and Google Fonts work.', fams), group('Text style', null, [h('div', { className: 'pp-ctl' }, pick), ...rows]),
        group('Phone', 'Narrower screens use the phone sizes.', below)];
    },
    spacing: () => [group('Scale', 'Layout spacing. Component padding and gaps are separate props under Components.', cur().spacing.map(([k]) => tokenRow('spacing.' + k, k, { min: 0, max: 96, unit: 'px' })))],
    radius: () => [group('Scale', 'Components linked to a step follow it.', cur().rounded.map(([k]) => {
      const el = tokenRow('rounded.' + k, k, { min: 0, max: 48, unit: 'px', fixed: true }), used = h('p', { className: 'pp-hint' });
      el.append(used);
      syncs.push(() => {
        const names = D.comps.filter(([c]) => cur().components[c].some(([x]) => val(`components.${c}.${x}`).includes(`{{rounded.${k}}}`))).map(([, n]) => n);
        used.textContent = names.length ? 'Used by ' + names.join(', ') : 'Not linked to a component';
      });
      return el;
    }))],
    elevation() {
      const text = (p, k, prop, error) => row(p, k, textCtl(k, () => val(p), v => set(p, v), v => CSS.supports(prop, v) && !v.includes('|'), error));
      return [group('Shadows', 'x, y, blur, spread, color. Separate layers with a comma.',
        cur().shadow.map(([k]) => text('shadow.' + k, k, 'box-shadow', 'Not a shadow. Try 0 4px 12px rgba(0,0,0,0.12).'))),
      cur().motion.length ? group('Motion', 'Hover a motion row on the page to play it.', cur().motion.map(([k, v]) => LEN.test(v)
        ? tokenRow('motion.' + k, k, { min: 0, max: 1000, step: 10, unit: 'ms' })
        : text('motion.' + k, k, 'transition-timing-function', 'Not an easing. Try ease-out or cubic-bezier(0.2, 0, 0, 1).'))) : null];
    },
  };
  function componentView(c) {
    const ps = cur().components[c], names = cur().colors.map(([k]) => k);
    const shown = ps.filter(x => x[2]), rest = ps.filter(x => !x[2]);
    const shared = (D.compColors[c] || []).filter(k => names.includes(k));
    return [shown.length ? group('Props', null, shown.map(([k]) => compRow(c, k))) : null,
      shared.length ? group('Shared colors', 'Changing these affects every component that uses them.', shared.map(colorRow)) : null,
      rest.length ? group('No visible effect here', 'Saved with your changes, but this preview does not draw them.', rest.map(([k]) => compRow(c, k))) : null];
  }

  // ── Panel shell ──
  const count = h('span', { className: 'pp-hint' });
  const undo = h('button', { className: 'pp-btn', type: 'button', onclick: () => {
    const was = edits; edits = JSON.parse(history.pop()); gesture = null; changed();
    const ps = Object.keys({ ...was[cur().scope], ...edits[cur().scope] }).filter(p => (was[cur().scope] || {})[p] !== (edits[cur().scope] || {})[p]);
    say(ps.length === 1 ? `Undid ${nameOf(ps[0])}.` : ps.length ? `Undid ${ps.length} changes.` : 'Undid a change on another tone.');
  } }, 'Undo');
  const clear = h('button', { className: 'pp-btn', type: 'button', onclick: () => { snapshot(); gesture = null; edits[cur().scope] = {}; changed(); say('All changes reset. Undo brings them back.'); undo.focus(); } }, 'Reset all');
  const system = h('select', { id: 'pp-system', 'aria-label': 'What to edit', onchange: () => { show(system.value, null, true); jump(); } },
    h('optgroup', { label: 'Foundations' }, FOUNDATIONS.map(([v, t]) => h('option', { value: v }, t))),
    h('optgroup', { label: 'Components' }, D.comps.map(([v, t]) => h('option', { value: 'c-' + v }, t))));
  const body = h('div', { className: 'pp-body' });
  const status = h('p', { className: 'pp-hint', role: 'status' });
  const copy = h('button', { className: 'pp-copy', type: 'button', onclick: copyChanges }, 'Copy changes');
  const pre = h('pre', { tabIndex: 0 }), details = h('details', {}, h('summary', {}, 'View changes'), pre);
  panel.append(
    h('div', { className: 'pp-head' }, h('div', { className: 'pp-bar' }, h('h2', {}, 'Props'), undo, clear),
      system, h('p', { className: 'pp-hint' }, 'Click any item that gets a blue outline to edit it.')),
    body, h('div', { className: 'pp-foot' }, status, copy, details),
    h('datalist', { id: 'pp-fonts' }, ['system-ui', 'Inter', 'Geist', 'DM Sans', 'Manrope', 'IBM Plex Sans', 'Work Sans', 'Space Grotesk', 'Fauna One', 'Newsreader', 'Playfair Display', 'JetBrains Mono', 'IBM Plex Mono'].map(f => h('option', { value: f }))));
  const nameOf = p => p === 'phone-below' ? 'phone width' : /^typography\..+\.phone$/.test(p) ? `${p.slice(11, -6)} on a phone` : p.startsWith('family.') ? `${famName(p.slice(7))} font` : p.replace(/^(colors\.dark|\w+)\./, '').replace(/\.(\w+)$/, (m, k) => ' ' + ((TYPE_PROPS.find(([x]) => x === k) || [0, k])[1]).toLowerCase());
  let sayTimer;
  function say(t) { status.textContent = t; clearTimeout(sayTimer); sayTimer = setTimeout(tally, 6000); }
  function tally() {
    const n = Object.keys(mine()).length;
    const other = Object.entries(edits).find(([s, ps]) => s !== cur().scope && Object.keys(ps).length);
    const label = other && [...toneSel.options].find(o => D.tones[o.value].scope === other[0]).text;
    status.textContent = (n ? `${n} change${n > 1 ? 's' : ''} not in your project yet.` : other ? 'No changes on this tone.' : 'No changes yet.')
      + (other ? ` ${Object.keys(other[1]).length} saved on ${label}.` : '');
  }

  function sync() {
    syncs.forEach(f => f());
    const n = Object.keys(mine()).length;
    clear.disabled = copy.disabled = !n; undo.disabled = !history.length; details.hidden = !n;
    pre.textContent = n ? exportText() : '';
    clearTimeout(sayTimer); tally();
  }
  function show(v, path, force) {
    if (path && path.startsWith('typography.') && path.split('.')[1] !== step) { step = path.split('.')[1]; force = true; }
    if (v !== view || force) {
      view = v; syncs = []; system.value = v; gesture = null;
      const hadStep = document.activeElement && document.activeElement.id === 'pp-step';
      body.replaceChildren(...(v.startsWith('c-') ? componentView(v.slice(2)) : VIEWS[v]()).filter(Boolean));
      body.scrollTop = 0;
      if (hadStep) document.getElementById('pp-step').focus();
      sync();
    }
    all('[data-prop].picked').forEach(x => x.classList.remove('picked'));
    all('.pp-row.cur', body).forEach(x => x.classList.remove('cur'));
    const target = v.startsWith('c-') ? 'components.' + v.slice(2) : path;
    if (target) all(`[data-prop="${CSS.escape(target)}"]`).forEach(x => x.classList.add('picked'));
    const key = path && path.startsWith('colors.') ? colorPath(path.slice(7)) : path;
    const r = key && all('.pp-row', body).find(x => x.dataset.path === key);
    if (r) { r.classList.add('cur'); r.scrollIntoView({ block: 'nearest' }); }
  }
  function jump() {  // bring what is being edited into view on the page
    const el = document.getElementById(view);
    if (!el) return;
    if (!el.getClientRects().length && document.getElementById('all')) document.getElementById('all').click();
    follow = false;
    el.scrollIntoView({ block: 'start' });
  }

  // Follow the page while the person scrolls it; stop while they work in the panel, so
  // a layout shift caused by an edit never swaps the controls under the pointer.
  ['wheel', 'touchmove'].forEach(t => document.addEventListener(t, e => { follow = !panel.contains(e.target); }, { passive: true }));
  ['pointerdown', 'focusin', 'input'].forEach(t => panel.addEventListener(t, () => { follow = false; }));
  document.addEventListener('click', e => { if (e.target.closest('.snav a, .mnav a, .ronote a')) follow = true; }, true);
  document.addEventListener('ds4a:view', e => {
    const { sec, cmp } = e.detail, v = cmp && cmp.startsWith('c-') ? cmp : (VIEWS[sec] ? sec : null);  // specimens have no controls
    if (follow && v && v !== view && !(openPicker && openPicker.el.isConnected)) show(v);  // never close a picker by scrolling
  });
  document.getElementById('main').addEventListener('click', e => {
    const el = e.target.closest('[data-prop]');
    if (!el || e.target.closest('[data-copy]')) return;  // copying is not picking
    follow = false;
    const p = el.dataset.prop;
    show(p.startsWith('components.') ? 'c-' + p.slice(11) : ROOT_VIEW[p.split('.')[0]], p.startsWith('components.') ? null : p);
  });
  // Keyboard: each run of items on the page is one tab stop. Arrows move inside it, Enter opens the
  // item's controls. Component cards hold their own controls, so the dropdown covers those.
  const ITEM = '#main [data-prop]:not(.cmp)';
  const items = el => [...el.parentElement.children].filter(x => x.matches('[data-prop]') && x.getClientRects().length);
  all(ITEM).forEach(el => {
    el.tabIndex = el.parentElement.querySelector(':scope > [data-prop]') === el ? 0 : -1;
    el.setAttribute('role', el.querySelector('[data-copy]') ? 'group' : 'button');  // a button can't hold a button
  });
  document.getElementById('main').addEventListener('keydown', e => {
    if (!e.target.matches(ITEM) || e.ctrlKey || e.metaKey || e.altKey) return;
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (d) {
      const list = items(e.target), to = list[list.indexOf(e.target) + d];
      e.preventDefault();
      if (to) { e.target.tabIndex = -1; to.tabIndex = 0; to.focus(); }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); e.target.click();
      const f = body.querySelector('.pp-row.cur :is(input:not([type=color],[type=range]),select)') || body.querySelector(e.target.dataset.prop.startsWith('typography.') ? '#pp-step' : 'input,select');
      if (f) f.focus();
    }
  });
  toneSel.addEventListener('change', () => { paint(); show(view, null, true); });

  document.getElementById('skip-props').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); system.focus(); });

  // ── Export ──
  const yaml = v => /^[\w.%-]+$/.test(v) ? v : '"' + v.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
  function exportText() {
    const e = cur(), tree = {}, tables = { shadow: [], motion: [] };
    const put = (path, v) => { const last = path.pop(); path.reduce((n, k) => n[k] = n[k] || {}, tree)[last] = v; };
    for (const [p, v] of Object.entries(mine())) {
      const [g, ...rest] = p.split('.');
      if (g === 'family') e.families.find(([key]) => key === rest[0])[2].forEach(n => put(['typography', n, 'fontFamily'], v));
      else if (tables[g]) { const k = rest.join('.'); tables[g].push(`| \`${k}\` | \`${v}\` | ${(e[g].find(([n]) => n === k) || [])[2] || ''} |`); }
      else put([g, ...rest], g === 'typography' && rest[1] === 'phone' && v === rest[0] ? 'same' : v);
    }
    // A new size can move a default phone step on the next build. Write the step shown here, so the build matches the page.
    e.type.forEach(([n]) => {
      const p = `typography.${n}.phone`, next = defaultPhone(n, val);
      if (!(p in mine()) && next !== val(p) && next !== defaultPhone(n, x => base[e.scope][x])) put(['typography', n, 'phone'], val(p) === n ? 'same' : val(p));
    });
    const lines = (n, pad = '') => Object.entries(n).flatMap(([k, v]) => typeof v === 'string' ? `${pad}${k}: ${yaml(v)}` : [`${pad}${k}:`, ...lines(v, pad + '  ')]);
    const out = [e.scope === 'project'
      ? (e.overlay ? 'Apply these design changes to `.ds4a/project.md`.' : `Apply these design changes to \`.ds4a/project.md\` (create it with \`tone: ${e.tone}\` if it does not exist).`)
      : `Apply these design changes to \`.ds4a/project.md\` and set \`tone: ${e.tone}\`. I tuned them on the plain library tone, so ask me before keeping older token overrides.`];
    if (Object.keys(tree).length) out.push('Merge into the frontmatter. Replace keys that exist and keep the rest:', '```yaml\n' + lines(tree).join('\n') + '\n```');
    const md = [['Shadow', tables.shadow], ['Motion', tables.motion]].filter(([, r]) => r.length)
      .map(([n, r]) => `### ${n} tokens\n\n| Token | Value | Use for |\n|---|---|---|\n${r.join('\n')}`);
    if (md.length) out.push('Merge into the body, row by row:', '```markdown\n## Elevation & Depth\n\n' + md.join('\n\n') + '\n```');
    out.push('If the written Overview or the tone `description` now contradicts these values (a color name, font or radius range), correct both in the overlay. Then run `/ds4a resolve` and `/ds4a preview`.');
    return out.join('\n\n');
  }
  async function copyChanges() {
    const text = exportText();
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const t = h('textarea', { value: text }); panel.append(t); t.select();
      ok = document.execCommand('copy'); t.remove(); copy.focus();
    }
    if (!ok) details.open = true;
    say(ok ? 'Copied. Paste it to your agent to apply.' : 'Could not copy. Select the text below and copy it.');
  }

  // Always open. Hidden in the markup only so a page without JS does not show an empty column.
  panel.hidden = false; root.classList.add('props');
  dispatchEvent(new Event('resize'));  // the nav pill re-measures
  save();
  paint();
  show(view, null, true);
  if (dropped) say(`${dropped} old edit${dropped > 1 ? 's' : ''} removed: the project has newer values.`);
})();
