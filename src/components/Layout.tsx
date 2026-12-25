import TechinsMark from '@/components/TechinsMark';
import CinematicIntro from '@/components/CinematicIntro';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import AmbientBackground from '@/components/AmbientBackground';
import { navItems, sectorNavItems, footerColumns, legalLinks, CONTACT_EMAIL, WEBSITE, BRAND_LINE } from '@/lib/data';
import { useScrollProgress, useScrolled, usePageTop } from '@/lib/hooks';

import { applyRouteMetadata } from '@/lib/seo';

const INTRO_KEY = 'techins-intro-seen';

export default function Layout() {
  const [introVisible, setIntroVisible] = useState(() => {
    try { return sessionStorage.getItem(INTRO_KEY) !== '1'; } catch { return true; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [mobileSectorsOpen, setMobileSectorsOpen] = useState(false);
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sectorsRef = useRef<HTMLDivElement>(null);
  const sectorsTriggerRef = useRef<HTMLButtonElement>(null);
  const scrollProgress = useScrollProgress();
  const scrolled = useScrolled();
  const { theme, toggle } = useTheme();
  usePageTop();

  const closeSectors = useCallback(() => setSectorsOpen(false), []);

  const closeIntro = useCallback(() => {
    try { sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* storage unavailable */ }
    setIntroVisible(false);
  }, []);

  // Close sectors dropdown on outside click or Escape
  useEffect(() => {
    if (!sectorsOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { closeSectors(); sectorsTriggerRef.current?.focus(); } };
    const onPointer = (e: MouseEvent) => {
      if (sectorsRef.current && !sectorsRef.current.contains(e.target as Node)) closeSectors();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onPointer); };
  }, [sectorsOpen, closeSectors]);

  // Route changes must not cover content or override browser history restoration.
  useEffect(() => {
    setMenuOpen(false);
    setSectorsOpen(false);
    setMobileSectorsOpen(false);
  }, [location.pathname, location.hash]);

  // Release the mobile scroll lock if the viewport crosses the desktop breakpoint.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) { setMenuOpen(false); setMobileSectorsOpen(false); }
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  // Mobile menu: scroll lock, Escape, focus containment
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); toggleRef.current?.focus(); return; }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const focusables = [toggleRef.current, ...Array.from(menuRef.current.querySelectorAll<HTMLElement>('a, button'))].filter((element): element is HTMLElement => element !== null && element.tabIndex >= 0);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [menuOpen]);

  useEffect(() => {
    applyRouteMetadata(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const isActive = (path: string) => path === '/courses' ? location.pathname === path || location.pathname.startsWith('/courses/') : location.pathname === path;
  const isSectorActive = ['/edutins', '/resins', '/innovins', '/systins'].includes(location.pathname);

  return (
    <div className="site-shell">
      <AmbientBackground theme={theme} />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      {introVisible && <CinematicIntro onDone={closeIntro} />}
      <header className={`site-nav ${scrolled || !isHome ? 'site-nav--scrolled' : ''}`}>
        <Link to="/" className="brand-lockup" aria-label="TECHINS home">
          <TechinsMark alt="TECHINS" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            item.label === 'Courses' ? (
              // Render Courses first, then Sectors dropdown immediately after Courses
              <span key="courses-sectors-group" className="sectors-dropdown-group">
                <NavLink key={item.path} to={item.path} end className={`nav-link ${isActive(item.path) ? 'nav-link--active' : ''} ${item.cta ? 'nav-link--cta' : ''}`} aria-current={isActive(item.path) ? 'page' : undefined}>
                  {item.label}
                </NavLink>

                {/* ── Sectors dropdown ── */}
                <div
                  ref={sectorsRef}
                  className="sectors-dropdown"
                >
                  <button
                    ref={sectorsTriggerRef}
                    className={`nav-link sectors-trigger ${isSectorActive ? 'nav-link--active' : ''}`}
                    aria-expanded={sectorsOpen}
                    aria-controls="desktop-sector-links"
                    onClick={() => setSectorsOpen((o) => !o)}
                  >
                    Sectors
                    <ChevronDown size={13} className={`sectors-chevron ${sectorsOpen ? 'sectors-chevron--open' : ''}`} aria-hidden="true" />
                  </button>

                  <div
                    className={`sectors-panel ${sectorsOpen ? 'sectors-panel--open' : ''}`}
                    id="desktop-sector-links"
                    aria-hidden={!sectorsOpen}
                  >
                    <p className="sectors-panel__heading" aria-hidden="true">Sectors</p>
                    <div className="sectors-panel__grid">
                      {sectorNavItems.map((s) => (
                        <NavLink
                          key={s.path}
                          to={s.path}
                          tabIndex={sectorsOpen ? 0 : -1}
                          className={`sectors-panel__item ${location.pathname === s.path ? 'sectors-panel__item--active' : ''}`}
                          onClick={closeSectors}
                        >
                          {s.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              </span>
            ) : (
              <NavLink key={item.path} to={item.path} end className={`nav-link ${isActive(item.path) ? 'nav-link--active' : ''} ${item.cta ? 'nav-link--cta' : ''}`} aria-current={isActive(item.path) ? 'page' : undefined}>
                {item.label}
              </NavLink>
            )
          ))}
        </nav>
        <button ref={toggleRef} className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div id="mobile-menu" aria-hidden={!menuOpen} ref={menuRef} className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
      <nav className="mobile-menu__inner" aria-label="Mobile navigation">
          <div className="mobile-menu__meta"><span className="wordmark">TECHINS</span> / Explore the ecosystem</div>
          {navItems.map((item) => {
            // Render Sectors accordion immediately after Courses in mobile menu
            const afterCourses = item.label === 'Courses';
            return (
              <span key={item.path}>
                <Link
                  to={item.path}
                  className={`mobile-menu-link ${item.cta ? 'mobile-menu-link--cta' : ''}`}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                >
                  {item.label}
                  <span className="menu-link-dot" aria-hidden="true" />
                </Link>
                {afterCourses && (
                  <span className="mobile-sectors-group">
                    <button
                      className={`mobile-menu-link mobile-sectors-trigger ${isSectorActive ? 'mobile-menu-link--active' : ''}`}
                      onClick={() => setMobileSectorsOpen((o) => !o)}
                      aria-expanded={mobileSectorsOpen}
                      aria-controls="mobile-sector-links"
                      tabIndex={menuOpen ? 0 : -1}
                    >
                      Sectors
                      <ChevronDown size={16} className={`sectors-chevron ${mobileSectorsOpen ? 'sectors-chevron--open' : ''}`} aria-hidden="true" />
                    </button>
                    <div id="mobile-sector-links" aria-hidden={!mobileSectorsOpen} className={`mobile-sectors-accordion ${mobileSectorsOpen ? 'mobile-sectors-accordion--open' : ''}`}>
                      {sectorNavItems.map((s) => (
                        <Link
                          key={s.path}
                          to={s.path}
                          className={`mobile-sector-link ${location.pathname === s.path ? 'mobile-sector-link--active' : ''}`}
                          onClick={() => { setMenuOpen(false); setMobileSectorsOpen(false); }}
                          tabIndex={menuOpen && mobileSectorsOpen ? 0 : -1}
                          aria-current={location.pathname === s.path ? 'page' : undefined}
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </span>
                )}
              </span>
            );
          })}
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

      <button
        type="button"
        className="theme-toggle theme-toggle--floating"
        onClick={toggle}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
      >
        {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
      </button>
    </div>
  );
}
