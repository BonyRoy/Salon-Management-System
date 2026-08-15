import { useNavigate } from 'react-router-dom';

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
];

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

const PriceList = () => {
  const navigate = useNavigate();

  return (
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
                {service.starting ? <small>Starting at</small> : null}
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
  );
};

export default PriceList;
