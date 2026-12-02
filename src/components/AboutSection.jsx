import { studioConfig } from '../config/studio';
import { useReveal } from '../hooks/useReveal';
import charminarPortrait from '../../Assets/CyJGiClvqdR-02.jpg';

export function AboutSection({ onNavigate }) {
  const [ref, isVisible] = useReveal();

  return (
    <>
      <section
        id="about"
        className="about-section"
        aria-labelledby="about-heading"
      >
        <div ref={ref} className={`about-story reveal-block${isVisible ? ' is-visible' : ''}`}>
          <span className="label-sm">07 / About the Studio</span>
          <h2 id="about-heading" className="h2">
            {studioConfig.brandName}
          </h2>
          <p className="about-copy">
            Based in {studioConfig.region}, Snap Shot Photography approaches weddings, pre-wedding stories, family milestones, and cultural gatherings with cinema-first framing, honest emotion, and DI colour finishing.
          </p>
          <p className="about-copy">
            Every celebration is photographed with respect for light, tradition, and the quiet unguarded expressions that make each story unmistakably yours.
          </p>

          <div className="about-founder-card">
            <div className="about-founder-meta">
              <span className="label-sm">Founder &amp; Lead Photographer</span>
              <strong>{studioConfig.founderName}</strong>
            </div>
            <a
              href={studioConfig.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              Instagram {studioConfig.founderInstagramHandle}
            </a>
          </div>

          <div className="about-photo-frame">
            <img
              src={charminarPortrait}
              alt="Couple framed beneath Charminar in Hyderabad during a morning shoot"
              width={1440}
              height={1800}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about-faq">
          <span className="label-sm">08 / Good to Know</span>
          <h3 className="h2" style={{ marginTop: '8px', fontSize: 'clamp(30px, 4vw, 54px)' }}>
            Planning Your Shoot
          </h3>

          <div className="faq-list">
            {studioConfig.faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>
                  <span>{faq.question}</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="colophon-cta" aria-labelledby="cta-heading">
        <div>
          <span className="label-sm" style={{ color: 'rgba(238, 226, 197, 0.85)' }}>
            Direct Bookings &amp; Availability
          </span>
          <h2 id="cta-heading" className="h1" style={{ marginTop: '10px' }}>
            Have a Date?
          </h2>
          <p style={{ marginTop: '16px', maxWidth: '46ch', lineHeight: 1.5 }}>
            Call, text on WhatsApp, or email directly with your event date, location, and coverage needs across {studioConfig.region}.
          </p>
          <div className="colophon-contact-line">
            <a href={studioConfig.phoneHref} className="editorial-link">
              {studioConfig.phoneDisplay}
            </a>
            <a href={studioConfig.emailHref} className="editorial-link">
              {studioConfig.email}
            </a>
          </div>
        </div>

        <div className="colophon-actions">
          <a
            href={studioConfig.phoneHref}
            className="editorial-btn"
            style={{ background: '#000', borderColor: '#000' }}
          >
            Call Now
          </a>
          <a
            href={`https://wa.me/${studioConfig.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="editorial-btn"
          >
            WhatsApp
          </a>
          <a
            href={studioConfig.emailHref}
            className="editorial-btn"
          >
            Email
          </a>
          <a
            href={studioConfig.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-btn"
          >
            YouTube
          </a>
          <a
            href={studioConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-btn"
          >
            Instagram
          </a>
        </div>

        <div className="colophon-bottom">
          <span>
            {studioConfig.brandName} &bull; Founder:{' '}
            <a
              href={studioConfig.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              {studioConfig.founderName} ({studioConfig.founderInstagramHandle})
            </a>
          </span>
          <button
            type="button"
            className="editorial-link"
            onClick={() => onNavigate('header')}
          >
            Back to Top
          </button>
        </div>
      </footer>
    </>
  );
}
