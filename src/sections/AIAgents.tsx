import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../components/useInView';
import { ShieldCheck, PhoneForwarded, UserCheck, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import './AIAgents.css';

const oversightPillars = [
  {
    icon: <PhoneForwarded size={22} className="ai-pillar__icon-svg" />,
    tag: 'Live Escalation Protocol',
    title: 'Seamless Human Transfer',
    desc: 'When a prospect requests a human representative or asks a question beyond configured script parameters, the call transfers live via telephony SIP or queues an immediate priority callback with full context.',
  },
  {
    icon: <ShieldCheck size={22} className="ai-pillar__icon-svg" />,
    tag: 'Configured Guardrails',
    title: 'Strict Topic Boundaries',
    desc: 'The voice agent operates strictly within your authorized business knowledge base and approved talking points. It will never guess answers, invent pricing, or make unverified commitments.',
  },
  {
    icon: <UserCheck size={22} className="ai-pillar__icon-svg" />,
    tag: 'Quality Assurance',
    title: '100% Audio & Transcript Audits',
    desc: 'Every call generates a searchable verbatim transcript and timestamped audio recording, allowing managers to inspect execution quality, flag outliers, and refine conversation flows.',
  },
];

const AIAgents: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });
  const [activePath, setActivePath] = useState<'standard' | 'transfer'>('standard');

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="ai-agents section"
      id="ai-agents"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="oversight-heading"
    >
      <div className="container">
        {/* Anchor alias for #oversight */}
        <div id="oversight" className="oversight-anchor-bridge" />

        {/* Editorial Section Header */}
        <div className="ai-agents__header">
          <div className="ai-agents__eyebrow-row">
            <motion.span
              className="eyebrow ai-agents__eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Human Oversight &amp; Handoff
            </motion.span>
          </div>

          <div className="ai-agents__header-grid">
            <motion.div
              className="ai-agents__header-left"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                id="oversight-heading"
                className="section-heading ai-agents__heading"
              >
                Conversational Autonomy with<br />Total Human Control.
              </h2>
            </motion.div>

            <motion.div
              className="ai-agents__header-right"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="section-subtext ai-agents__subtext">
                Voice AI should never be a black box. Nusums builds strict, confirmed safety boundaries into every
                telecalling workflow—ensuring routine calls execute smoothly while human specialists retain oversight and transfer capabilities.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 3 Core Architecture Pillars */}
        <div className="ai-agents__pillars-grid">
          {oversightPillars.map((p, i) => (
            <motion.div
              key={p.title}
              className="ai-pillar-card"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
            >
              <div className="ai-pillar-card__top">
                <span className="ai-pillar-card__badge">{p.tag}</span>
                <div className="ai-pillar-card__icon" aria-hidden="true">
                  {p.icon}
                </div>
              </div>
              <h3 className="ai-pillar-card__title">{p.title}</h3>
              <p className="ai-pillar-card__desc">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Dual-Mode Architecture Demonstration */}
        <div className="ai-arch-demo">
          <div className="ai-arch-demo__header">
            <div>
              <span className="eyebrow">Call Routing Protocol</span>
              <h3 className="ai-arch-demo__title">Confirmed Handoff Execution Flow</h3>
            </div>
            <div className="ai-arch-demo__toggle" role="tablist" aria-label="Call Routing Protocols">
              <button
                role="tab"
                aria-selected={activePath === 'standard'}
                className={`ai-arch-demo__btn ${activePath === 'standard' ? 'ai-arch-demo__btn--active' : ''}`}
                onClick={() => setActivePath('standard')}
              >
                Standard Qualification Path
              </button>
              <button
                role="tab"
                aria-selected={activePath === 'transfer'}
                className={`ai-arch-demo__btn ${activePath === 'transfer' ? 'ai-arch-demo__btn--active' : ''}`}
                onClick={() => setActivePath('transfer')}
              >
                Live Human Handoff Path
              </button>
            </div>
          </div>

          <div className="ai-arch-demo__body">
            <AnimatePresence mode="wait">
              {activePath === 'standard' ? (
                <motion.div
                  key="standard"
                  className="ai-arch-panel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="ai-arch-panel__flow">
                    <div className="ai-arch-panel__stage">
                      <span className="ai-arch-panel__num">01</span>
                      <div className="ai-arch-panel__stage-text">
                        <strong>Lead Qualification Script</strong>
                        <span>Voice agent asks scheduled qualification questions naturally</span>
                      </div>
                    </div>
                    <span className="ai-arch-panel__arrow">→</span>
                    <div className="ai-arch-panel__stage">
                      <span className="ai-arch-panel__num">02</span>
                      <div className="ai-arch-panel__stage-text">
                        <strong>Customer Inquiries Answered</strong>
                        <span>Answers basic FAQs strictly from authorized product docs</span>
                      </div>
                    </div>
                    <span className="ai-arch-panel__arrow">→</span>
                    <div className="ai-arch-panel__stage ai-arch-panel__stage--accent">
                      <span className="ai-arch-panel__num">03</span>
                      <div className="ai-arch-panel__stage-text">
                        <strong>Meeting Booked &amp; CRM Synced</strong>
                        <span>Calendar invite placed; transcript &amp; recording saved to record</span>
                      </div>
                    </div>
                  </div>
                  <div className="ai-arch-panel__context-strip">
                    <CheckCircle2 size={14} className="ai-arch-panel__check" />
                    <span>Confirmed product behavior: Routine calls complete autonomously without human intervention needed.</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="transfer"
                  className="ai-arch-panel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="ai-arch-panel__flow">
                    <div className="ai-arch-panel__stage">
                      <span className="ai-arch-panel__num">01</span>
                      <div className="ai-arch-panel__stage-text">
                        <strong>Off-Script or Rep Request</strong>
                        <span>Customer asks complex contract query or says "Let me speak to a manager"</span>
                      </div>
                    </div>
                    <span className="ai-arch-panel__arrow">→</span>
                    <div className="ai-arch-panel__stage ai-arch-panel__stage--warning">
                      <span className="ai-arch-panel__num">02</span>
                      <div className="ai-arch-panel__stage-text">
                        <strong>Context Packaging</strong>
                        <span>AI politely pauses; packages call transcript and verified fields</span>
                      </div>
                    </div>
                    <span className="ai-arch-panel__arrow">→</span>
                    <div className="ai-arch-panel__stage">
                      <span className="ai-arch-panel__num">03</span>
                      <div className="ai-arch-panel__stage-text">
                        <strong>Live Telephony Warm Transfer</strong>
                        <span>SIP bridge routes call to available human rep with screen-pop summary</span>
                      </div>
                    </div>
                  </div>
                  <div className="ai-arch-panel__context-strip">
                    <CheckCircle2 size={14} className="ai-arch-panel__check" />
                    <span>Confirmed product behavior: If no human rep is online, the AI schedules a priority callback time.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Security & Reliability Grounding Banner */}
        <div className="ai-security-banner">
          <div className="ai-security-banner__left">
            <div className="ai-security-banner__icon" aria-hidden="true">
              <Lock size={20} />
            </div>
            <div>
              <h4 className="ai-security-banner__title">
                Zero Public Model Training • Encrypted SIP Telephony • Full Audit Records
              </h4>
              <p className="ai-security-banner__desc">
                Your business audio and customer voice data are never used to train public AI models.
                All calls travel over encrypted telephony channels, and all recordings remain under your organization's direct control.
              </p>
            </div>
          </div>
          <div className="ai-security-banner__right">
            <a
              href="#contact"
              className="btn btn--outline btn--icon"
              onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}
            >
              Discuss Oversight &amp; Compliance <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAgents;
