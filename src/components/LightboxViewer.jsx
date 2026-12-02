import { useEffect, useRef } from 'react';

export function LightboxViewer({ selection, setSelection, onEnquire }) {
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);

  const items = selection?.items || [];
  const index = selection?.index ?? 0;
  const current = items[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selection && !dialog.open) {
      dialog.showModal();
    } else if (!selection && dialog.open) {
      dialog.close();
    }
  }, [selection]);

  function move(delta) {
    if (!items.length) return;
    setSelection((prev) => {
      if (!prev) return null;
      return {
        items: prev.items,
        index: (prev.index + delta + prev.items.length) % prev.items.length,
      };
    });
  }

  function handleKeyDown(event) {
    if (!selection) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    }
  }

  function handleTouchStart(event) {
    touchStartX.current = event.changedTouches?.[0]?.clientX ?? null;
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 48) {
      move(diff < 0 ? 1 : -1);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="viewer-dialog"
      aria-labelledby="viewer-title"
      onClose={() => setSelection(null)}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          dialogRef.current.close();
        }
      }}
      onKeyDown={handleKeyDown}
    >
      {current && (
        <div className="viewer-shell">
          <div className="viewer-header">
            <div className="viewer-header-title">
              <h2 id="viewer-title">{current.title}</h2>
              <span>{current.subtitle || current.category || 'Snap Shot Photography'}</span>
            </div>
            <button
              type="button"
              className="viewer-close"
              aria-label="Close lightbox"
              onClick={() => dialogRef.current?.close()}
            >
              &times;
            </button>
          </div>

          <div
            className="viewer-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {current.poster ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                key={current.src}
                src={current.src}
                alt={current.alt || current.title}
              />
            )}
          </div>

          <div className="viewer-footer">
            <div className="viewer-nav-group">
              <button
                type="button"
                className="editorial-btn"
                onClick={() => move(-1)}
                disabled={items.length <= 1}
              >
                Prev
              </button>
              <span className="viewer-counter" aria-live="polite">
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="editorial-btn"
                onClick={() => move(1)}
                disabled={items.length <= 1}
              >
                Next
              </button>
            </div>

            <button
              type="button"
              className="editorial-btn editorial-btn--crimson"
              onClick={() => {
                const service = current.serviceName || 'Wedding Photography';
                dialogRef.current?.close();
                onEnquire(service);
              }}
            >
              Enquire Similar Shoot
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
