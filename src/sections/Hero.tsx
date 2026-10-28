import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const [videoError, setVideoError] = React.useState(false);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero" aria-labelledby="hero-heading">
      {/* Full-Bleed Video Background with Fallback */}
      <div className={`hero__video-wrapper ${videoError ? 'hero__video-wrapper--fallback' : ''}`} aria-hidden="true">
        {!videoError && (
          <video
            className="hero__video"
            src="/hero-bg.mp4"
            poster="/hero-video-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            onError={() => setVideoError(true)}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Subtle Black Overlay at 15% opacity directly above background & behind all hero text & buttons */}
      <div className="hero__black-overlay" aria-hidden="true" />

      <div className="container hero__content-container">
        {/* Confident, Centered Hero Content */}
        <div className="hero__center-content">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow hero__eyebrow">
              AI telecalling software for business
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            className="hero__heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            Make every business<br />
            <span className="hero__heading-accent">call count.</span>
          </motion.h1>

          <motion.p
            className="hero__subtext"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            Nusums is building AI telecalling software for lead follow-ups, appointment reminders, and customer enquiries. Define the purpose of a call and give your team a clearer next step.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#contact"
              className="btn btn--primary btn--hero-cta"
              id="hero-cta-primary"
              onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}
            >
              Request early access
              <ArrowRight size={16} />
            </a>
            <a
              href="#how-it-works"
              className="hero__link-secondary"
              onClick={(e) => { e.preventDefault(); handleNav('#how-it-works'); }}
            >
              See how it works ↓
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
