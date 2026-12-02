import { useEffect, useMemo, useState } from 'react';
import { filmsCatalog, portfolioCategories, portfolioItems } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

function getInitialCount() {
  if (typeof window === 'undefined') return 6;
  return window.innerWidth <= 640 ? 4 : 6;
}

export function PortfolioSection({ activeCategory, onCategoryChange, onOpenViewer }) {
  const [headerRef, headerVisible] = useReveal();
  const [expanded, setExpanded] = useState(false);
  const [initialCount, setInitialCount] = useState(getInitialCount);

  useEffect(() => {
    const onResize = () => setInitialCount(getInitialCount());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setExpanded(false);
  }, [activeCategory]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'films') {
      return filmsCatalog.map((film) => ({
        ...film,
        subtitle: film.grade,
        serviceName: 'Cinematography & Videography',
        aspect: 'portrait',
        isFilm: true,
      }));
    }
    if (activeCategory === 'all') {
      // Surface one standout work from each category first when viewing All Work
      const order = ['weddings', 'pre-wedding', 'birthdays', 'portraits', 'events'];
      const leadIds = new Set();
      const leads = [];
      for (const cat of order) {
        const match = portfolioItems.find((item) => item.category === cat);
        if (match) {
          leadIds.add(match.id);
          leads.push(match);
        }
      }
      return [...leads, ...portfolioItems.filter((item) => !leadIds.has(item.id))];
    }
    return portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const hasMore = filteredItems.length > initialCount;
  const visibleItems = expanded ? filteredItems : filteredItems.slice(0, initialCount);
  const remainingCount = filteredItems.length - visibleItems.length;

  return (
    <section
      id="portfolio"
      className="portfolio-section"
      aria-labelledby="portfolio-heading"
    >
      <div
        ref={headerRef}
        className={`portfolio-header reveal-block${headerVisible ? ' is-visible' : ''}`}
      >
        <div>
          <span className="label-sm">05 / Curated Archive</span>
          <h2 id="portfolio-heading" className="h2" style={{ marginTop: '8px' }}>
            Selected Portfolio
          </h2>
          <p className="label-sm" style={{ marginTop: '10px' }} aria-live="polite">
            Showing {visibleItems.length} of {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'Work' : 'Works'}
          </p>
        </div>
      </div>

      <div className="portfolio-filters" role="tablist" aria-label="Portfolio categories">
        {portfolioCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            className={`filter-tab${activeCategory === cat.id ? ' is-active' : ''}`}
            onClick={() => onCategoryChange(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {visibleItems.map((item, idx) => {
          const mediaSrc = item.isFilm ? item.poster : item.src;
          return (
            <button
              key={item.id}
              type="button"
              className="portfolio-card"
              onClick={() => onOpenViewer(filteredItems, idx)}
              aria-label={`Open ${item.title}`}
            >
              <div className={`portfolio-card-media portfolio-card-media--${item.aspect || 'portrait'}`}>
                <img
                  src={mediaSrc}
                  alt={item.alt}
                  width={item.width || 1440}
                  height={item.height || 1800}
                  loading="lazy"
                  decoding="async"
                />
                {item.isFilm && (
                  <span className="film-play-badge" style={{ width: 48, height: 48, fontSize: 14 }} aria-hidden="true">
                    &#9654;
                  </span>
                )}
              </div>
              <div className="portfolio-card-info">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </div>
            </button>
          );
        })}
      </div>

      {hasMore && (
        <div className="portfolio-more-wrap">
          <button
            type="button"
            className="editorial-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded
              ? 'Show Less'
              : `Show More (+${remainingCount} ${remainingCount === 1 ? 'Work' : 'Works'})`}
          </button>
        </div>
      )}
    </section>
  );
}
