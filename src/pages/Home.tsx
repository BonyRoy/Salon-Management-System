import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TrendingOffers from '../components/TrendingOffers';
import './Home.css';

const services = [
  {
    name: 'Gel Polish (Hands)',
    oldPrice: '₹999',
    price: '₹599',
    tone: 'green',
    icon: 'polish',
  },
  {
    name: 'Gel Polish (Feet)',
    oldPrice: '₹1,199',
    price: '₹699',
    tone: 'green',
    icon: 'feet',
  },
  {
    name: 'Temporary Nail Ext.',
    oldPrice: '₹1,499',
    price: '₹999',
    tone: 'green',
    icon: 'nails',
  },
  {
    name: 'Clean-up',
    oldPrice: '₹799',
    price: '₹499',
    tone: 'pink',
    starting: true,
    icon: 'cleanup',
  },
  {
    name: 'Hair Spa',
    oldPrice: '₹1,299',
    price: '₹899',
    tone: 'pink',
    starting: true,
    icon: 'spa',
  },
  {
    name: 'Hair Smoothening',
    oldPrice: '₹4,999',
    price: '₹2,999',
    tone: 'green',
    icon: 'smooth',
  },
  {
    name: 'Hair Botox',
    oldPrice: '₹5,999',
    price: '₹3,499',
    tone: 'pink',
    starting: true,
    icon: 'botox',
  },
] as const;

const comboIncludes = [
  { label: 'Temporary Nail Extensions (Hands)', icon: 'nails' },
  { label: 'Cuticle Care & Nail Shaping', icon: 'cleanup' },
  { label: '2 Fingers Cat Eye', icon: 'polish' },
  { label: 'Chrome / Glitter Accent', icon: 'feet' },
  { label: 'Hand Massage Finish', icon: 'spa' },
] as const;

const ServiceIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'polish':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 3h4v3.5l1.2 1.2v12.3a1.5 1.5 0 0 1-1.5 1.5h-3.4A1.5 1.5 0 0 1 9 20V7.7L10 6.5V3z" />
          <path d="M10 3c0-1 .8-1.8 2-1.8s2 .8 2 1.8" />
        </svg>
      );
    case 'feet':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 20c1.5 0 2.5-1.2 2.5-2.7V12c0-2 1.2-3.5 3-4.2 1.5-.6 2.5-2 2.5-3.6 0-1.2-.8-2.2-2-2.2-2.8 0-6 3.2-6 7.5V17c0 1.7.9 3 2 3z" />
          <circle cx="15.5" cy="6.5" r="1" />
        </svg>
      );
    case 'nails':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 21c0-4.5.8-9 2.2-11.5C11.5 7 13 6 14.5 6c1.2 0 2.2.9 2.2 2.2 0 2.3-1 5.3-1.5 8.3-.3 1.8-1.8 4.5-3.2 4.5H8z" />
          <path d="M10.2 9.5c.8-1.5 2-2.5 3.5-2.8" />
        </svg>
      );
    case 'cleanup':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 14c0 3.5 1.8 6 4 6s4-2.5 4-6c0-2.8-1-6.5-2.2-9.2-.4-.9-1.2-1.3-1.8-1.3s-1.4.4-1.8 1.3C9 7.5 8 11.2 8 14z" />
          <path d="M10 20.5h4M9.5 8.5h5" />
        </svg>
      );
    case 'spa':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 21c4-3.2 6.5-6.2 6.5-9.5A4.5 4.5 0 0 0 12 7a4.5 4.5 0 0 0-6.5 4.5C5.5 14.8 8 17.8 12 21z" />
          <path d="M12 7V3.5M10 5h4" />
        </svg>
      );
    case 'smooth':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 4c2 3 2.5 7 2.5 10.5S8.8 21 7 21" />
          <path d="M12 3c2.2 3.2 2.8 7.2 2.8 11S13.8 21 12 21" />
          <path d="M17 4c2 3 2.5 7 2.5 10.5S18.8 21 17 21" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 20c1.2-2 2-4.5 2-7.2C10 8.5 11.2 6 13.5 5.2 15.2 4.5 16.5 5.8 16 7.8c-.6 2.4-2 5-3.2 7.7-.8 1.8-2.5 4.5-4.8 4.5" />
        </svg>
      );
  }
};

const Home = () => {
  const navigate = useNavigate();
  const [expandedPhoto, setExpandedPhoto] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-bg" aria-hidden="true">
            <img src="/decor-leaf-1.png" alt="" className="hero-bg-img hero-bg-1" />
            <img src="/decor-leaf-3.png" alt="" className="hero-bg-img hero-bg-3" />
            <img src="/decor-leaf-2.png" alt="" className="hero-bg-img hero-bg-2" />
            <span className="hero-sparkle hero-sparkle-1">✦</span>
            <span className="hero-sparkle hero-sparkle-2">✦</span>
            <span className="hero-sparkle hero-sparkle-3">✦</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-main">Beauty</span>
            <span className="hero-title-sub">That Makes You</span>
            <span className="hero-title-script">
              Shine
              <span className="hero-heart" aria-hidden="true">
                ♡
              </span>
            </span>
          </h1>

          <p className="hero-tagline">
            Nails, Hair &amp; Beauty Services crafted just for you.
          </p>

          <ul className="hero-meta">
            <li>
              <span className="hero-meta-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
                  <path d="M3.5 10h17M8 3.5v3M16 3.5v3" />
                </svg>
              </span>
              PRE BOOKING ONLY
            </li>
            <li>
              <span className="hero-meta-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 2" />
                </svg>
              </span>
              LIMITED TIME OFFER
            </li>
            <li>
              <span className="hero-meta-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 21s-6.5-5.2-6.5-10a6.5 6.5 0 1 1 13 0c0 4.8-6.5 10-6.5 10z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
              </span>
              THANE | MULUND STORE
            </li>
          </ul>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/contact')}
          >
            Book Your Slot
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img
              src="/hero-nails.png"
              alt="Manicured nails in soft pink with rose-gold glitter accents"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      <section className="menu">
        <img src="/menu-wash.png" alt="" className="menu-wash" aria-hidden="true" />
        <img src="/menu-decor.png" alt="" className="menu-decor menu-decor-tl" aria-hidden="true" />
        <img src="/menu-decor.png" alt="" className="menu-decor menu-decor-br" aria-hidden="true" />

        <div className="menu-list">
          <header className="menu-header">
            <p className="menu-eyebrow">Our Services</p>
            <h2 className="menu-title">Price List</h2>
            <div className="menu-divider" aria-hidden="true">
              <span />
              <span className="menu-divider-heart">♡</span>
              <span />
            </div>
          </header>

          <ul className="service-list">
            {services.map((service) => (
              <li key={service.name} className="service-row">
                <span className="service-icon">
                  <ServiceIcon type={service.icon} />
                </span>
                <span className="service-name">{service.name}</span>
                <span className="service-old">{service.oldPrice}</span>
                <span
                  className={`service-price ${service.tone === 'pink' ? 'service-price-pink' : ''}`}
                >
                  {service.starting ? (
                    <small>Starting at</small>
                  ) : null}
                  {service.price}
                </span>
              </li>
            ))}
          </ul>

          <button type="button" className="btn btn-secondary menu-cta">
            View All Services
          </button>
        </div>

        <aside className="combo-card">
          <header className="combo-header">
            <p className="menu-eyebrow">Exclusive</p>
            <h2 className="menu-title">Nails Combo</h2>
            <span className="combo-heart" aria-hidden="true">
              ♡
            </span>
          </header>

          <div className="combo-price-wrap">
            <img src="/price-brush.png" alt="" className="combo-brush" aria-hidden="true" />
            <span className="combo-only">Only</span>
            <p className="combo-price">₹ 1,199/-</p>
          </div>

          <div className="combo-includes-label">Combo Includes: ♡</div>

          <ul className="combo-includes">
            {comboIncludes.map((item) => (
              <li key={item.label}>
                <span className="combo-include-icon">
                  <ServiceIcon type={item.icon} />
                </span>
                {item.label}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn btn-secondary combo-cta"
            onClick={() => navigate('/contact')}
          >
            Book Combo Now
          </button>
        </aside>
      </section>

      <TrendingOffers />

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
          {[
            { src: '/why-salon.png', alt: 'Salon interior' },
            { src: '/why-nails.png', alt: 'Manicured nails' },
            { src: '/why-products.png', alt: 'Spa products' },
          ].map((photo) => (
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

export default Home;
