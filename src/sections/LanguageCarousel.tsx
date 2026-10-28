import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Globe } from 'lucide-react';
import './LanguageCarousel.css';

interface LanguageEntry {
  id: string;
  native: string;
  english: string;
  region: string;
  samplePhrase: string;
}

const languages: LanguageEntry[] = [
  {
    id: 'hi',
    native: 'हिन्दी',
    english: 'Hindi',
    region: 'North & Central India',
    samplePhrase: 'नमस्ते, क्या मैं आपसे बात कर सकता हूँ?',
  },
  {
    id: 'bn',
    native: 'বাংলা',
    english: 'Bengali',
    region: 'West Bengal & East',
    samplePhrase: 'নমস্কার, আমি কি আপনার সাথে কথা বলতে পারি?',
  },
  {
    id: 'te',
    native: 'తెలుగు',
    english: 'Telugu',
    region: 'Andhra Pradesh & Telangana',
    samplePhrase: 'నమస్కారం, మీతో మాట్లాడవచ్చా?',
  },
  {
    id: 'mr',
    native: 'मराठी',
    english: 'Marathi',
    region: 'Maharashtra',
    samplePhrase: 'नमस्कार, मी आपल्याशी बोलू शकतो का?',
  },
  {
    id: 'ta',
    native: 'தமிழ்',
    english: 'Tamil',
    region: 'Tamil Nadu',
    samplePhrase: 'வணக்கம், உங்களிடம் பேசலாமா?',
  },
  {
    id: 'ur',
    native: 'اردو',
    english: 'Urdu',
    region: 'Pan-India & Deccan',
    samplePhrase: 'آداب، کیا میں آپ سے بات کر سکتا ہوں؟',
  },
  {
    id: 'gu',
    native: 'ગુજરાતી',
    english: 'Gujarati',
    region: 'Gujarat',
    samplePhrase: 'નમસ્તે, શું હું તમારી સાથે વાત કરી શકું?',
  },
  {
    id: 'kn',
    native: 'ಕನ್ನಡ',
    english: 'Kannada',
    region: 'Karnataka',
    samplePhrase: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಬಹುದೇ?',
  },
  {
    id: 'ml',
    native: 'മലയാളം',
    english: 'Malayalam',
    region: 'Kerala',
    samplePhrase: 'നമസ്കാരം, എനിക്ക് സംസാരിക്കാമോ?',
  },
  {
    id: 'or',
    native: 'ଓଡ଼ିଆ',
    english: 'Odia',
    region: 'Odisha',
    samplePhrase: 'ନମସ୍କାର, ମୁଁ ଆପଣଙ୍କ ସହିତ କଥା ହୋଇପାରିବି କି?',
  },
  {
    id: 'pa',
    native: 'ਪੰਜਾਬੀ',
    english: 'Punjabi',
    region: 'Punjab & North',
    samplePhrase: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਕੀ ਮੈਂ ਤੁਹਾਡੇ ਨਾਲ ਗੱਲ ਕਰ ਸਕਦਾ ਹਾਂ?',
  },
  {
    id: 'as',
    native: 'অসমীয়া',
    english: 'Assamese',
    region: 'Assam & Northeast',
    samplePhrase: 'নমস্কাৰ, মই আপোনাৰ লগত কথা পাতিব পাৰোনে?',
  },
];

// Duplicate items for continuous looping
const carouselItems = [...languages, ...languages];

const LanguageCarousel: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Check user preference for reduced motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };

    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Smooth auto-scroll loop
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (!isPlaying || isHovered || isFocused || isDragging || prefersReducedMotion) {
      return;
    }

    let animationFrameId: number;
    const speed = 0.65; // Calm, readable pixels per frame

    const step = () => {
      if (!trackRef.current) return;
      trackRef.current.scrollLeft += speed;

      // Seamless infinite wrap around halfway through duplicated list
      if (trackRef.current.scrollLeft >= trackRef.current.scrollWidth / 2) {
        trackRef.current.scrollLeft -= trackRef.current.scrollWidth / 2;
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, isHovered, isFocused, isDragging, prefersReducedMotion]);

  // Manual scroll step by cards
  const scrollByAmount = useCallback((direction: 'left' | 'right') => {
    const track = trackRef.current;
    if (!track) return;
    const scrollDelta = direction === 'left' ? -280 : 280;
    track.scrollBy({ left: scrollDelta, behavior: 'smooth' });
  }, []);

  // Touch and pointer dragging handlers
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
    const walk = (x - startX) * 1.3;
    track.scrollLeft = scrollStart - walk;

    // Handle bounds wrap while dragging
    if (track.scrollLeft >= track.scrollWidth / 2) {
      track.scrollLeft -= track.scrollWidth / 2;
    } else if (track.scrollLeft <= 0) {
      track.scrollLeft += track.scrollWidth / 2;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      trackRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture was already released
    }
  };

  // Keyboard navigation for carousel track
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByAmount('left');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByAmount('right');
    }
  };

  return (
    <section
      className="lang-carousel"
      id="languages"
      aria-labelledby="lang-carousel-heading"
      role="region"
    >
      <div className="container">
        {/* Side-by-side editorial section header matching RGD/AM Club principles */}
        <div className="lang-carousel__header">
          <div className="lang-carousel__eyebrow-row">
            <span className="eyebrow lang-carousel__eyebrow">
              <Globe size={13} aria-hidden="true" />
              Multilingual Calling
            </span>
          </div>

          <div className="lang-carousel__header-grid">
            <div className="lang-carousel__header-left">
              <h2 id="lang-carousel-heading" className="section-heading lang-carousel__heading">
                Built for the languages people speak every day.
              </h2>
            </div>

            <div className="lang-carousel__header-right">
              <p className="section-subtext lang-carousel__lead">
                Natural conversational outreach configured for regional phrasing, everyday colloquial nuance,
                and bilingual dialogue across India’s primary commercial languages.
              </p>
              <div className="lang-carousel__meta-row">
                <span className="lang-carousel__status-badge">
                  Illustrative Language Concept
                </span>
                <span className="lang-carousel__meta-text">
                  Voice models and vocabulary are customized and benchmarked per client rollout.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Toolbar / Controls */}
        <div className="lang-carousel__toolbar">
          <div className="lang-carousel__info">
            <span className="lang-carousel__info-count">
              {languages.length} Indic Languages
            </span>
            <span className="lang-carousel__info-sep" aria-hidden="true">·</span>
            <span className="lang-carousel__info-hint">
              Swipe, drag, or use arrows to explore
            </span>
          </div>

          <div className="lang-carousel__actions">
            {!prefersReducedMotion && (
              <button
                type="button"
                className="lang-carousel__btn lang-carousel__btn--play"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause language carousel auto-scroll' : 'Resume language carousel auto-scroll'}
                title={isPlaying ? 'Pause auto-scroll' : 'Resume auto-scroll'}
              >
                {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                <span>{isPlaying ? 'Pause' : 'Auto'}</span>
              </button>
            )}

            <button
              type="button"
              className="lang-carousel__btn lang-carousel__btn--arrow"
              onClick={() => scrollByAmount('left')}
              aria-label="Previous languages"
              title="Previous languages"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              className="lang-carousel__btn lang-carousel__btn--arrow"
              onClick={() => scrollByAmount('right')}
              aria-label="Next languages"
              title="Next languages"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Track — Full width edge-to-edge container */}
      <div
        className="lang-carousel__viewport"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        <div
          ref={trackRef}
          className={`lang-carousel__track ${isDragging ? 'lang-carousel__track--dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="region"
          aria-label="Indian Languages Carousel"
        >
          {carouselItems.map((lang, index) => {
            const isDuplicate = index >= languages.length;
            return (
              <article
                key={`${lang.id}-${index}`}
                className="lang-card"
                aria-hidden={isDuplicate ? 'true' : undefined}
                tabIndex={isDuplicate ? -1 : 0}
              >
                <div className="lang-card__header">
                  <span className="lang-card__english">{lang.english}</span>
                  <span className="lang-card__dot" aria-hidden="true" />
                </div>

                <div className="lang-card__body">
                  <div className="lang-card__native" lang={lang.id}>
                    {lang.native}
                  </div>
                  <p className="lang-card__phrase" lang={lang.id}>
                    “{lang.samplePhrase}”
                  </p>
                </div>

                <div className="lang-card__footer">
                  <span className="lang-card__region">{lang.region}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LanguageCarousel;
