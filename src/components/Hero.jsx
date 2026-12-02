import { useState } from 'react';
import { studioConfig } from '../config/studio';
import { heroMedia, filmsCatalog } from '../data/portfolio';

const wordOne = ['S', 'N', 'A', 'P'];
const wordTwo = ['S', 'H', 'O', 'T'];

export function Hero({ onOpenViewer, onOpenContact, onNavigate }) {
  const [motionPlaying, setMotionPlaying] = useState(false);

  return (
    <section id="header" className="hero-header" aria-labelledby="hero-heading">
      <img
        className="hero-bg-image"
        src={heroMedia.poster}
        alt={heroMedia.posterAlt}
        fetchPriority="high"
        width={1440}
        height={959}
      />

      {motionPlaying && (
        <video
          className="hero-bg-video"
          src={heroMedia.video}
          poster={heroMedia.poster}
          muted
          autoPlay
          loop
          playsInline
          aria-hidden="true"
        />
      )}

      <div className="hero-crimson-wash" aria-hidden="true" />
      <div className="hero-crimson-tint" aria-hidden="true" />

      <div className="hero-center">
        <h1 id="hero-heading" className="h1 hero-title" aria-label={studioConfig.brandName}>
          <span className="word-group" aria-hidden="true">
            {wordOne.map((char, i) => (
              <span key={i} className="glyph">
                {char}
              </span>
            ))}
          </span>
          <span className="word-group" aria-hidden="true">
            {wordTwo.map((char, i) => (
              <span key={i} className="glyph">
                {char}
              </span>
            ))}
          </span>
        </h1>
      </div>

      {/* Desktop Asymmetric Metadata Block (matches UI Reference .header-subtitle) */}
      <div className="hero-subtitle-grid">
        <div className="h3 line-right">{studioConfig.region}</div>
        <div className="h3 line-center">Weddings &bull; Pre-Wedding</div>
        <div className="h3">Cinematic Expert &amp; Portraits</div>
        <div className="hero-controls">
          <button
            type="button"
            className="editorial-btn"
            onClick={() => onOpenViewer(filmsCatalog, 0)}
          >
            Watch Showreel
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => setMotionPlaying((prev) => !prev)}
          >
            {motionPlaying ? 'Pause Motion' : 'Play Motion'}
          </button>
          <button
            type="button"
            className="editorial-btn editorial-btn--crimson"
            onClick={() => onOpenContact('Wedding Photography')}
          >
            Book a Shoot
          </button>
        </div>
      </div>

      {/* Dedicated Mobile Bottom Hero Content */}
      <div className="hero-mobile-meta">
        <div className="hero-mobile-lines">
          <span>{studioConfig.tagline}</span>
          <span>{studioConfig.region}</span>
        </div>
        <div className="hero-mobile-actions">
          <button
            type="button"
            className="editorial-btn editorial-btn--crimson"
            onClick={() => onOpenContact('Wedding Photography')}
          >
            Book a Shoot
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => onNavigate('portfolio')}
          >
            Portfolio
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={() => onOpenViewer(filmsCatalog, 0)}
          >
            Showreel
          </button>
        </div>
      </div>
    </section>
  );
}
