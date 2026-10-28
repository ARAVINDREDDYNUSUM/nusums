import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import {
  Inbox,
  PhoneCall,
  CalendarCheck,
  FileSpreadsheet,
  CheckCircle2,
  ArrowRight,
  MapPin
} from 'lucide-react';
import './Introduction.css';

const pillars = [
  {
    title: 'Natural Conversational Cadence',
    desc: 'Voice agents that listen, understand real-world pauses, and speak with a human-like tempo—free of rigid, robotic IVR phone trees.',
  },
  {
    title: 'Structured Outcome Logging',
    desc: 'Every completed call is instantly transcribed, summarized into key takeaway points, and synced into your CRM with verified field values.',
  },
  {
    title: 'Strict Business Guardrails',
    desc: 'The AI caller adheres strictly to your authorized call script and knowledge boundaries—never guessing answers or making unauthorized claims.',
  },
];

interface WorkflowStep {
  stepNum: string;
  badge: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  scenarioSnippet: {
    label: string;
    detail: string;
    tag?: string;
  };
}

const workflowSteps: WorkflowStep[] = [
  {
    stepNum: '01',
    badge: 'Step 01 • Ingest',
    title: 'A lead comes in',
    desc: 'A customer enquiry is ready for follow-up.',
    icon: <Inbox size={20} />,
    scenarioSnippet: {
      label: 'New Property Enquiry',
      detail: 'Arjun M. requests details for a 2BHK apartment in Kochi.',
      tag: 'Ready for outreach',
    },
  },
  {
    stepNum: '02',
    badge: 'Step 02 • Dialogue',
    title: 'The AI speaks with the customer',
    desc: 'It asks relevant questions and learns what the customer needs.',
    icon: <PhoneCall size={20} />,
    scenarioSnippet: {
      label: 'Conversational Turn-Taking',
      detail: 'Clarifies budget (₹65L), preferred location (Kakkanad), and timeline naturally.',
      tag: 'Bilingual (Malayalam / English)',
    },
  },
  {
    stepNum: '03',
    badge: 'Step 03 • Agreement',
    title: 'The next step is agreed',
    desc: 'For example, a property enquiry could result in a site-visit booking and a location message.',
    icon: <CalendarCheck size={20} />,
    scenarioSnippet: {
      label: 'Site-Visit Confirmed',
      detail: 'Saturday 10:30 AM visit arranged; location pin & brochure prepared for instant dispatch.',
      tag: 'Confirmed with client',
    },
  },
  {
    stepNum: '04',
    badge: 'Step 04 • Handoff',
    title: 'The outcome is recorded',
    desc: 'The call summary and agreed follow-up are made available to the team.',
    icon: <FileSpreadsheet size={20} />,
    scenarioSnippet: {
      label: 'Logged & Team Alerted',
      detail: 'Call summary, budget tags, and appointment synced to CRM / Google Sheets for sales rep.',
      tag: 'Ready for closing',
    },
  },
];

const Introduction: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="intro section" id="about" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        {/* Editorial Side-by-Side Header */}
        <div className="intro__header">
          <div className="intro__eyebrow-row">
            <motion.span
              className="eyebrow intro__eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              AI Telecalling Software
            </motion.span>
          </div>

          <div className="intro__header-grid">
            <motion.div
              className="intro__header-left"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="section-heading intro__heading">
                Conversational Voice AI<br />for Business Telecalling.
              </h2>
            </motion.div>

            <motion.div
              className="intro__header-right"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
            <p className="section-subtext intro__subtext">
              Nusums is developing intelligent AI telecalling software for modern business
              telecalling services. Our voice agents handle repetitive outbound follow-ups, qualification
              calls, and scheduling reminders with natural conversational flow—automatically transcribing,
              extracting data, and updating your CRM so human teams can focus on closing deals and solving complex client needs.
            </p>
            <div className="intro__header-actions">
              <a
                href="#how-it-works"
                className="btn btn--outline btn--icon"
                onClick={(e) => { e.preventDefault(); handleNav('#how-it-works'); }}
              >
                See How It Works <ArrowRight size={14} />
              </a>
              <a
                href="#call-demo"
                className="btn btn--primary btn--icon"
                onClick={(e) => { e.preventDefault(); handleNav('#call-demo'); }}
              >
                Listen to Sample Call <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

        {/* 3 Core Product Pillars */}
        <div className="intro__pillars-grid">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              className="intro__pillar-card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="intro__pillar-icon" aria-hidden="true">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <h3 className="intro__pillar-title">{pillar.title}</h3>
                <p className="intro__pillar-desc">{pillar.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Anchor point preserved for navigation */}
        <div id="how-it-works" className="intro__challenges-bridge" />
        <div id="challenges" className="intro__challenges-bridge" />

        {/* =========================================
            HOW IT WORKS: FROM NEW ENQUIRY TO NEXT STEP
           ========================================= */}
        <div className="intro__how-header">
          <div className="intro__how-left">
            <span className="eyebrow intro__how-eyebrow">How it works</span>
            <h3 className="intro__how-title">
              From a new enquiry to a clear next step.
            </h3>
          </div>
          <p className="intro__how-desc">
            An AI telecaller speaks with the customer, captures the details that matter, and records what should happen next.
          </p>
        </div>

        {/* 4-Step Telecalling Workflow Cards */}
        <div className="intro__workflow-grid">
          {workflowSteps.map((step, i) => (
            <motion.div
              key={step.stepNum}
              className="intro__workflow-card"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="intro__wf-top">
                <span className="intro__wf-badge">{step.badge}</span>
                <div className="intro__wf-icon" aria-hidden="true">
                  {step.icon}
                </div>
              </div>

              <h4 className="intro__wf-title">{step.title}</h4>
              <p className="intro__wf-desc">{step.desc}</p>

              {/* Grounded Contextual Snippet for the Step */}
              <div className="intro__wf-snippet" aria-hidden="true">
                <div className="intro__wf-snippet-head">
                  <span className="intro__wf-snippet-lbl">{step.scenarioSnippet.label}</span>
                  {step.scenarioSnippet.tag && (
                    <span className="intro__wf-snippet-tag">{step.scenarioSnippet.tag}</span>
                  )}
                </div>
                <p className="intro__wf-snippet-detail">{step.scenarioSnippet.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Illustrative Scenario Reference Callout */}
        <div className="intro__scenario-note">
          <div className="intro__scenario-badge">
            <MapPin size={14} className="intro__scenario-pin" />
            <span>Illustrative Product Concept</span>
          </div>
          <p className="intro__scenario-text">
            <strong>Sample scenario context:</strong> A customer enquiring about a 2BHK residential property in Kochi.
            The AI telecaller clarifies location preference and budget, arranges a site visit for Saturday morning,
            and prepares location details and follow-up notes for the sales team.
            <em> (Language support such as Malayalam and English, instant WhatsApp location messages, and direct CRM or Google Sheets updates reflect illustrative workflow capabilities for client customization).</em>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
