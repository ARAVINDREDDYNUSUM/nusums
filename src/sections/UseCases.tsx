import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import { PhoneCall, Calendar, Filter, Bell, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import './UseCases.css';

interface TelecallingUseCase {
  id: string;
  num: string;
  category: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  link?: {
    label: string;
    href: string;
  };
}

const useCases: TelecallingUseCase[] = [
  {
    id: 'speed-to-lead',
    num: '01',
    category: 'Speed-to-Lead',
    title: 'Sub-60s Inbound Lead Follow-Up',
    desc: 'Calls new web and form enquiries within 60 seconds while customer interest is highest. Confirms intent, gathers basic requirements, and books meetings directly into representative calendars.',
    icon: <PhoneCall size={18} strokeWidth={1.8} />,
    link: {
      label: 'Listen to sample call',
      href: '#call-demo',
    },
  },
  {
    id: 'appointments',
    num: '02',
    category: 'Schedule Retention',
    title: 'Appointment Confirmation & Rescheduling',
    desc: 'Checks in with clients prior to scheduled consultations. Verbally confirms attendance or handles rescheduling requests live, automatically updating your booking calendar and cutting no-shows.',
    icon: <Calendar size={18} strokeWidth={1.8} />,
    link: {
      label: 'View workflow steps',
      href: '#how-it-works',
    },
  },
  {
    id: 'qualification',
    num: '03',
    category: 'Inbound Qualification',
    title: 'Enquiry Screening & Triage',
    desc: 'Asks structured qualifying questions to filter high-intent prospects and standardize project details before initiating a warm transfer to available specialists with full screen-pop context.',
    icon: <Filter size={18} strokeWidth={1.8} />,
    link: {
      label: 'Explore triage logic',
      href: '#how-it-works',
    },
  },
  {
    id: 'service-updates',
    num: '04',
    category: 'Operational Outreach',
    title: 'Service & Status Notifications',
    desc: 'Reaches customers with technician arrival windows, service alerts, or shipment notices—collecting gate instructions over the phone and escalating delivery exceptions to support teams.',
    icon: <Bell size={18} strokeWidth={1.8} />,
    link: {
      label: 'Discuss custom scenario',
      href: '#contact',
    },
  },
];

const UseCases: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 6);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollButtons();
    track.addEventListener('scroll', updateScrollButtons, { passive: true });
    window.addEventListener('resize', updateScrollButtons, { passive: true });
    return () => {
      track.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const scrollByCard = (direction: 'left' | 'right') => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.use-case-card') as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : 360;
    track.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  // Keyboard navigation on track
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByCard('left');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByCard('right');
    }
  };

  // Dragging / swiping handlers for pointer devices
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    setIsDragging(true);
    setStartX(e.pageX - track.offsetLeft);
    setScrollStart(track.scrollLeft);
    track.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.25;
    track.scrollLeft = scrollStart - walk;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      trackRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture was already released
    }
  };

  return (
    <section
      className="use-cases use-cases--compact"
      id="use-cases"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="use-cases-heading"
    >
      <div className="container">
        {/* Editorial Section Header with Carousel Controls */}
        <div className="use-cases__header">
          <div className="use-cases__eyebrow-row">
            <motion.span
              className="eyebrow use-cases__eyebrow"
              initial={{ opacity: 0, x: -14 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Telecalling Use Cases
            </motion.span>
          </div>

          <div className="use-cases__header-grid">
            <motion.div
              className="use-cases__header-left"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                id="use-cases-heading"
                className="section-heading use-cases__heading"
              >
                Practical call flows for daily business operations.
              </h2>
            </motion.div>

            <motion.div
              className="use-cases__header-right"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
            <p className="section-subtext use-cases__subtext">
              Voice agents deployed for specific conversational tasks—handling routine outbound outreach
              and screening inbound inquiries with verified CRM logging.
            </p>

            {/* Visible Previous / Next Carousel Controls */}
            <div className="use-cases__controls" aria-label="Use case carousel navigation">
              <button
                type="button"
                className="use-cases__control-btn"
                onClick={() => scrollByCard('left')}
                disabled={!canScrollLeft}
                aria-label="Previous use cases"
                title="Previous use case"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="use-cases__control-btn"
                onClick={() => scrollByCard('right')}
                disabled={!canScrollRight}
                aria-label="Next use cases"
                title="Next use case"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

        {/* Compact Horizontal Carousel of Rounded Cards */}
        <div
          ref={trackRef}
          className={`use-cases__carousel ${isDragging ? 'use-cases__carousel--dragging' : ''}`}
          tabIndex={0}
          role="region"
          aria-label="Use cases carousel track"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {useCases.map((uc, i) => (
            <motion.article
              key={uc.id}
              className="use-case-card"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.12 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              tabIndex={0}
              role="article"
              aria-label={uc.title}
            >
              <div className="use-case-card__header">
                <div className="use-case-card__meta">
                  <span className="use-case-card__number">{uc.num}</span>
                  <span className="use-case-card__sep" aria-hidden="true">/</span>
                  <span className="use-case-card__category">{uc.category}</span>
                </div>
                <div className="use-case-card__icon" aria-hidden="true">
                  {uc.icon}
                </div>
              </div>

              <h3 className="use-case-card__title">{uc.title}</h3>
              <p className="use-case-card__desc">{uc.desc}</p>

              {uc.link && (
                <div className="use-case-card__footer">
                  <a
                    href={uc.link.href}
                    className="use-case-card__link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(uc.link!.href);
                    }}
                  >
                    <span>{uc.link.label}</span>
                    <ArrowRight size={13} className="use-case-card__link-arrow" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Quiet, Editorial Custom Workflow Note */}
        <motion.div
          className="use-cases__note"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="use-cases__note-text">
            Need a custom call scenario? We configure conversational scripts, telephony rules, and CRM fields specifically around your workflow.
          </p>
          <a
            href="#contact"
            className="use-cases__note-link"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#contact');
            }}
          >
            Discuss your workflow <ArrowRight size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default UseCases;
