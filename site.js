// Fanned magazine covers: fan(el, {spread, size}) fills el with issues 105–113.
function fan(el, opts = {}) {
  const issues = SITE.aap.issues.length ? SITE.aap.issues
    : Array.from({ length: 9 }, (_, i) => ({ n: 105 + i, date: '', cover: '', url: SITE.links.aap }));
  const spread = opts.spread ?? 7;          // degrees between covers
  const w = opts.width ?? 150;
  el.classList.add('fan');
  el.style.setProperty('--w', w + 'px');
  const mid = (issues.length - 1) / 2;
  const palette = ['#e4412b', '#f2b631', '#2a62d8', '#1d9a5b', '#ef6aa8', '#111', '#f0702d', '#6b4bd6', '#39b5c9'];
  issues.forEach((iss, i) => {
    const a = document.createElement('a');
    a.href = iss.url || SITE.links.aap; a.target = '_blank'; a.rel = 'noopener';
    a.className = 'fan-cover';
    a.style.setProperty('--r', ((i - mid) * spread) + 'deg');
    a.style.setProperty('--x', ((i - mid) * (opts.shift ?? 18)) + 'px');
    a.style.zIndex = i;
    a.title = `ArtAsiaPacific ${iss.n}${iss.date ? ' · ' + iss.date : ''}`;
    if (iss.cover) {
      const img = document.createElement('img'); img.src = iss.cover; img.alt = a.title; img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      a.appendChild(img);
    } else {
      a.style.background = palette[i % palette.length];
      a.innerHTML = `<span class="fan-ph">AAP<br>${iss.n}</span>`;
    }
    const cap = document.createElement('span'); cap.className = 'fan-cap'; cap.textContent = `No. ${iss.n}${iss.date ? ' · ' + iss.date : ''}`;
    a.appendChild(cap);
    el.appendChild(a);
  });
}

const FAN_CSS = `
.fan{position:relative;height:calc(var(--w)*1.32 + 70px);display:flex;justify-content:center;align-items:flex-end}
.fan-cover{position:absolute;bottom:30px;width:var(--w);aspect-ratio:3/4;transform-origin:50% 120%;
  transform:translateX(var(--x)) rotate(var(--r));transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s;
  box-shadow:0 6px 18px rgba(0,0,0,.25);border-radius:2px;overflow:visible;display:block;color:#fff;text-decoration:none}
.fan-cover img{width:100%;height:100%;object-fit:cover;display:block;border-radius:2px}
.fan-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font:800 22px/1 system-ui,sans-serif;letter-spacing:.02em}
.fan-cap{position:absolute;left:0;right:0;bottom:-24px;text-align:center;font:600 11px/1 system-ui,sans-serif;color:var(--cap,#111);opacity:0;transition:opacity .25s;white-space:nowrap}
.fan:hover .fan-cover{transform:translateX(calc(var(--x)*2.6)) rotate(calc(var(--r)*1.6))}
.fan .fan-cover:hover{transform:translateX(calc(var(--x)*2.6)) rotate(0deg) translateY(-28px) scale(1.06);z-index:99!important;box-shadow:0 18px 40px rgba(0,0,0,.35)}
.fan .fan-cover:hover .fan-cap{opacity:1}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${FAN_CSS}</style>`);

// Project list, drawings for the research projects, and the details block.
const svgURI = s => 'data:image/svg+xml,' + encodeURIComponent(s);

const RESEARCH_ART = {
  // Stretch robot reaching for a grocery shelf
  attention: svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f08a3e"/>
    <rect x="250" y="70" width="120" height="10" fill="#7a3d14"/><rect x="250" y="150" width="120" height="10" fill="#7a3d14"/>
    <rect x="262" y="38" width="26" height="32" rx="3" fill="#fff3e0"/><rect x="296" y="46" width="22" height="24" rx="11" fill="#2a62d8"/><rect x="326" y="118" width="30" height="32" rx="3" fill="#1d9a5b"/>
    <rect x="96" y="40" width="12" height="210" fill="#222"/><rect x="70" y="240" width="90" height="32" rx="8" fill="#222"/>
    <circle cx="82" cy="276" r="8" fill="#111"/><circle cx="148" cy="276" r="8" fill="#111"/>
    <rect x="100" y="104" width="150" height="10" fill="#333"/><path d="M250 98h18v8h-10v6h10v8h-18z" fill="#111"/>
    <circle cx="102" cy="36" r="12" fill="#111"/><circle cx="106" cy="34" r="3" fill="#f08a3e"/>
    <path d="M0 290h400" stroke="#7a3d14" stroke-width="20"/></svg>`),
  // Spot-like quadruped reading a pointing pose
  gesture: svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#2a62d8"/>
    <g fill="#f2c230"><rect x="40" y="150" width="150" height="46" rx="20"/><rect x="176" y="146" width="48" height="30" rx="10"/></g>
    <g stroke="#f2c230" stroke-width="11" stroke-linecap="round" fill="none"><path d="M62 190l-12 40 14 34"/><path d="M90 192l14 38-10 34"/><path d="M150 192l-12 40 14 32"/><path d="M176 190l14 40-10 34"/></g>
    <circle cx="214" cy="160" r="5" fill="#111"/>
    <g stroke="#fff" stroke-width="3" fill="#fff"><path d="M320 92l0 70M320 112l-48 -10M320 112l26 34M320 162l-18 60M320 162l18 60" fill="none"/>
    <circle cx="320" cy="78" r="12" fill="none"/>${[[320,92],[320,112],[272,102],[346,146],[320,162],[302,222],[338,222]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
    <path d="M268 102L226 150" stroke="#fff" stroke-dasharray="4 6" stroke-width="2"/></svg>`),
  // An artist's works clustered into three groups
  art: svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#ef6aa8"/>
    ${[[60,60,'#2a62d8'],[96,48,'#1d4fb0'],[80,100,'#3a76e8'],[118,92,'#2a62d8'],
       [250,50,'#f2b631'],[290,70,'#e4a020'],[262,100,'#f7c74a'],
       [150,190,'#111'],[190,210,'#333'],[160,236,'#222'],[214,176,'#444']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="34" height="28" fill="${c}" stroke="#fff" stroke-width="3"/>`).join('')}
    <g fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 6"><ellipse cx="108" cy="90" rx="78" ry="62"/><ellipse cx="288" cy="92" rx="68" ry="56"/><ellipse cx="196" cy="214" rx="78" ry="58"/></g></svg>`)
};

const PROJECTS = [
  ...SITE.research.map(r => ({ ...r, group: 'Research', img: r.id === 'gesture' ? IMG + 'julee-spot.jpg' : RESEARCH_ART[r.id] })),
  ...SITE.editorial.map(e => ({ ...e, group: e.id === 'book' ? 'Editorial' : 'Museum' })),
  { id: 'aap', group: 'Editorial', title: SITE.aap.title, kind: SITE.aap.kind, meta: SITE.aap.meta,
    what: SITE.aap.what, role: SITE.aap.role, impact: SITE.aap.impact, img: 'covers/113.jpg', link: SITE.links.aap }
];
// Small versions for circles, tiles and spines, so they appear at once.
PROJECTS.forEach(p => { p.thumb = p.img.startsWith(IMG) ? IMG + 'thumb/' + p.img.slice(IMG.length).replace(/\.\w+$/, '.jpg') : p.img; });
const byId = id => PROJECTS.find(p => p.id === id);

function projectLinks(p) {
  const L = [];
  if (p.id === 'gesture') L.push(['DREAM research site', p.link], ['Code on GitHub', p.code]);
  else if (p.id === 'book') L.push(['Thames & Hudson page', p.link]);
  else if (p.id === 'cabinet') L.push(['Exhibition page', p.link]);
  else if (p.id === 'beta') L.push(['M+ collection online', p.link]);
  else if (p.id === 'website') L.push(['M+ website', p.link]);
  else if (p.id === 'labels') L.push(['M+ exhibitions', p.link]);
  else if (p.id === 'aap') {
    L.push(['ArtAsiaPacific magazine', SITE.links.aap]);
    L.push({ heading: 'Selected writings', items: SITE.aap.bylines });
    L.push(['All my articles on Muck Rack', SITE.links.muckrack]);
  }
  return L;
}

// Details block. opts.fan = true adds the fanned AAP covers.
// Lab names link to the lab homepages.
const labs = t => t.replace(/CESAR Lab/g, `<a href="${SITE.links.cesar}" target="_blank" rel="noopener">CESAR Lab</a>`).replace(/PARCS Lab/g, `<a href="${SITE.links.parcs}" target="_blank" rel="noopener">PARCS Lab</a>`);
function details(p, opts = {}) {
  const links = projectLinks(p).map(l => l.heading
    ? `<h3>${l.heading}</h3><ul>${l.items.map(b => `<li><a href="${b.page || b.url}" target="_blank" rel="noopener"${b.page ? ' data-page' : ''}>${b.title} (Issue ${b.issue})</a></li>`).join('')}</ul>`
    : `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join('');
  return `<p class="d-kind">${p.group} · ${p.kind}${p.current ? '<span class="d-current">Current</span>' : ''}${p.award ? `<span class="d-award"><img src="img/red-dot.png" alt="">${p.award.name}</span>` : ''}</p>
    <h2 class="d-title">${p.title}</h2>
    <p class="d-meta">${labs(p.meta)}</p>
    ${p.people ? `<p class="d-people">${p.people.map(n => n.replace(/ /g, '\u00a0')).join(', ')}</p>` : ''}
    <p class="d-what">${p.what}</p>
    <p class="d-role">${p.role}</p>
    ${!p.impact ? '' : Array.isArray(p.impact)
      ? `<div class="d-impact"><b>Contributions:</b><ul>${p.impact.map(t => `<li>${t}</li>`).join('')}</ul></div>`
      : `<p class="d-impact"><b>${p.group === 'Research' ? 'Contribution' : 'Impact'}:</b> ${p.impact}</p>`}
    ${p.current ? '<p class="d-status"><i>Manuscript in preparation</i></p>' : ''}
    ${p.id === 'aap' && opts.fan ? '<p class="d-tip"><i>Click a cover to access the back issue.</i></p><div class="d-fan"></div>' : ''}
    ${links ? `<div class="d-links">${links}</div>` : ''}`;
}
function mountFan(root, o) { const el = root.querySelector('.d-fan'); if (el) fan(el, o); }

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Magazine page viewer: links marked data-page open here. Click the page to zoom.
{
  document.head.insertAdjacentHTML('beforeend', `<style>
.reader{position:fixed;inset:0;z-index:60;background:#080d0a;display:none;grid-template-rows:auto minmax(0,1fr);color:#eef3ee}
.reader.on{display:grid}
.reader-bar{display:flex;align-items:center;gap:8px;padding:12px 16px}
.reader-bar p{margin:0 auto 0 0;font-weight:600;font-size:15px}
.reader-bar button{all:unset;cursor:pointer;min-width:44px;height:44px;border-radius:22px;display:grid;place-items:center;font-weight:700;font-size:18px;background:rgba(238,243,238,.14)}
.reader-bar button:hover{background:rgba(238,243,238,.26)}
.reader-bar button:focus-visible{outline:3px solid #f2c230;outline-offset:2px}
.reader-view{overflow:auto;display:flex;padding:0 16px 16px}
.reader-view img{margin:auto;max-width:100%;max-height:100%;object-fit:contain;cursor:zoom-in;background:#fff}
.reader.zoom .reader-view img{flex:none;max-width:none;max-height:none;cursor:zoom-out}
</style>`);
  const r = document.createElement('div');
  r.className = 'reader'; r.setAttribute('role', 'dialog'); r.setAttribute('aria-modal', 'true'); r.setAttribute('aria-label', 'Magazine page');
  r.innerHTML = `<div class="reader-bar"><p></p><button data-go="-1" aria-label="Previous page">←</button><button data-go="1" aria-label="Next page">→</button><button data-close aria-label="Close page">✕</button></div><div class="reader-view"><img alt=""></div>`;
  document.body.appendChild(r);
  const img = r.querySelector('img'), view = r.querySelector('.reader-view'), pages = SITE.aap.bylines.filter(b => b.page);
  let at = 0, opener = null;
  const show = i => {
    at = (i + pages.length) % pages.length; const b = pages[at];
    r.classList.remove('zoom'); img.src = b.page; img.alt = `ArtAsiaPacific No. ${b.issue}: ${b.title}, printed page`;
    r.querySelector('p').textContent = `${b.title}, ArtAsiaPacific No. ${b.issue}`;
  };
  const close = () => { r.classList.remove('on'); if (opener) opener.focus(); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-page]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); opener = a; show(pages.findIndex(b => b.page === a.getAttribute('href'))); r.classList.add('on'); r.querySelector('[data-close]').focus();
  });
  r.addEventListener('click', e => {
    const go = e.target.closest('[data-go]');
    if (go) show(at + +go.dataset.go);
    else if (e.target.closest('[data-close]') || e.target === view) close();
    else if (e.target === img) {
      const b = img.getBoundingClientRect(), fx = (e.clientX - b.left) / b.width, fy = (e.clientY - b.top) / b.height;
      if (r.classList.toggle('zoom')) { view.scrollLeft = fx * img.offsetWidth - view.clientWidth / 2; view.scrollTop = fy * img.offsetHeight - view.clientHeight / 2; }
    }
  });
  addEventListener('keydown', e => {
    if (!r.classList.contains('on')) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); }
    else if (e.key === 'ArrowRight') show(at + 1);
    else if (e.key === 'ArrowLeft') show(at - 1);
    else if (e.key === 'Tab') {
      const f = [...r.querySelectorAll('button')], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }, true);
}
