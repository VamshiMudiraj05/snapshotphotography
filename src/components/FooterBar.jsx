import { studioConfig } from '../config/studio';

export function FooterBar({ activeSectionLabel, onOpenContact }) {
  return (
    <aside id="footer-rail" aria-label="Quick studio links">
      <div id="footer-rail-left">
        <a
          href={studioConfig.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="editorial-link"
        >
          Instagram
        </a>
        <button
          type="button"
          className="editorial-link"
          onClick={() => onOpenContact('')}
        >
          WhatsApp Enquiry
        </button>
        <span className="label-sm">{studioConfig.region}</span>
      </div>

      <div id="footer-rail-right" className="label-sm">
        {activeSectionLabel} &bull; Scroll
      </div>
    </aside>
  );
}
