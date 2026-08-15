import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { IoClose } from 'react-icons/io5';
import './FormModal.css';

type FormModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

const FormModal = ({ open, title, onClose, children }: FormModalProps) => {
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
    <div className="form-modal-overlay" onClick={onClose} role="presentation">
      <div
        className="form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="form-modal-header">
          <h3 id={titleId} className="form-modal-title">
            {title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            className="form-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <IoClose size={22} aria-hidden="true" />
          </button>
        </header>
        <div className="form-modal-body">{children}</div>
      </div>
    </div>
  );
};

export default FormModal;
