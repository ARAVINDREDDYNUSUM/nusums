import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import {
  Play,
  Pause,
  Volume2,
  Calendar,
  CheckCircle2,
  FileText,
  ArrowRight,
  Database
} from 'lucide-react';
import './Solutions.css';

interface DialogueTurn {
  id: number;
  time: string;
  speaker: 'agent' | 'customer';
  speakerLabel: string;
  text: string;
}

const sampleTranscript: DialogueTurn[] = [
  {
    id: 1,
    time: '0:02',
    speaker: 'agent',
    speakerLabel: 'Nusums Voice Agent',
    text: "Hi Sarah, this is Nusums following up on the inquiry you submitted a moment ago regarding automated lead follow-up. Do you have two minutes to see if we can help?",
  },
  {
    id: 2,
    time: '0:12',
    speaker: 'customer',
    speakerLabel: 'Sarah Jenkins (Prospective Client)',
    text: "Hey! Yes, perfect timing. We have about 15 reps on our team and our biggest bottleneck is getting back to leads while they're still hot.",
  },
  {
    id: 3,
    time: '0:24',
    speaker: 'agent',
    speakerLabel: 'Nusums Voice Agent',
    text: "That's exactly what we solve. Typically our voice agents trigger outreach within 60 seconds of form submission. Are you looking to integrate this directly into your existing CRM, like HubSpot or Salesforce?",
  },
  {
    id: 4,
    time: '0:38',
    speaker: 'customer',
    speakerLabel: 'Sarah Jenkins (Prospective Client)',
    text: "We use HubSpot. Does the AI log the call recording and structured notes directly onto the contact record?",
  },
  {
    id: 5,
    time: '0:47',
    speaker: 'agent',
    speakerLabel: 'Nusums Voice Agent',
    text: "Yes, exactly. Full verbatim transcripts, audio playback, and verified disposition tags are logged automatically. Would you be open to a 20-minute live demonstration with one of our solutions engineers this Thursday at 2:30 PM?",
  },
  {
    id: 6,
    time: '1:02',
    speaker: 'customer',
    speakerLabel: 'Sarah Jenkins (Prospective Client)',
    text: "Thursday at 2:30 PM works great for me. Send the invite to this email.",
  },
  {
    id: 7,
    time: '1:09',
    speaker: 'agent',
    speakerLabel: 'Nusums Voice Agent',
    text: "Confirmed, Sarah! I've scheduled that on your calendar and sent a confirmation link to your inbox. Have a wonderful rest of your day!",
  },
];

const Solutions: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTurn, setActiveTurn] = useState<number>(3); // Default to turning turn 3

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="solutions section"
      id="solutions"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="demo-heading"
    >
      <div className="container">
        {/* Anchor alias for #call-demo */}
        <div id="call-demo" className="demo-anchor-bridge" />

        {/* Editorial Section Header */}
        <div className="solutions__header">
          <div className="solutions__eyebrow-row">
            <motion.span
              className="eyebrow solutions__eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Sample AI Call Demonstration
            </motion.span>
          </div>

          <div className="solutions__header-grid">
            <motion.div
              className="solutions__header-left"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                id="demo-heading"
                className="section-heading solutions__heading"
              >
                Experience a Real AI Telecall<br />and Its Structured Summary.
              </h2>
            </motion.div>

            <motion.div
              className="solutions__header-right"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="section-subtext solutions__subtext">
                Inspect how an AI telecaller conducts a natural qualification call: engaging with human-like tempo,
                answering technical questions within configured boundaries, and synthesizing structured CRM data.
              </p>
              <div className="demo-disclaimer-pill">
                <span>Illustrative telecalling simulation • Real production audio verified per campaign</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dual Demonstration Container: Left = Interactive Call Player; Right = Structured Call Summary */}
        <div className="demo-container">
          {/* Left: Interactive Call & Transcript Player */}
          <div className="demo-player-card">
            <div className="demo-player__header">
              <div className="demo-player__call-info">
                <span className="demo-player__pulse" />
                <div>
                  <span className="demo-player__call-title">Call Session #QL-8492</span>
                  <span className="demo-player__call-sub">Inbound Lead Qualification • Duration: 1m 18s</span>
                </div>
              </div>
              <div className="demo-player__badge">Completed Call</div>
            </div>

            {/* Audio Waveform & Playback Bar */}
            <div className="demo-player__waveform-box" aria-hidden="true">
              <button
                type="button"
                className="demo-player__play-btn"
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? 'Pause call audio' : 'Play call audio'}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>

              <div className="demo-player__wave-visual">
                {[30, 45, 60, 25, 75, 90, 50, 40, 65, 80, 55, 35, 70, 85, 40, 60, 75, 50, 30, 45, 60, 80, 40, 20].map((h, idx) => (
                  <span
                    key={idx}
                    className={`wave-bar ${isPlaying ? 'wave-bar--animated' : ''}`}
                    style={{ height: `${h}%`, animationDelay: `${idx * 0.05}s` }}
                  />
                ))}
              </div>

              <div className="demo-player__timer">
                <Volume2 size={14} className="demo-player__vol" />
                <span>01:18</span>
              </div>
            </div>

            {/* Verbatim Transcript Feed */}
            <div className="demo-player__transcript-feed" role="region" aria-label="Call Transcript">
              {sampleTranscript.map((turn) => {
                const isSelected = activeTurn === turn.id;
                return (
                  <div
                    key={turn.id}
                    className={`transcript-bubble transcript-bubble--${turn.speaker} ${isSelected ? 'transcript-bubble--selected' : ''}`}
                    onClick={() => setActiveTurn(turn.id)}
                  >
                    <div className="transcript-bubble__meta">
                      <span className="transcript-bubble__speaker">{turn.speakerLabel}</span>
                      <span className="transcript-bubble__time">{turn.time}</span>
                    </div>
                    <p className="transcript-bubble__text">{turn.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Automated Post-Call Intelligence & CRM Summary */}
          <div className="demo-summary-card">
            <div className="demo-summary__top">
              <div className="demo-summary__identity">
                <FileText size={18} className="demo-summary__icon" />
                <h3 className="demo-summary__title">Automated Call Summary</h3>
              </div>
              <span className="demo-summary__verified-badge">
                <CheckCircle2 size={12} />
                CRM Synced
              </span>
            </div>

            {/* Disposition Highlight */}
            <div className="demo-summary__disposition-box">
              <div className="demo-summary__disp-label">Call Disposition</div>
              <div className="demo-summary__disp-val">Qualified Lead • High Intent</div>
              <div className="demo-summary__disp-sub">
                Prospect confirmed team size (15 reps), pain point (speed-to-lead), and requested live solution demo.
              </div>
            </div>

            {/* Extracted Structured Field Entities */}
            <div className="demo-summary__fields-grid">
              <div className="demo-summary__field-cell">
                <span className="demo-field-k">Contact Name</span>
                <span className="demo-field-v">Sarah Jenkins</span>
              </div>
              <div className="demo-summary__field-cell">
                <span className="demo-field-k">Team Size</span>
                <span className="demo-field-v">15 Sales Reps</span>
              </div>
              <div className="demo-summary__field-cell">
                <span className="demo-field-k">Core Constraint</span>
                <span className="demo-field-v">Speed-to-lead latency</span>
              </div>
              <div className="demo-summary__field-cell">
                <span className="demo-field-k">CRM Target</span>
                <span className="demo-field-v">HubSpot CRM</span>
              </div>
            </div>

            {/* Calendar Event Generated */}
            <div className="demo-summary__action-card">
              <div className="demo-summary__action-header">
                <Calendar size={16} className="demo-action-icon" />
                <span className="demo-action-title">Meeting Scheduled Automatically</span>
              </div>
              <div className="demo-action-content">
                <strong>Thursday, 2:30 PM EST</strong>
                <span>20-Minute Solution Demonstration • Calendar invite dispatched to sarah@acmelogistics.com</span>
              </div>
            </div>

            {/* Downstream Actions Log */}
            <div className="demo-summary__log-strip">
              <Database size={14} className="demo-log-icon" />
              <span>HubSpot contact updated • Audio recording attached • Slack alert dispatched to Account Exec</span>
            </div>

            <div className="demo-summary__cta-wrap">
              <a
                href="#use-cases"
                className="btn btn--outline btn--icon"
                onClick={(e) => { e.preventDefault(); handleNav('#use-cases'); }}
              >
                Explore Telecalling Use Cases <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
