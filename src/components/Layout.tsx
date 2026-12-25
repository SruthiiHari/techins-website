import TechinsMark from '@/components/TechinsMark';
import CinematicIntro from '@/components/CinematicIntro';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import AmbientBackground from '@/components/AmbientBackground';
import { navItems, footerColumns, legalLinks, CONTACT_EMAIL, WEBSITE, BRAND_LINE } from '@/lib/data';
import { useScrollProgress, useScrolled, usePageTop, jumpScroll } from '@/lib/hooks';

const INTRO_KEY = 'techins-intro-seen';

export default function Layout() {
  const [introVisible, setIntroVisible] = useState(() => {
    try { return sessionStorage.getItem(INTRO_KEY) !== '1'; } catch { return true; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [routeChanging, setRouteChanging] = useState(false);
  const location = useLocation();
  const firstRender = useRef(true);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const scrollProgress = useScrollProgress();
  const scrolled = useScrolled();
  const { theme, toggle } = useTheme();
  usePageTop();

  const closeIntro = () => {
    try { sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* storage unavailable */ }
    setIntroVisible(false);
  };

  // Page transition curtain + scroll reset (skipped on first load, which has the intro)
  useEffect(() => {
    setMenuOpen(false);
    if (firstRender.current) { firstRender.current = false; return; }
    // Always scroll the destination page to the top on any route change.
    // usePageTop (in hooks.ts) handles the same via useLayoutEffect, but this
    // belt-and-suspenders call ensures it wins even if the browser's own scroll
    // restoration fires after the layout effect on early navigations.
    if (!location.hash) {
      jumpScroll(0);
    }
    setRouteChanging(true);
    const timer = window.setTimeout(() => setRouteChanging(false), 760);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  // Mobile menu: scroll lock, Escape, focus containment
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); toggleRef.current?.focus(); return; }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const focusables = [toggleRef.current, ...Array.from(menuRef.current.querySelectorAll<HTMLElement>('a'))].filter(Boolean) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [menuOpen]);

  // Keep canonical URL accurate for each route without changing document.title logic
  useEffect(() => {
    const cleanPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const href = `https://techins.in${cleanPath}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }, [location.pathname]);

  // Move focus to the page on navigation for keyboard / screen-reader users
  useEffect(() => {
    if (firstRender.current) return;
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const isActive = (path: string) => (path === '/' ? isHome : location.pathname === path);

  return (
    <div className="site-shell">
      <AmbientBackground theme={theme} />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      {introVisible && <CinematicIntro onDone={closeIntro} />}
      {routeChanging && (
        <div className="route-wipe" aria-hidden="true">
          <span />
          <TechinsMark className="route-wipe__logo" alt="" />
        </div>
      )}

      <header className={`site-nav ${scrolled || !isHome ? 'site-nav--scrolled' : ''}`}>
        <Link to="/" className="brand-lockup" aria-label="TECHINS home">
          <TechinsMark alt="TECHINS" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end className={`nav-link ${isActive(item.path) ? 'nav-link--active' : ''} ${item.cta ? 'nav-link--cta' : ''}`} aria-current={isActive(item.path) ? 'page' : undefined}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="theme-toggle" onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Light theme' : 'Dark theme'}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button ref={toggleRef} className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div id="mobile-menu" ref={menuRef} className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        <nav className="mobile-menu__inner" aria-label="Mobile navigation">
          <div className="mobile-menu__meta"><span className="wordmark">TECHINS</span> / Explore the ecosystem</div>
          {navItems.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              className="mobile-menu-link"
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${i * 40}ms` : '0ms' }}
              tabIndex={menuOpen ? 0 : -1}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              {item.label}
              <span className="menu-link-dot" aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>

      <main id="main" tabIndex={-1} className="page-frame" key={location.pathname}>
        <Outlet />
      </main>

      <footer className="site-footer site-footer--full">
        <div className="footer-top">
          <div className="footer-identity">
            <Link to="/" className="footer-brand" aria-label="TECHINS home"><TechinsMark alt="TECHINS" /></Link>
            <p className="footer-line">{BRAND_LINE}</p>
            <p className="footer-pillars">Education • Research • Technology • Innovation</p>
          </div>
          <div className="footer-columns">
            {footerColumns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2>{col.heading}</h2>
                <ul>{col.links.map((l) => <li key={l.label}><Link to={l.to}>{l.label}</Link></li>)}</ul>
              </nav>
            ))}
            <div className="footer-legal">
              <h2>Legal</h2>
              <ul>{legalLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div>
            <strong className="wordmark">TECHINS</strong>
            <a href={`https://${WEBSITE}`} target="_blank" rel="noopener noreferrer">{WEBSITE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <span>© <span className="wordmark">TECHINS</span>. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
