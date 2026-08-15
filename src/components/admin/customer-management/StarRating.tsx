import { useState } from 'react';

type StarRatingProps = {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  'aria-label'?: string;
};

const StarRating = ({
  value,
  onChange,
  max = 5,
  'aria-label': ariaLabel = 'Rating',
}: StarRatingProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? value;

  return (
    <div
      className="cm-star-rating"
      role="radiogroup"
      aria-label={ariaLabel}
      onMouseLeave={() => setHovered(null)}
    >
      {Array.from({ length: max }, (_, index) => {
        const star = index + 1;
        const isFilled = star <= active;

        return (
          <button
            key={star}
            type="button"
            className={`cm-star-btn ${isFilled ? 'is-filled' : ''} ${value === star ? 'is-selected' : ''}`}
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star === 1 ? '' : 's'}`}
            onMouseEnter={() => setHovered(star)}
            onFocus={() => setHovered(star)}
            onBlur={() => setHovered(null)}
            onClick={() => onChange(star)}
          >
            <span aria-hidden="true">★</span>
          </button>
        );
      })}
      <span className="cm-star-value">{value}/{max}</span>
    </div>
  );
};

export default StarRating;
