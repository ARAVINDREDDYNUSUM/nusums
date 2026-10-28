import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import { ArrowRight, Check } from 'lucide-react';
import './Pricing.css';

interface PricingOption {
  id: string;
  name: string;
  badge?: string;
  price: string;
  unit: string;
  currency?: string;
  description: string;
  keyPoints: string[];
  ctaLabel: string;
  isRecommended?: boolean;
}

const pricingOptions: PricingOption[] = [
  {
    id: 'standard',
    name: 'Standard Voice',
    currency: '₹',
    price: '5',
    unit: '/ minute',
    description: 'Natural voice cadence for structured reminders, confirmations, and routine follow-ups.',
    keyPoints: [
      'Standard Indic multi-lingual models',
      'Sub-second speech response cadence',
      'Automated transcript & CRM disposition sync',
    ],
    ctaLabel: 'Get Started',
    isRecommended: false,
  },
  {
    id: 'premium',
    name: 'Premium Voice',
    badge: 'Recommended',
    currency: '₹',
    price: '6.80',
    unit: '/ minute',
    description: 'Ultra-realistic conversational voice with natural inflection for qualification and high-intent calls.',
    keyPoints: [
      'Ultra-natural voice inflection & breathing',
      'Real-time interruption & barge-in handling',
      'Advanced multi-lingual colloquial tuning',
    ],
    ctaLabel: 'Get Started',
    isRecommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    unit: 'volume pricing',
    description: 'Tailored telephony infrastructure, dedicated SIP trunks, and bespoke routing logic for high-scale teams.',
    keyPoints: [
      'High-concurrency dialing capacity',
      'Dedicated SIP / SRTP telephony trunks',
      'Custom CRM workflows & SLA support',
    ],
    ctaLabel: 'Talk to our team',
    isRecommended: false,
  },
];

const billingNotes = [
  'No monthly subscription or setup fee',
  'Unanswered calls are free',
  'Billed in 30-second blocks',
  'GST extra',
];

const Pricing: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="pricing section"
      id="pricing"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        {/* Editorial Section Header: Left (Eyebrow + Heading) & Right (One-line explanation) */}
        <div className="pricing__header">
          <div className="pricing__eyebrow-row">
            <motion.span
              className="eyebrow pricing__eyebrow"
              initial={{ opacity: 0, x: -12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Transparent Pricing
            </motion.span>
          </div>

          <div className="pricing__header-grid">
            <motion.div
              className="pricing__header-left"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 id="pricing-heading" className="section-heading pricing__heading">
                Simple, usage-based rates.
              </h2>
            </motion.div>

            <motion.div
              className="pricing__header-right"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="section-subtext pricing__subtext">
                Pay only for connected call time with straightforward minute-based rates and zero platform lock-in.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 3 Aligned Comparison Cards */}
        <div className="pricing__grid" role="region" aria-label="Nusums Telecalling Rates">
          {pricingOptions.map((option, i) => (
            <motion.article
              key={option.id}
              className={`pricing-card ${option.isRecommended ? 'pricing-card--recommended' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              tabIndex={0}
              aria-label={option.name}
            >
              {/* Card Header & Badge */}
              <div className="pricing-card__header">
                <div className="pricing-card__title-row">
                  <h3 className="pricing-card__name">{option.name}</h3>
                  {option.badge && (
                    <span className="pricing-card__badge">{option.badge}</span>
                  )}
                </div>
                <p className="pricing-card__desc">{option.description}</p>
              </div>

              {/* Price & Billing Unit Box */}
              <div className="pricing-card__price-box">
                <div className="pricing-card__price-wrap">
                  {option.currency && (
                    <span className="pricing-card__currency">{option.currency}</span>
                  )}
                  <span className="pricing-card__amount">{option.price}</span>
                  <span className="pricing-card__unit">{option.unit}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pricing-card__action">
                <a
                  href="#contact"
                  className={`btn ${option.isRecommended ? 'btn--primary' : 'btn--outline'} pricing-card__btn`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('#contact');
                  }}
                >
                  <span>{option.ctaLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>

              {/* Hairline Divider */}
              <div className="pricing-card__divider" role="separator" />

              {/* Compact Key Capability Points */}
              <ul className="pricing-card__points">
                {option.keyPoints.map((point) => (
                  <li key={point} className="pricing-card__point-item">
                    <span className="pricing-card__check-wrap" aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} className="pricing-card__check" />
                    </span>
                    <span className="pricing-card__point-text">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Minimal Billing Notes Row */}
        <motion.div
          className="pricing__notes"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Billing rules"
        >
          {billingNotes.map((note) => (
            <div key={note} className="pricing__note-item">
              <span className="pricing__note-bullet" aria-hidden="true">✓</span>
              <span>{note}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
