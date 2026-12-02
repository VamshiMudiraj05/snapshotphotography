import { studioConfig } from '../config/studio';
import { useReveal } from '../hooks/useReveal';
import charminarPortrait from '../../Assets/CyJGiClvqdR-02.jpg';

export function AboutSection({ onOpenContact, onNavigate }) {
  const [ref, isVisible] = useReveal({ threshold: 0.08 });

  return (
    <>
      <section
        id="about"
        ref={ref}
        className={`about-section reveal-block${isVisible ? ' is-visible' : ''}`}
        aria-labelledby="about-heading"
      >
        <div className="about-story">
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
            Bookings &amp; Availability
          </span>
          <h2 id="cta-heading" className="h1" style={{ marginTop: '10px' }}>
            Have a Date?
          </h2>
          <p style={{ marginTop: '16px', maxWidth: '42ch', lineHeight: 1.5 }}>
            Share your event date, venue, and preferred coverage so we can check availability across {studioConfig.region}.
          </p>
        </div>

        <div className="colophon-actions">
          <button
            type="button"
            className="editorial-btn"
            style={{ background: '#000', borderColor: '#000' }}
            onClick={() => onOpenContact('Wedding Photography')}
          >
            Open Booking Enquiry
          </button>
          <a
            href={studioConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-btn"
          >
            Instagram {studioConfig.instagramHandle}
          </a>
        </div>

        <div className="colophon-bottom">
          <span>{studioConfig.brandName} &bull; {studioConfig.region}</span>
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
