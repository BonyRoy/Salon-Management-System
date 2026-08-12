import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-page">
      <header className="contact-header">
        <p className="contact-eyebrow">Get In Touch</p>
        <h1 className="contact-title">Contact</h1>
        <div className="contact-divider" aria-hidden="true">
          <span />
          <span className="contact-heart">♡</span>
          <span />
        </div>
      </header>

      <div className="contact-grid">
        <div className="contact-info">
          <p>
            Pre-booking only. Reach out to reserve your slot at our Thane or Mulund
            studio.
          </p>
          <ul>
            <li>
              <strong>WhatsApp</strong>
              <span>+91 90000 00000</span>
            </li>
            <li>
              <strong>Email</strong>
              <span>hello@kissmynails.studio</span>
            </li>
            <li>
              <strong>Stores</strong>
              <span>Thane | Mulund</span>
            </li>
            <li>
              <strong>Hours</strong>
              <span>Mon – Sun · 10 AM – 8 PM</span>
            </li>
          </ul>
        </div>

        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" placeholder="Your phone number" />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} placeholder="Tell us what you need" />
          </label>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
