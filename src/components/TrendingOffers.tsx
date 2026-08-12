import { useEffect, useState } from 'react';
import './TrendingOffers.css';

const slides = [
  '/carosoul/IMG_9195.jpg',
  '/carosoul/IMG_9197.jpg',
  '/carosoul/IMG_9198.jpg',
];

const TrendingOffers = () => {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (expanded) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [expanded]);

  const getOffset = (i: number) => {
    const raw = i - index;
    if (raw > slides.length / 2) return raw - slides.length;
    if (raw < -slides.length / 2) return raw + slides.length;
    return raw;
  };

  return (
    <section className="trending">
      <header className="trending-header">
        <p className="trending-eyebrow">Limited Time</p>
        <h2 className="trending-title">Trending Offers</h2>
        <div className="trending-divider" aria-hidden="true">
          <span />
          <span className="trending-heart">♡</span>
          <span />
        </div>
      </header>

      <div className="trending-carousel">
        <div className="trending-stage">
          {slides.map((src, i) => {
            const offset = getOffset(i);
            return (
              <button
                key={src}
                type="button"
                className={`trending-card offset-${offset}${i === index ? ' is-active' : ''}`}
                onClick={() => {
                  if (i === index) setExpanded(true);
                  else setIndex(i);
                }}
                aria-label={
                  i === index
                    ? 'Expand current offer'
                    : `Go to offer ${i + 1}`
                }
              >
                <img src={src} alt={`Trending offer ${i + 1}`} />
              </button>
            );
          })}
        </div>

        <div className="trending-dots">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`trending-dot${i === index ? ' is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to offer ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {expanded ? (
        <div
          className="trending-lightbox"
          onClick={() => setExpanded(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Trending offer ${index + 1}`}
        >
          <img
            src={slides[index]}
            alt={`Trending offer ${index + 1}`}
            className="trending-lightbox-img"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </section>
  );
};

export default TrendingOffers;
