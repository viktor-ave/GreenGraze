import { useState } from 'react';
import './Hero.css';

const slides = [
  '/slide_1.avif',
  '/slide_2.webp',
  '/slide_3.webp',
  '/slide_4.avif',
  '/slide_5.webp',
  '/slide_6.webp',
  '/slide_7.jpg',
];

const exhibitionImages = [
  '/exhibition.avif',
  '/exhibition.webp',
  '/exhibition.jpg',
  '/exhibition.jpeg',
  '/exhibition.png',
];

function EventImage() {
  const [imageIndex, setImageIndex] = useState(0);

  return (
    <img
      src={exhibitionImages[imageIndex]}
      alt="GreenGraze team display at the Agricultural Fair and Exhibition in Eldoret"
      onError={() => {
        setImageIndex((currentIndex) =>
          Math.min(currentIndex + 1, exhibitionImages.length - 1)
        );
      }}
    />
  );
}

function SocialIcon({ name }) {
  if (name === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5a3 3 0 0 0-2.1 2.1A31.2 31.2 0 0 0 1.9 12c0 1.7.1 3.3.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1c.4-1.5.5-3.1.5-4.8s-.1-3.3-.5-4.8ZM10 15.4V8.6l5.8 3.4-5.8 3.4Z" />
      </svg>
    );
  }

  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.1 8.7V6.9c0-.8.5-1 1-1h2.4V2.1L14.2 2c-3.7 0-4.6 2.2-4.6 4.5v2.2H6.7v4.1h2.9V22h4.5v-9.2h3.1l.5-4.1h-3.6Z" />
      </svg>
    );
  }

  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3.3a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4Zm0 2a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Zm5-2.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.9 10.6 21.3 2h-1.8l-6.4 7.4L8 2H2.1l7.8 11.3L2.1 22h1.8l6.8-7.8 5.4 7.8H22l-8.1-11.4Zm-2.4 2.8-.8-1.1L4.4 3.3h2.8l5 7.1.8 1.1 6.6 9.3h-2.8l-5.3-7.4Z" />
    </svg>
  );
}

function Hero() {
  const [contactStatus, setContactStatus] = useState('idle');

  const handleContactSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setContactStatus('sending');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Contact form submission failed');
      }

      form.reset();
      setContactStatus('sent');
      window.setTimeout(() => {
        setContactStatus('idle');
      }, 4200);
    } catch (error) {
      setContactStatus('error');
    }
  };

  return (
    <>
      <section className="hero-section" id="home">
        <div className="hero-slideshow" aria-hidden="true">
          {slides.map((slide, index) => (
            <div
              className="hero-slide"
              key={slide}
              style={{
                backgroundImage: `url(${slide})`,
                animationDelay: `${index * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>GreenGraze</h1>
          <p className="hero-kicker">From our farm to your home</p>
          <p className="hero-copy">
            Rooted in fertile soil and open skies, GreenGraze brings you
            farm-fresh harvests, healthy livestock, and naturally grown produce
            raised with care for your table and the earth.
          </p>
          <a className="hero-button" href="#visit">
            Visit Us
          </a>
        </div>

        <p className="hero-slide-note">
          Grown naturally, gathered fresh, and delivered with care.
        </p>
      </section>

      <section className="event-section" id="latest-event">
        <div className="event-content">
          <p className="event-eyebrow">Latest Event</p>
          <h2>A proud GreenGraze showing in Eldoret</h2>
          <p>
            GreenGraze recently joined growers, livestock keepers, suppliers,
            and food innovators at the Agricultural Fair and Exhibition in
            Eldoret, Kenya, where our team showcased naturally grown produce,
            pasture-raised livestock practices, and practical seedling care for
            small and mid-sized farms.
          </p>
          <p>
            The exhibit was recognised for its commitment to responsible farm
            management, clean presentation of fresh produce, and approachable
            education for visitors looking to start or improve their own
            sustainable growing systems.
          </p>

          <div className="event-highlights" aria-label="Event recognition">
            <span>Responsible Farming</span>
            <span>Fresh Produce Showcase</span>
            <span>Community Education</span>
          </div>
        </div>

        <figure className="event-image-frame">
          <div className="event-image-shell">
            <EventImage />
          </div>
          <figcaption>
            GreenGraze at the Eldoret Agricultural Fair and Exhibition.
          </figcaption>
        </figure>
      </section>

      <section
        className="contact-section"
        id="visit"
        style={{ backgroundImage: 'url(/bonsai.jpg)' }}
      >
        <div className="contact-overlay" aria-hidden="true" />

        <div className="contact-details">
          <p className="contact-eyebrow">Visit Or Write To Us</p>
          <h2>Plan your next fresh farm order.</h2>
          <p>
            Reach out for produce availability, livestock inquiries, seedlings,
            farm visits, or partnership conversations. We will get back with
            clear next steps and seasonal recommendations.
          </p>

          <div className="contact-list" aria-label="GreenGraze contact details">
            <a href="tel:+254700123456">
              <span>Phone</span>
              +254 700 123 456
            </a>
            <a href="mailto:vynxdevofficial@gmail.com">
              <span>Email</span>
              vynxdevofficial@gmail.com
            </a>
            <a href="#latest-event">
              <span>Location</span>
              Kiambu, Kenya
            </a>
          </div>

          <div className="social-links" aria-label="GreenGraze social links">
            <a
              href="https://www.youtube.com/@greengraze"
              target="_blank"
              rel="noreferrer"
              aria-label="GreenGraze on YouTube"
            >
              <SocialIcon name="youtube" />
            </a>
            <a
              href="https://www.facebook.com/greengraze"
              target="_blank"
              rel="noreferrer"
              aria-label="GreenGraze on Facebook"
            >
              <SocialIcon name="facebook" />
            </a>
            <a
              href="https://www.instagram.com/greengraze"
              target="_blank"
              rel="noreferrer"
              aria-label="GreenGraze on Instagram"
            >
              <SocialIcon name="instagram" />
            </a>
            <a
              href="https://x.com/greengraze"
              target="_blank"
              rel="noreferrer"
              aria-label="GreenGraze on X"
            >
              <SocialIcon name="x" />
            </a>
          </div>
        </div>

        <form
          className="contact-form"
          action="https://formsubmit.co/vynxdevofficial@gmail.com"
          method="POST"
          onSubmit={handleContactSubmit}
        >
          <input
            type="hidden"
            name="_subject"
            value="New GreenGraze website message"
          />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <div className="form-row">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="contact-interest">Interest</label>
            <select id="contact-interest" name="interest" defaultValue="" required>
              <option value="" disabled>
                Choose one
              </option>
              <option>Fresh produce</option>
              <option>Livestock</option>
              <option>Seeds and seedlings</option>
              <option>Farm visit</option>
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell us what you need"
              required
            />
          </div>

          <button className="contact-button" type="submit">
            {contactStatus === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          <p
            className={`contact-status${
              contactStatus === 'sent' || contactStatus === 'error'
                ? ' is-visible'
                : ''
            }${contactStatus === 'error' ? ' is-error' : ''}`}
            role="status"
            aria-live="polite"
          >
            {contactStatus === 'sent'
              ? 'Message sent. We will get back to you soon.'
              : contactStatus === 'error'
                ? 'Message could not be sent. Please try again or email us directly.'
                : ' '}
          </p>
        </form>
      </section>
    </>
  );
}

export default Hero;
