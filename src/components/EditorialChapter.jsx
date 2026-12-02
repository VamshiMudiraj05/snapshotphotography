import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

function ChapterCard({ chapter, onOpenViewer }) {
  const [activeStill, setActiveStill] = useState(0);
  const [hoverMotion, setHoverMotion] = useState(false);

  const currentStill = chapter.cardStills[activeStill];

  return (
    <div>
      <div
        className={`chapter-card${chapter.cardVideo ? ' has-motion' : ''}${hoverMotion ? ' is-motion-active' : ''}`}
        onMouseEnter={() => setHoverMotion(true)}
        onMouseLeave={() => setHoverMotion(false)}
      >
        <img
          src={currentStill.src}
          alt={currentStill.alt}
          loading="lazy"
          decoding="async"
        />

        {chapter.cardVideo && hoverMotion && (
          <video
            src={chapter.cardVideo}
            muted
            autoPlay
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        )}

        <div className="chapter-card-actions">
          <button
            type="button"
            className="card-chip"
            onClick={() =>
              onOpenViewer(
                chapter.cardStills.map((s) => ({
                  ...s,
                  category: chapter.eyebrow,
                })),
                activeStill
              )
            }
          >
            Expand Frame
          </button>
          {chapter.cardVideo && (
            <button
              type="button"
              className="card-chip"
              aria-pressed={hoverMotion}
              onClick={() => setHoverMotion((prev) => !prev)}
            >
              {hoverMotion ? 'Still' : 'Motion'}
            </button>
          )}
        </div>
      </div>

      <div className="chapter-thumbs" role="group" aria-label={`${chapter.titleLines.join(' ')} stills`}>
        {chapter.cardStills.map((still, idx) => (
          <button
            key={still.src}
            type="button"
            className="chapter-thumb-btn"
            aria-pressed={activeStill === idx}
            aria-label={still.title}
            onClick={() => {
              setActiveStill(idx);
              setHoverMotion(false);
            }}
          >
            <img src={still.src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function EditorialChapter({ chapter, onOpenViewer, onSelectCategory }) {
  const [ref, isVisible] = useReveal({ threshold: 0.14 });
  const variantClass = `chapter--${chapter.variant}`;

  const metadataBlock = (
    <div>
      <span className="label-sm">{chapter.eyebrow}</span>
      <div className={`h3 stagger-rows${isVisible ? ' is-visible' : ''}`} style={{ marginTop: '10px' }}>
        {chapter.rows.map((row, idx) => (
          <div key={idx} className="row">
            {row.map((token, tIdx) => (
              <span key={tIdx}>{token}</span>
            ))}
          </div>
        ))}
      </div>
      <p className="chapter-summary">{chapter.summary}</p>
      <div style={{ marginTop: '18px' }}>
        <button
          type="button"
          className="editorial-link"
          onClick={() => onSelectCategory(chapter.id === 'milestones' ? 'birthdays' : chapter.id)}
        >
          View {chapter.id === 'milestones' ? 'Milestones & Portraits' : chapter.titleLines.join(' ')} Archive
        </button>
      </div>
    </div>
  );

  const titleBlock = (
    <div className="chapter-title-wrap">
      <h2 className="h1 chapter-title">
        {chapter.titleLines.map((line, i) => (
          <span key={i} className="line">
            {line}
          </span>
        ))}
      </h2>
    </div>
  );

  if (chapter.variant === 'eder') {
    return (
      <section
        id={chapter.id}
        ref={ref}
        className={`chapter ${variantClass}${isVisible ? ' is-visible' : ''}`}
      >
        <div className="chapter-bg">
          <img src={chapter.backdrop.src} alt={chapter.backdrop.alt} loading="lazy" decoding="async" />
        </div>
        {titleBlock}
        <div className="chapter-right">
          {metadataBlock}
          <div style={{ marginTop: '28px' }}>
            <ChapterCard chapter={chapter} onOpenViewer={onOpenViewer} />
          </div>
        </div>
      </section>
    );
  }

  if (chapter.variant === 'diego') {
    return (
      <section
        id={chapter.id}
        ref={ref}
        className={`chapter ${variantClass}${isVisible ? ' is-visible' : ''}`}
      >
        <div className="chapter-bg">
          <img src={chapter.backdrop.src} alt={chapter.backdrop.alt} loading="lazy" decoding="async" />
        </div>
        {titleBlock}
        <div className="chapter-center">
          <ChapterCard chapter={chapter} onOpenViewer={onOpenViewer} />
        </div>
        <div className="chapter-right">{metadataBlock}</div>
      </section>
    );
  }

  return (
    <section
      id={chapter.id}
      ref={ref}
      className={`chapter ${variantClass}${isVisible ? ' is-visible' : ''}`}
    >
      <div className="chapter-bg">
        <img src={chapter.backdrop.src} alt={chapter.backdrop.alt} loading="lazy" decoding="async" />
      </div>
      <div className="chapter-left">{metadataBlock}</div>
      {titleBlock}
      <div className="chapter-right">
        <ChapterCard chapter={chapter} onOpenViewer={onOpenViewer} />
      </div>
    </section>
  );
}
