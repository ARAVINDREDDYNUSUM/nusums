import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import nusumsHeaderLogo from '../assets/nusums-header-logo.png';
import './Navbar.css';

const solutions = [
  { label: 'Speed-to-Lead Follow-Up', desc: 'Sub-60s calls for inbound inquiries' },
  { label: 'Appointment Reminders', desc: 'Automate confirmation & verbal reschedule' },
  { label: 'Enquiry Qualification', desc: 'Screen intent before human agent transfer' },
  { label: 'Service & Status Updates', desc: 'Proactive delivery and maintenance alerts' },
  { label: 'Custom Telecalling Workflows', desc: 'Bespoke scripts and telephony logic' },
];

const navLinks = [
  { label: 'Capabilities', href: '#solutions', hasDropdown: true },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Sample Call Demo', href: '#call-demo' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Activity Review', href: '#activity' },
  { label: 'Pricing', href: '#pricing' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  const dropdownRef = useRef<HTMLLIElement>(null);
  const solutionsBtnRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Clear hover timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 160);
  };

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setMobileSolutionsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Keyboard navigation for dropdown trigger button
  const handleButtonKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setDropdownOpen(true);
      setTimeout(() => {
        itemRefs.current[0]?.focus();
      }, 50);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setDropdownOpen(true);
      setTimeout(() => {
        itemRefs.current[solutions.length - 1]?.focus();
      }, 50);
    } else if (e.key === 'Escape' && dropdownOpen) {
      e.preventDefault();
      setDropdownOpen(false);
    }
  };

  // Keyboard navigation for dropdown menu items
  const handleItemKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % solutions.length;
      itemRefs.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (index === 0) {
        solutionsBtnRef.current?.focus();
      } else {
        const prevIndex = (index - 1 + solutions.length) % solutions.length;
        itemRefs.current[prevIndex]?.focus();
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[solutions.length - 1]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setDropdownOpen(false);
      solutionsBtnRef.current?.focus();
    } else if (e.key === 'Tab') {
      if (e.shiftKey && index === 0) {
        setDropdownOpen(false);
      } else if (!e.shiftKey && index === solutions.length - 1) {
        setDropdownOpen(false);
      }
    }
  };

  return (
    <>
      <motion.nav
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="navbar__inner container">
          {/* Logo */}
          <a
            href="#"
            className="navbar__logo"
            aria-label="Nusums — Home"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <img
              src={nusumsHeaderLogo}
              alt="Nusums"
              draggable={false}
              style={{
                height: '32px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </a>

          {/* Desktop Nav */}
          <ul className="navbar__links" role="menubar">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <li
                  key={link.label}
                  className="navbar__item navbar__item--dropdown"
                  ref={dropdownRef}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  role="none"
                >
                  <button
                    ref={solutionsBtnRef}
                    className={`navbar__link navbar__link--btn${dropdownOpen ? ' navbar__link--active' : ''}`}
                    onClick={() => setDropdownOpen((o) => !o)}
                    onKeyDown={handleButtonKeyDown}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    aria-controls="solutions-dropdown-menu"
                    id="solutions-btn"
                    role="menuitem"
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`navbar__chevron${dropdownOpen ? ' rotated' : ''}`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        id="solutions-dropdown-menu"
                        className="navbar__dropdown"
                        initial={{ opacity: 0, y: 4, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        role="menu"
                        aria-labelledby="solutions-btn"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="navbar__dropdown-header">
                          <span className="navbar__dropdown-title">Solutions</span>
                        </div>
                        <div className="navbar__dropdown-list">
                          {solutions.map((s, index) => (
                            <a
                              key={s.label}
                              ref={(el) => { itemRefs.current[index] = el; }}
                              href="#solutions"
                              className="navbar__dropdown-item"
                              onClick={(e) => {
                                e.preventDefault();
                                handleNavClick('#solutions');
                                setDropdownOpen(false);
                              }}
                              onKeyDown={(e) => handleItemKeyDown(e, index)}
                              role="menuitem"
                              tabIndex={0}
                            >
                              <div className="navbar__dropdown-dot" aria-hidden="true" />
                              <div className="navbar__dropdown-content">
                                <div className="navbar__dropdown-label">{s.label}</div>
                                <div className="navbar__dropdown-desc">{s.desc}</div>
                              </div>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={link.label} className="navbar__item" role="none">
                  <a
                    href={link.href}
                    className="navbar__link"
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    role="menuitem"
                  >
                    {link.label}
                  </a>
                </li>
              )
            )}
          </ul>

          {/* CTA */}
          <div className="navbar__actions">
            <a
              href="#/coming-soon"
              className="btn btn--primary btn--icon"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#/coming-soon';
              }}
              id="nav-cta"
            >
              Login
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            aria-modal="true"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <div className="mobile-menu__inner">
              <nav>
                <ul className="mobile-menu__links">
                  {navLinks.map((link, i) =>
                    link.hasDropdown ? (
                      <motion.li
                        key={link.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.25 }}
                        className="mobile-menu__item--has-sub"
                      >
                        <button
                          className={`mobile-menu__link mobile-menu__link--btn${mobileSolutionsOpen ? ' mobile-menu__link--active' : ''}`}
                          onClick={() => setMobileSolutionsOpen((o) => !o)}
                          aria-expanded={mobileSolutionsOpen}
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            size={18}
                            className={`navbar__chevron${mobileSolutionsOpen ? ' rotated' : ''}`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileSolutionsOpen && (
                            <motion.div
                              className="mobile-menu__sublinks"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            >
                              {solutions.map((s) => (
                                <a
                                  key={s.label}
                                  href="#solutions"
                                  className="mobile-menu__sublink"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick('#solutions');
                                  }}
                                >
                                  <div className="mobile-menu__sublink-dot" aria-hidden="true" />
                                  <div>
                                    <div className="mobile-menu__sublink-title">{s.label}</div>
                                    <div className="mobile-menu__sublink-desc">{s.desc}</div>
                                  </div>
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    ) : (
                      <motion.li
                        key={link.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.25 }}
                      >
                        <a
                          href={link.href}
                          className="mobile-menu__link"
                          onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                        >
                          {link.label}
                        </a>
                      </motion.li>
                    )
                  )}
                </ul>
              </nav>
              <div className="mobile-menu__footer">
                <a
                  href="#/coming-soon"
                  className="btn btn--primary btn--lg"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    window.location.hash = '#/coming-soon';
                  }}
                >
                  Login
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
