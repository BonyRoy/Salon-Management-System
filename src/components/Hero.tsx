import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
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
  );
};

export default Hero;
