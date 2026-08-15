import { useState } from 'react';

const photos = [
  { src: '/why-salon.png', alt: 'Salon interior' },
  { src: '/why-nails.png', alt: 'Manicured nails' },
  { src: '/why-products.png', alt: 'Spa products' },
];

const WhyChooseUs = () => {
  const [expandedPhoto, setExpandedPhoto] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  return (
    <>
      <section className="why">
        <img src="/menu-decor.png" alt="" className="why-decor why-decor-tl" aria-hidden="true" />
        <img src="/menu-decor.png" alt="" className="why-decor why-decor-br" aria-hidden="true" />

        <div className="why-content">
          <header className="why-header">
            <h2 className="why-title">Why Choose Us?</h2>
            <div className="menu-divider" aria-hidden="true">
              <span />
              <span className="menu-divider-heart">♡</span>
              <span />
            </div>
          </header>

          <ul className="why-features">
            <li>
              <span className="why-feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="4" y="9" width="6" height="11" rx="1" />
                  <rect x="14" y="6" width="6" height="14" rx="1" />
                  <path d="M6.5 9V7.5a1.5 1.5 0 0 1 3 0V9M16.5 6V4.5a1.5 1.5 0 0 1 3 0V6" />
                </svg>
              </span>
              <span>
                Premium
                <br />
                Products
              </span>
            </li>
            <li>
              <span className="why-feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="3.2" />
                  <path d="M5.5 19c1.2-3.2 3.4-4.8 6.5-4.8S17.8 15.8 19 19" />
                </svg>
              </span>
              <span>
                Experienced
                <br />
                Experts
              </span>
            </li>
            <li>
              <span className="why-feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 21s-7-4.2-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.8-7 10-7 10z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
              </span>
              <span>
                Hygienic
                <br />
                &amp; Safe
              </span>
            </li>
            <li>
              <span className="why-feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 20s-6.5-4-6.5-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 6.5 2.8C18.5 16 12 20 12 20z" />
                  <path d="M9.5 12.5h5M12 10v5" />
                </svg>
              </span>
              <span>
                Personalized
                <br />
                Care
              </span>
            </li>
          </ul>
        </div>

        <div className="why-gallery">
          {photos.map((photo) => (
            <button
              key={photo.src}
              type="button"
              className="why-photo-btn"
              onClick={() => setExpandedPhoto(photo)}
            >
              <img src={photo.src} alt={photo.alt} className="why-photo" />
            </button>
          ))}
        </div>
      </section>

      {expandedPhoto ? (
        <div
          className="why-lightbox"
          onClick={() => setExpandedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={expandedPhoto.alt}
        >
          <img
            src={expandedPhoto.src}
            alt={expandedPhoto.alt}
            className="why-lightbox-img"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
};

export default WhyChooseUs;
