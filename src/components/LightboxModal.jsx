import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import './LightboxModal.css';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const isOpen = currentIndex !== null && currentIndex >= 0 && items[currentIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      document.body.classList.add('modal-open');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      document.body.classList.remove('modal-open');
      if (dialog.open) {
        dialog.close();
      }
    }

    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, currentIndex, items.length, onNavigate]);

  const current = isOpen ? items[currentIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={current ? `Gallery preview: ${current.title}` : 'Gallery preview'}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {current && (
        <div className="lightbox__panel">
          <div className="lightbox__image-wrap">
            <img
              src={current.image}
              alt={current.alt}
              width={current.width}
              height={current.height}
              decoding="async"
              className="lightbox__image"
            />
            <button
              type="button"
              className="lightbox__close"
              onClick={onClose}
              aria-label="Close gallery preview"
            >
              <X size={20} aria-hidden="true" />
            </button>
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--prev"
                  onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--next"
                  onClick={() => onNavigate((currentIndex + 1) % items.length)}
                  aria-label="Next image"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          <div className="lightbox__meta">
            <div>
              <span className="lightbox__category">{current.category}</span>
              <h3 className="headline-sm">{current.title}</h3>
            </div>
            <span className="lightbox__counter">
              {currentIndex + 1} / {items.length}
            </span>
          </div>
        </div>
      )}
    </dialog>
  );
}
