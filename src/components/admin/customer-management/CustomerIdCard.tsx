import { useEffect, useId, useRef } from 'react';
import { IoClose } from 'react-icons/io5';
import { formatAmount, ratingStars } from './types';
import type { CustomerCardProfile } from './types';
import './CustomerIdCard.css';

type CustomerIdCardProps = {
  open: boolean;
  profile: CustomerCardProfile | null;
  onClose: () => void;
};

const CustomerIdCard = ({ open, profile, onClose }: CustomerIdCardProps) => {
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

  if (!open || !profile) return null;

  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="cm-icard-overlay" onClick={onClose} role="presentation">
      <div
        className="cm-icard"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="cm-icard-close"
          onClick={onClose}
          aria-label="Close customer card"
        >
          <IoClose size={20} aria-hidden="true" />
        </button>

        <div className="cm-icard-band">
          <p className="cm-icard-brand">Kiss My Nails</p>
          <p className="cm-icard-tag">Customer ID Card</p>
        </div>

        <div className="cm-icard-body">
          <div className="cm-icard-avatar" aria-hidden="true">
            {initials || '•'}
          </div>

          <h3 id={titleId} className="cm-icard-name">
            {profile.name}
          </h3>

          <dl className="cm-icard-details">
            <div>
              <dt>Phone</dt>
              <dd>{profile.phone}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{profile.email || '—'}</dd>
            </div>
          </dl>

          <div className="cm-icard-stats">
            <div className="cm-icard-stat">
              <span className="cm-icard-stat-label">Visits till date</span>
              <strong className="cm-icard-stat-value">{profile.visitCount}</strong>
            </div>
            <div className="cm-icard-stat">
              <span className="cm-icard-stat-label">Services till date</span>
              <strong className="cm-icard-stat-value">{profile.serviceCount}</strong>
            </div>
            <div className="cm-icard-stat">
              <span className="cm-icard-stat-label">Enquiries till date</span>
              <strong className="cm-icard-stat-value">{profile.enquiryCount}</strong>
            </div>
            <div className="cm-icard-stat">
              <span className="cm-icard-stat-label">Total spent till date</span>
              <strong className="cm-icard-stat-value">
                {formatAmount(profile.totalSpent)}
              </strong>
            </div>
            <div className="cm-icard-stat">
              <span className="cm-icard-stat-label">Avg rating</span>
              <strong className="cm-icard-stat-value cm-icard-stat-rating">
                {profile.visitCount === 0
                  ? '—'
                  : `${ratingStars(Math.round(profile.avgRating))} (${profile.avgRating.toFixed(1)})`}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerIdCard;
