import { useEffect, useState } from 'react';
import { studioConfig } from '../config/studio';
import { servicesList } from '../data/services';
import contactBackdrop from '../../Assets/CuMc5VvPgXd-01.jpg';

const initialForm = {
  name: '',
  phone: '',
  service: servicesList[0].name,
  date: '',
  location: '',
  notes: '',
};

export function ContactDrawer({ isOpen, preselectedService, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (feedback) setFeedback('');
  }

  function validate() {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.service) {
      nextErrors.service = 'Please choose a service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function buildMessage() {
    const lines = [
      `Hello ${studioConfig.brandName},`,
      `I would like to enquire about a photography booking:`,
      `- Name: ${form.name.trim()}`,
      `- Phone: ${form.phone.trim()}`,
      `- Service: ${form.service}`,
      `- Event Date: ${form.date ? form.date : 'Flexible / To be decided'}`,
      `- Location: ${form.location.trim() || 'To be confirmed'}`,
    ];
    if (form.notes.trim()) {
      lines.push(`- Notes: ${form.notes.trim()}`);
    }
    return lines.join('\n');
  }

  function handleWhatsAppSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    const message = buildMessage();
    const encoded = encodeURIComponent(message);
    const targetNumber = studioConfig.whatsappNumber.replace(/\D/g, '');
    const waUrl = targetNumber
      ? `https://wa.me/${targetNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(message).catch(() => {});
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setFeedback(
      targetNumber
        ? 'Opening WhatsApp with your booking enquiry. Your summary has also been copied to the clipboard.'
        : 'Opening WhatsApp with your pre-filled enquiry brief and copied it to your clipboard. You can also paste it directly on Instagram DM.'
    );
  }

  async function handleCopyAndInstagram() {
    if (!validate()) return;
    const message = buildMessage();
    try {
      await navigator.clipboard.writeText(message);
      setFeedback(
        'Enquiry brief copied to clipboard. Paste it into your Instagram DM to Snap Shot Photography.'
      );
    } catch {
      setFeedback('Opening Instagram. Please share your date, location, and service in a message.');
    }
    window.open(studioConfig.instagramUrl, '_blank', 'noopener,noreferrer');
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
          <span className="nav-brand-sub">Bookings</span>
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
          <span className="label-sm">Check Availability &amp; Pricing</span>
          <h2 id="contact-drawer-title" className="h1">
            Let&rsquo;s Plan<br />Your Shoot
          </h2>

          <div className="h3 contact-subtitles">
            <span>Inquiries</span>
            <span>Weddings &amp; Events</span>
            <span>{studioConfig.region}</span>
          </div>

          <p className="about-copy">
            Complete the enquiry brief to send your event details directly via WhatsApp or copy the brief to message us on Instagram.
          </p>

          <div className="contact-direct-links">
            <a
              href={studioConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              Instagram {studioConfig.instagramHandle}
            </a>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleWhatsAppSubmit} noValidate>
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="booking-name">Customer Name *</label>
              <input
                id="booking-name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="booking-phone">Phone Number *</label>
              <input
                id="booking-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98XXX XXXXX"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                required
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="booking-service">Photography Service *</label>
              <select
                id="booking-service"
                value={form.service}
                onChange={(e) => handleChange('service', e.target.value)}
              >
                {servicesList.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
                <option value="Other Photography Services">Other Photography Services</option>
              </select>
              {errors.service && <span className="field-error">{errors.service}</span>}
            </div>

            <div className="field">
              <label htmlFor="booking-date">Event Date</label>
              <input
                id="booking-date"
                type="date"
                value={form.date}
                onChange={(e) => handleChange('date', e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="booking-location">Event Location</label>
            <input
              id="booking-location"
              type="text"
              placeholder="City, venue, or destination (Telangana / Andhra Pradesh)"
              value={form.location}
              onChange={(e) => handleChange('location', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="booking-notes">Additional Requirements</label>
            <textarea
              id="booking-notes"
              placeholder="Coverage days, photography + cinema film, haldi/sangeet, or shoot vision..."
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
            />
          </div>

          {feedback && (
            <div className="booking-feedback" role="status" aria-live="polite">
              {feedback}
            </div>
          )}

          <div className="booking-actions">
            <button type="submit" className="editorial-btn editorial-btn--crimson">
              Enquire on WhatsApp
            </button>
            <button
              type="button"
              className="editorial-btn"
              onClick={handleCopyAndInstagram}
            >
              Copy &amp; Message on Instagram
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
