import { useMemo } from 'react';
import { filmsCatalog, portfolioCategories, portfolioItems } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function PortfolioSection({ activeCategory, onCategoryChange, onOpenViewer }) {
  const [ref, isVisible] = useReveal({ threshold: 0.06 });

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
      return portfolioItems;
    }
    return portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      ref={ref}
      className={`portfolio-section reveal-block${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="portfolio-heading"
    >
      <div className="portfolio-header">
        <div>
          <span className="label-sm">05 / Curated Archive</span>
          <h2 id="portfolio-heading" className="h2" style={{ marginTop: '8px' }}>
            Selected Portfolio
          </h2>
          <p className="label-sm" style={{ marginTop: '10px' }} aria-live="polite">
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'Work' : 'Works'}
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
        {filteredItems.map((item, idx) => {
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
    </section>
  );
}
