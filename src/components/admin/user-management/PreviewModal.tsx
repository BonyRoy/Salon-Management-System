import { useEffect, useId, useRef } from 'react';
import { IoClose } from 'react-icons/io5';
import './PreviewModal.css';

type PreviewModalProps = {
  open: boolean;
  title: string;
  content?: string;
  imageSrc?: string;
  onClose: () => void;
};

const PreviewModal = ({
  open,
  title,
  content,
  imageSrc,
  onClose,
}: PreviewModalProps) => {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="preview-modal-overlay" onClick={onClose} role="presentation">
      <div
        className="preview-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="preview-modal-header">
          <h3 id={titleId} className="preview-modal-title">
            {title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            className="preview-modal-close"
            onClick={onClose}
            aria-label="Close preview"
          >
            <IoClose size={22} aria-hidden="true" />
          </button>
        </header>
        <div className="preview-modal-body">
          {imageSrc ? (
            <img src={imageSrc} alt={title} className="preview-modal-image" />
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;
