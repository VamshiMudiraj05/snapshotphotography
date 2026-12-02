import { useEffect, useState } from 'react';
import { studioConfig } from '../config/studio';
import contactBackdrop from '../../Assets/CuMc5VvPgXd-01.jpg';

export function ContactDrawer({ isOpen, preselectedService, onClose }) {
  const [copied, setCopied] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const serviceNote = preselectedService
    ? `Hello ${studioConfig.brandName}, I would like to book ${preselectedService}.`
    : `Hello ${studioConfig.brandName}, I would like to check availability and booking details.`;

  const whatsappHref = `https://wa.me/${studioConfig.whatsappNumber}?text=${encodeURIComponent(serviceNote)}`;
  const mailHref = `${studioConfig.emailHref}?subject=${encodeURIComponent(
    preselectedService ? `Booking: ${preselectedService}` : 'Photography Booking'
  )}&body=${encodeURIComponent(serviceNote)}`;

  async function copyValue(label, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(`${label} copied: ${value}`);
    } catch {
      setCopied(`${label}: ${value}`);
    }
  }

  return (
    <section
      id="contact"
      className={isOpen ? 'is-open' : ''}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="contact-drawer-title"
    >
      <div className="contact-bg-wrap" aria-hidden="true">
        <img src={contactBackdrop} alt="" loading="lazy" />
      </div>

      <div className="contact-nav">
        <span className="nav-brand">
          <span>{studioConfig.shortBrand}</span>
          <span className="nav-brand-sub">Direct Bookings</span>
        </span>
        <button
          type="button"
          className="editorial-link"
          onClick={onClose}
          aria-label="Close booking drawer"
        >
          Close &times;
        </button>
      </div>

      <div className="contact-inner">
        <div className="contact-left">
          <span className="label-sm">Direct Booking &bull; {studioConfig.region}</span>
          <h2 id="contact-drawer-title" className="h1">
            Let&rsquo;s Plan<br />Your Shoot
          </h2>

          <div className="h3 contact-subtitles">
            <span>Call Directly</span>
            <span>WhatsApp Text</span>
            <span>Email Booking</span>
          </div>

          <p className="about-copy">
            Reach us directly by phone, WhatsApp, or email with your event date, location, and coverage needs.
          </p>

          <div className="contact-direct-links">
            <a
              href={studioConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              Studio Instagram
            </a>
            <a
              href={studioConfig.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              YouTube
            </a>
            <a
              href={studioConfig.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              Founder {studioConfig.founderInstagramHandle}
            </a>
          </div>
        </div>

        <div className="booking-direct-card">
          {preselectedService && (
            <span className="booking-context-badge">
              Selected Service: {preselectedService}
            </span>
          )}

          <div className="booking-channel" style={{ paddingTop: 0, borderTop: 0 }}>
            <span className="label-sm">Call or Text on WhatsApp</span>
            <a href={studioConfig.phoneHref} className="booking-channel-value">
              {studioConfig.phoneDisplay}
            </a>
            <div className="booking-actions">
              <a href={studioConfig.phoneHref} className="editorial-btn editorial-btn--crimson">
                Call Now
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="editorial-btn"
              >
                Text on WhatsApp
              </a>
              <button
                type="button"
                className="editorial-btn"
                onClick={() => copyValue('Phone number', studioConfig.phoneDisplay)}
              >
                Copy Number
              </button>
            </div>
          </div>

          <div className="booking-channel">
            <span className="label-sm">Email</span>
            <a href={mailHref} className="booking-channel-value">
              {studioConfig.email}
            </a>
            <div className="booking-actions">
              <a href={mailHref} className="editorial-btn">
                Send Email
              </a>
              <button
                type="button"
                className="editorial-btn"
                onClick={() => copyValue('Email', studioConfig.email)}
              >
                Copy Email
              </button>
            </div>
          </div>

          {copied && (
            <div className="booking-feedback" role="status" aria-live="polite">
              {copied}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
