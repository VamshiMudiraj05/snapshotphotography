import { studioConfig } from '../config/studio';

export function FooterBar({ activeSectionLabel }) {
  return (
    <aside id="footer-rail" aria-label="Quick studio links">
      <div id="footer-rail-left">
        <a href={studioConfig.phoneHref} className="editorial-link">
          {studioConfig.phoneDisplay}
        </a>
        <a
          href={`https://wa.me/${studioConfig.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="editorial-link"
        >
          WhatsApp
        </a>
        <a href={studioConfig.emailHref} className="editorial-link">
          Email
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
          href={studioConfig.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="editorial-link"
        >
          Instagram
        </a>
      </div>

      <div id="footer-rail-right" className="label-sm">
        {activeSectionLabel} &bull; Scroll
      </div>
    </aside>
  );
}
