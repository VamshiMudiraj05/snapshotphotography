import { useState } from 'react';
import { studioConfig } from '../config/studio';
import { filmsCatalog } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function FilmsShowcase({ onOpenViewer }) {
  const [ref, isVisible] = useReveal();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = filmsCatalog[featuredIndex];

  return (
    <section
      id="films"
      ref={ref}
      className={`films-section${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="films-heading"
    >
      <div className="films-top-grid">
        <div className="films-left">
          <span className="label-sm">04 / Cinematic Expert &bull; DI Colour Grading</span>
          <h2 id="films-heading" className="h1 chapter-title films-title">
            <span className="line">Cinematic</span>
            <span className="line">Expert</span>
            <span className="line">Motion</span>
          </h2>

          <div className={`h3 stagger-rows${isVisible ? ' is-visible' : ''}`}>
            <div className="row">
              <span>Wedding Films</span>
              <span>( DI Grade )</span>
            </div>
            <div className="row">
              <span>Pre-Wedding Reels &amp; Highlights</span>
            </div>
          </div>

          <div className="films-divider">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
              <span className="h3">Select a Film</span>
              <a
                href={studioConfig.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link"
                style={{ fontSize: '12px' }}
              >
                Watch More on YouTube &rarr;
              </a>
            </div>
            {/* Exact reference hand-drawn hairline stroke */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 479 4" aria-hidden="true">
              <path d="M.5 2h2.3m76 .2h1m-4.8 0h1m5.5 0h2M73 2.2h-3L10.7 2M86 2H95m2.4 0h60.1m2 0h2.4m1.6 0h3.7m2-.1h25.2m2.3 0h2.3m2.2 0h3m1.8 0h10.2m3.5 0h14.3m1.8 0h5M4.6 2h2.9m1.3 0h.6m292.1 0h21.3m7.2 0h-1.8m14.3 0h.8m5.7 0h-4.1M367 2h22.5m5.5 0h3.5m4 0H460m1.5 0h1m2 0h3m3.5 0h2m2 0h.8m1.7 0h1.5" />
            </svg>
          </div>

          <div className="films-selector-list">
            {filmsCatalog.map((film, idx) => (
              <button
                key={film.id}
                type="button"
                className={`editorial-link film-selector-item${featuredIndex === idx ? ' is-active is-selected' : ''}`}
                onMouseEnter={() => setFeaturedIndex(idx)}
                onClick={() => setFeaturedIndex(idx)}
              >
                {film.title}
              </button>
            ))}
          </div>
        </div>

        <div className="films-feature">
          <button
            type="button"
            className="film-feature-frame"
            onClick={() => onOpenViewer(filmsCatalog, featuredIndex)}
            aria-label={`Play film: ${featured.title}`}
          >
            <img
              src={featured.poster}
              alt={featured.alt}
              loading="lazy"
              decoding="async"
            />
            <span className="film-play-badge" aria-hidden="true">
              &#9654;
            </span>
          </button>
          <div className="film-feature-caption">
            <div>
              <strong style={{ textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                {featured.title}
              </strong>
              <div className="label-sm" style={{ marginTop: '4px' }}>
                {featured.category} &bull; {featured.grade}
              </div>
            </div>
            <button
              type="button"
              className="editorial-link"
              onClick={() => onOpenViewer(filmsCatalog, featuredIndex)}
            >
              Play Film
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable Film Reel Strip */}
      <div className="films-strip" role="list" aria-label="All cinematic films">
        {filmsCatalog.map((film, idx) => (
          <button
            key={film.id}
            type="button"
            role="listitem"
            className="film-strip-card"
            onClick={() => onOpenViewer(filmsCatalog, idx)}
          >
            <img src={film.poster} alt={film.alt} loading="lazy" decoding="async" />
            <span className="film-play-badge" style={{ width: 46, height: 46, fontSize: 14 }} aria-hidden="true">
              &#9654;
            </span>
            <div className="film-strip-meta">
              <strong>{film.title}</strong>
              <span>{film.category}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
