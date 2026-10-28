import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import {
  Compass,
  FileCode,
  Layers,
  CheckCheck,
  TrendingUp,
  ShieldCheck,
  Network,
  RefreshCw,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import './WhyUs.css';

const steps = [
  {
    num: '01',
    icon: <Compass size={20} />,
    title: 'Call Goal Discovery',
    desc: 'We audit your calling objective: identifying campaign targets, qualification criteria, script FAQs, and CRM field requirements.',
  },
  {
    num: '02',
    icon: <FileCode size={20} />,
    title: 'Script & Boundary Design',
    desc: 'We map conversational paths, calibrate natural pauses and tone, and establish strict guardrails and human handoff thresholds.',
  },
  {
    num: '03',
    icon: <Layers size={20} />,
    title: 'Telephony & CRM Integration',
    desc: 'We connect verified business caller IDs, configure SIP telephony trunks, and link bi-directional CRM triggers (HubSpot, Salesforce, etc.).',
  },
  {
    num: '04',
    icon: <CheckCheck size={20} />,
    title: 'Supervised Pilot Testing',
    desc: 'We execute a controlled pilot batch with simulated and live calls, validating intent detection, transcript accuracy, and handoff flows.',
  },
  {
    num: '05',
    icon: <TrendingUp size={20} />,
    title: 'Scaled Campaign Launch',
    desc: 'We deploy full production dialing with real-time analytics, automated CRM logging, and ongoing conversational calibration.',
  },
];

const values = [
  {
    num: '01',
    icon: <ShieldCheck size={22} />,
    tag: 'Instant Outreach',
    title: 'Immediate Speed-to-Lead',
    desc: 'Call inbound web leads within 60 seconds while interest is at its peak. Capture warm prospects before they research competitors or go cold.',
  },
  {
    num: '02',
    icon: <Network size={22} />,
    tag: 'Standardized Data',
    title: '100% Verified CRM Sync',
    desc: 'Every call automatically logs verbatim audio, clean transcripts, and standardized disposition tags—eliminating rushed or missing rep notes.',
  },
  {
    num: '03',
    icon: <RefreshCw size={22} />,
    tag: 'Elastic Capacity',
    title: 'Scale Without Seat Overhead',
    desc: 'Dial 100 or 10,000 calls per week without hiring waves, caller burnout, or idle payroll during seasonal dips.',
  },
];


const WhyUsAndApproach: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.06 });
  const [activeStepIndex, setActiveStepIndex] = useState<number>(1);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="approach-why section"
      id="approach"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="approach-heading"
    >
      <div className="container">
        {/* =========================================
            PART 1: 5-STAGE TELECALLING DEPLOYMENT
           ========================================= */}
        <div className="approach__header">
          <div className="approach__eyebrow-row">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Telecalling Rollout Methodology
            </motion.span>
          </div>

          <div className="approach__header-grid">
            <motion.div
              className="approach__header-left"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                id="approach-heading"
                className="section-heading approach__heading"
              >
                From Call Goal to<br />Live Production Dialing.
              </h2>
            </motion.div>

            <motion.div
              className="approach__header-right"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="section-subtext approach__subtext">
                A structured engineering process that ensures voice naturalness, script accuracy,
                telephony compliance, and clean CRM integration before launching at scale.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 5-Step Timeline Grid */}
        <div className="approach__timeline" role="region" aria-label="5-Stage Approach">
          {steps.map((step, i) => {
            const isActive = activeStepIndex === i;
            return (
              <div
                key={step.num}
                className={`approach-step ${isActive ? 'approach-step--active' : ''}`}
                onClick={() => setActiveStepIndex(i)}
                onMouseEnter={() => setActiveStepIndex(i)}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                aria-label={`Step ${step.num}: ${step.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStepIndex(i);
                  }
                }}
              >
                <div className="approach-step__bar" aria-hidden="true" />
                <div className="approach-step__top">
                  <span className="approach-step__num">{step.num}</span>
                  <div className="approach-step__icon" aria-hidden="true">{step.icon}</div>
                </div>
                <h3 className="approach-step__title">{step.title}</h3>
                <p className="approach-step__desc">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* =========================================
            PART 2: THE VALUE OF AI TELECALLING
           ========================================= */}
        <div id="value" className="value-bridge" />
        <div className="value-block">
          <div className="value-block__header">
            <div>
              <span className="eyebrow">The Value of Voice Automation</span>
              <h3 className="value-block__title">More Conversations. Zero Rep Burnout.</h3>
            </div>
            <p className="value-block__subtext">
              Deploying conversational AI for telecalling delivers three tangible advantages to sales and support operations:
            </p>
          </div>

          <div className="value-block__grid">
            {values.map((v) => (
              <div key={v.num} className="value-card">
                <div className="value-card__top">
                  <span className="value-card__badge">{v.tag}</span>
                  <span className="value-card__num">{v.num}</span>
                </div>
                <div className="value-card__title-row">
                  <div className="value-card__icon" aria-hidden="true">{v.icon}</div>
                  <h4 className="value-card__title">{v.title}</h4>
                </div>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================
            PART 3: WHY NUSUMS & PILOT ENGAGEMENT MODEL
           ========================================= */}
        <div id="why-us" className="why-us-bridge" />
        <div className="why-us-pricing-container">
          <div className="wup-left">
            <span className="eyebrow">Why Nusums</span>
            <h3 className="wup-left__title">
              Voice AI Tailored to Your Business.<br />Not a Generic Robocaller.
            </h3>
            <p className="wup-left__desc">
              We approach every telecalling project with deep respect for your brand's reputation and customer experience.
              Our voice agents are engineered to represent your business with professionalism and precision.
            </p>

            <div className="wup-left__principles">
              {[
                { title: 'Sub-500ms Latency', desc: 'Natural voice cadence prevents awkward lag and speaks with conversational tempo.' },
                { title: 'Deterministic Guardrails', desc: 'Agents never guess or offer unauthorized terms; human escalation is always accessible.' },
                { title: 'Seamless CRM Sync', desc: 'Audio recordings, transcripts, and structured disposition fields update your stack instantly.' },
              ].map((item) => (
                <div key={item.title} className="wup-principle-item">
                  <CheckCircle2 size={16} className="wup-principle-check" />
                  <div>
                    <strong>{item.title}:</strong> <span>{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & Pilot Engagement Model Card */}
          <div className="wup-pricing-card">
            <div className="wup-pricing-card__badge">Pilot &amp; Early-Access Model</div>
            <h4 className="wup-pricing-card__title">Structured Telecalling Pilots</h4>
            <p className="wup-pricing-card__desc">
              Every business has unique call flows, CRM tools, and compliance needs. We structure transparent, milestone-based
              pilots that prove call quality and conversion before scaling volume.
            </p>

            <div className="wup-pricing-points">
              <div className="wup-pricing-point">
                <span className="wup-point-dot" />
                <div>
                  <strong>Pilot Discovery Consultation:</strong> Understand your current call volume, scripts, and telephony setup at zero obligation.
                </div>
              </div>
              <div className="wup-pricing-point">
                <span className="wup-point-dot" />
                <div>
                  <strong>Controlled Test Batch:</strong> Validate voice naturalness and disposition accuracy across 100–500 sample calls.
                </div>
              </div>
              <div className="wup-pricing-point">
                <span className="wup-point-dot" />
                <div>
                  <strong>Transparent Milestone Pricing:</strong> Scoped transparently by monthly call volume, CRM connectors, and campaign logic.
                </div>
              </div>
            </div>

            <div className="wup-pricing-action">
              <a
                href="#contact"
                className="btn btn--primary btn--icon"
                onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}
              >
                Request Telecalling Pilot Access <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsAndApproach;
