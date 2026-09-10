/* ─────────────────────────────────────────────────────────────
   VinceVastgoed — gedeelde onderdelen
   Wordt vóór het pagina-eigen script geladen als text/babel,
   dus alles hieronder is daar gewoon beschikbaar.
   Nav wijzigen? Alleen hier.
   ───────────────────────────────────────────────────────────── */

const { useState, useEffect, useRef } = React;

/* De navigatie. Vier kopjes, meer niet. */
const PAGES = [
  ['Home',         'index.html'],
  ['Werkervaring', 'werkervaring.html'],
  ['Leertraject',  'leertraject.html'],
  ['Contact',      'contact.html'],
];

/* Welke pagina staat open? Werkt met en zonder .html in de URL. */
const CURRENT = (() => {
  const last = (window.location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  return (last === '' ? 'index' : last) + '.html';
})();

/* Toont een element zodra het in beeld scrollt. */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, vis];
}

/* Standaard reveal-stijl, scheelt op elke pagina herhaling. */
function revealStyle(vis, { y = 28, x = 0, delay = 0, duration = 0.85 } = {}) {
  return {
    opacity: vis ? 1 : 0,
    transform: vis ? 'translate(0, 0)' : `translate(${x}px, ${y}px)`,
    transition: `opacity ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}ms`
  };
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  // Achtergrond niet laten meescrollen zolang het menu openstaat
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const cls = href => 'nav-link' + (href === CURRENT ? ' is-current' : '');

  return (
    <>
      <nav className={`nav-wrap${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="index.html" className="nav-logo">Vince<span style={{ color: '#C8A96E' }}>.</span></a>

          <div className="nav-links">
            {PAGES.map(([label, href]) => (
              <a key={href} href={href} className={cls(href)}
                 aria-current={href === CURRENT ? 'page' : undefined}>{label}</a>
            ))}
          </div>

          <a href="contact.html" className="btn-navy nav-cta-btn">Neem contact op</a>

          <button className="nav-hamburger" onClick={() => setOpen(o => !o)}
                  aria-label={open ? 'Menu sluiten' : 'Menu openen'} aria-expanded={open}>
            <span style={{ transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mobile-menu" onClick={() => setOpen(false)}>
          {PAGES.map(([label, href]) => (
            <a key={href} href={href}
               className={href === CURRENT ? 'is-current' : undefined}>{label}</a>
          ))}
        </div>
      )}
    </>
  );
}

function Footer({ note = 'Vastgoedkunde · Hogeschool Rotterdam' }) {
  return (
    <footer className="site-footer">
      <span className="foot-logo">Vince<span style={{ color: '#C8A96E' }}>.</span></span>
      <span className="foot-meta">© {new Date().getFullYear()} vincevastgoed.nl</span>
      <span className="foot-meta" style={{ letterSpacing: '0.05em' }}>{note}</span>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   Foto-logboek — staat klaar, wordt nog nergens getoond.
   Aanzetten: <Logboek spoor="werk" /> in de App van een pagina.
   Een item toevoegen: foto in assets/logboek/, regel hieronder erbij.
   ───────────────────────────────────────────────────────────── */

const LOGBOEK = [
  // { datum: '2026-09-04', spoor: 'werk', foto: 'assets/logboek/fundering.jpg',
  //   titel: 'Fundering gestort', tekst: 'Eén zin over wat je deed en wat je ervan leerde.' },
];

function logDatum(iso) {
  const m = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
  const d = new Date(iso);
  return `${d.getDate()} ${m[d.getMonth()]} ${d.getFullYear()}`;
}

function Logboek({ spoor = null, titel = 'In de praktijk', intro = null }) {
  const [hRef, hVis] = useReveal();
  const items = LOGBOEK
    .filter(i => !spoor || i.spoor === spoor)
    .sort((a, b) => b.datum.localeCompare(a.datum));

  if (items.length === 0) return null;

  return (
    <section style={{ padding: '100px 44px', background: '#EFF0EB', position: 'relative', overflow: 'hidden' }}>
      <div className="orb" style={{ width: 520, height: 520, background: 'radial-gradient(circle, rgba(200,169,110,0.07) 0%, transparent 70%)', top: '5%', right: '-10%' }} />
      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div ref={hRef} style={{ marginBottom: 48, ...revealStyle(hVis) }}>
          <div className="section-label"><div className="section-label-bar" /><span className="section-label-text">Logboek</span></div>
          <h2 style={{ fontFamily: 'Cormorant Garamond', fontSize: 'clamp(34px,4.5vw,52px)', fontWeight: 700, lineHeight: 1.04, letterSpacing: '-0.03em', color: '#0A1628' }}>{titel}</h2>
          {intro && <p style={{ fontFamily: 'DM Sans', fontSize: 14.5, fontWeight: 300, color: '#0A1628', opacity: 0.58, lineHeight: 1.78, maxWidth: 520, marginTop: 14 }}>{intro}</p>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {items.map((it, i) => {
            const [ref, vis] = useReveal();
            return (
              <div key={it.datum + it.titel} ref={ref} className="glass exp-card stack-mobile"
                   style={{ borderRadius: 20, overflow: 'hidden', display: 'flex', gap: 0, ...revealStyle(vis, { y: 24, delay: i * 70, duration: 0.75 }) }}>
                <div className="fixed-col" style={{ flex: '0 0 260px', minHeight: 190, background: '#0A1628' }}>
                  <img src={it.foto} alt={it.titel} loading="lazy"
                       style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ padding: '26px 30px', flex: 1 }}>
                  <div style={{ fontFamily: 'DM Sans', fontSize: 11, color: '#C8A96E', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 7 }}>{logDatum(it.datum)}</div>
                  <h3 style={{ fontFamily: 'Cormorant Garamond', fontSize: 24, fontWeight: 600, color: '#0A1628', lineHeight: 1.18, marginBottom: 12 }}>{it.titel}</h3>
                  <div style={{ width: '100%', height: 1, background: 'linear-gradient(90deg, rgba(200,169,110,0.28), transparent)', marginBottom: 14 }} />
                  <p style={{ fontFamily: 'DM Sans', fontSize: 14, fontWeight: 300, color: '#0A1628', opacity: 0.63, lineHeight: 1.78 }}>{it.tekst}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
