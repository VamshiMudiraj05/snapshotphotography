import { useEffect } from 'react';
import { studioConfig } from '../config/studio';

export function Navbar({
  sections,
  activeIndex,
  scrollProgress,
  menuOpen,
  setMenuOpen,
  onOpenContact,
  onNavigate,
}) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  const prevIndex = (activeIndex - 1 + sections.length) % sections.length;
  const nextIndex = (activeIndex + 1) % sections.length;

  return (
    <>
      <header id="nav" aria-label="Primary navigation">
        <a
          href="#header"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('header');
          }}
        >
          <span>{studioConfig.shortBrand}</span>
          <span className="nav-brand-sub">Photography</span>
        </a>

        <nav id="nav-right" aria-label="Section links">
          <button
            type="button"
            className="editorial-link"
            onClick={() => onOpenContact('')}
          >
            Book a shoot
          </button>

          <div className="items">
            {sections.map((section, idx) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`editorial-link${activeIndex === idx ? ' is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section.id);
                }}
              >
                {section.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="nav-mobile-actions">
          <button
            type="button"
            className="nav-mobile-btn editorial-link"
            onClick={() => onOpenContact('')}
          >
            Book
          </button>
          <button
            type="button"
            className="nav-mobile-btn editorial-link"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {/* Mobile Bottom Progress & Section Stepper (#nav-mobile from UI Reference) */}
      <nav id="nav-mobile" aria-label="Mobile section stepper">
        <div id="nav-mobile-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.06, scrollProgress)})` }} />
        </div>
        <div id="nav-mobile-bottom">
          <button
            type="button"
            className="nav-mobile-step"
            aria-label={`Previous section: ${sections[prevIndex].label}`}
            onClick={() => onNavigate(sections[prevIndex].id)}
          >
            (
          </button>
          <button
            type="button"
            id="nav-mobile-items"
            aria-label="Open section menu"
            onClick={() => setMenuOpen(true)}
          >
            <div
              id="nav-mobile-items-content"
              style={{ transform: `translateY(-${activeIndex * 1.25}em)` }}
            >
              {sections.map((section) => (
                <span key={section.id}>{section.label}</span>
              ))}
            </div>
          </button>
          <button
            type="button"
            className="nav-mobile-step"
            aria-label={`Next section: ${sections[nextIndex].label}`}
            onClick={() => onNavigate(sections[nextIndex].id)}
          >
            )
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Section Menu */}
      <div
        id="mobile-menu-drawer"
        className={`mobile-menu-overlay${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-top">
          <span className="nav-brand">
            <span>{studioConfig.shortBrand}</span>
            <span className="nav-brand-sub">{studioConfig.region}</span>
          </span>
          <button
            type="button"
            className="nav-mobile-btn editorial-link"
            onClick={() => setMenuOpen(false)}
          >
            Close
          </button>
        </div>

        <div className="mobile-menu-links">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onNavigate(section.id);
              }}
            >
              {section.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact('');
            }}
          >
            Book a Shoot
          </button>
        </div>

        <div className="mobile-menu-footer">
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href={studioConfig.instagramUrl} target="_blank" rel="noreferrer" className="editorial-link">
              Instagram
            </a>
            <a href={studioConfig.youtubeUrl} target="_blank" rel="noreferrer" className="editorial-link">
              YouTube
            </a>
            <a href={studioConfig.founderInstagramUrl} target="_blank" rel="noreferrer" className="editorial-link">
              Founder
            </a>
          </div>
          <span>{studioConfig.shortRegion}</span>
        </div>
      </div>
    </>
  );
}
