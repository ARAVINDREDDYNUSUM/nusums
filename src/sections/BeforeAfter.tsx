import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import {
  Volume2,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Search,
  ExternalLink
} from 'lucide-react';
import './BeforeAfter.css';

interface ActivityLogItem {
  id: string;
  contact: string;
  company: string;
  time: string;
  duration: string;
  disposition: string;
  dispositionColor: 'green' | 'blue' | 'amber' | 'slate';
  nextAction: string;
  transcriptSnippet: string;
}

const sampleActivityLogs: ActivityLogItem[] = [
  {
    id: 'call-1',
    contact: 'Sarah Jenkins',
    company: 'Acme Logistics',
    time: 'Today, 2:14 PM',
    duration: '1m 18s',
    disposition: 'Qualified Lead',
    dispositionColor: 'green',
    nextAction: 'Meeting Scheduled (Thu 2:30 PM)',
    transcriptSnippet: 'Confirmed budget and 15-rep team size. Requested live demo for Thursday afternoon.',
  },
  {
    id: 'call-2',
    contact: 'David Miller',
    company: 'Apex Health Systems',
    time: 'Today, 1:45 PM',
    duration: '0m 45s',
    disposition: 'Appointment Confirmed',
    dispositionColor: 'blue',
    nextAction: 'Calendar Confirmed & Synced',
    transcriptSnippet: 'Confirmed attendance for Friday 10:00 AM clinical consultation. No changes required.',
  },
  {
    id: 'call-3',
    contact: 'Elena Rostova',
    company: 'Summit Capital Partners',
    time: 'Today, 1:12 PM',
    duration: '2m 05s',
    disposition: 'Human Handoff Requested',
    dispositionColor: 'amber',
    nextAction: 'Transferred to Sr. Account Manager',
    transcriptSnippet: 'Prospect asked specific enterprise compliance question. Transferred smoothly to human specialist.',
  },
  {
    id: 'call-4',
    contact: 'Marcus Vance',
    company: 'Vance Commerce Group',
    time: 'Today, 12:30 PM',
    duration: '0m 28s',
    disposition: 'Voicemail Left',
    dispositionColor: 'slate',
    nextAction: 'Auto-scheduled Callback in 24h',
    transcriptSnippet: 'Answered by voicemail. AI telecaller left concise, personalized callback reference message.',
  },
];

const BeforeAfter: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });
  const [selectedCallId, setSelectedCallId] = useState<string>('call-1');

  const selectedCall = sampleActivityLogs.find((c) => c.id === selectedCallId) || sampleActivityLogs[0];


  return (
    <section
      className="activity-review section"
      id="activity"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="activity-heading"
    >
      <div className="container">
        {/* Anchor alias for #workflow */}
        <div id="workflow" className="activity-anchor-bridge" />

        {/* Editorial Section Header */}
        <div className="activity-review__header">
          <div className="activity-review__eyebrow-row">
            <motion.span
              className="eyebrow activity-review__eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Activity Review &amp; Outcomes
            </motion.span>
          </div>

          <div className="activity-review__header-grid">
            <motion.div
              className="activity-review__header-left"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                id="activity-heading"
                className="section-heading activity-review__heading"
              >
                Complete Visibility on<br />Every Call and Outcome.
              </h2>
            </motion.div>

            <motion.div
              className="activity-review__header-right"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="section-subtext activity-review__subtext">
                How managers and teams review calling campaigns: tracking connect rates, inspecting verbatim transcripts,
                and verifying structured outcome dispositions in real time.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Top Operational Telemetry Cards */}
        <div className="activity-kpis-grid">
          <div className="kpi-card">
            <span className="kpi-card__label">Daily Calls Dispatched</span>
            <span className="kpi-card__value">482 Calls</span>
            <span className="kpi-card__sub">Across active outbound campaigns</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-card__label">Connect Rate</span>
            <span className="kpi-card__value">68.4%</span>
            <span className="kpi-card__sub">Answered live by customer</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-card__label">Avg Call Duration</span>
            <span className="kpi-card__value">1m 38s</span>
            <span className="kpi-card__sub">Focused, qualification-oriented</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-card__label">Structured Dispositions</span>
            <span className="kpi-card__value">100% Synced</span>
            <span className="kpi-card__sub">Zero lost or unlogged calls</span>
          </div>
        </div>

        {/* Main Activity Review Console */}
        <div className="activity-console">
          {/* Left Table / Call Activity Stream */}
          <div className="activity-table-wrap">
            <div className="activity-table-head">
              <div className="activity-table-title">Recent Call Activity Stream</div>
              <div className="activity-search-pill" aria-hidden="true">
                <Search size={13} />
                <span>Filter by disposition...</span>
              </div>
            </div>

            <div className="activity-list" role="list">
              {sampleActivityLogs.map((item) => {
                const isSelected = selectedCallId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`activity-item ${isSelected ? 'activity-item--selected' : ''}`}
                    onClick={() => setSelectedCallId(item.id)}
                    role="listitem"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCallId(item.id);
                      }
                    }}
                  >
                    <div className="activity-item__left">
                      <div className="activity-item__name-row">
                        <span className="activity-item__name">{item.contact}</span>
                        <span className="activity-item__company">• {item.company}</span>
                      </div>
                      <div className="activity-item__meta">
                        <span>{item.time}</span>
                        <span>•</span>
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <div className="activity-item__right">
                      <span className={`disp-tag disp-tag--${item.dispositionColor}`}>
                        {item.disposition}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Selected Call Detail Inspector */}
          <div className="activity-inspector-card">
            <div className="inspector-top">
              <div className="inspector-caller-id">
                <PhoneCall size={16} className="inspector-phone-icon" />
                <div>
                  <h4 className="inspector-name">{selectedCall.contact}</h4>
                  <span className="inspector-sub">{selectedCall.company} • {selectedCall.time}</span>
                </div>
              </div>
              <span className={`disp-tag disp-tag--${selectedCall.dispositionColor}`}>
                {selectedCall.disposition}
              </span>
            </div>

            <div className="inspector-audio-strip">
              <Volume2 size={16} className="inspector-audio-icon" />
              <span>Call Recording Available (1m 18s)</span>
              <span className="inspector-listen-btn">Play Recording</span>
            </div>

            <div className="inspector-body">
              <div className="inspector-section-label">Automated Call Summary &amp; Diff</div>
              <p className="inspector-snippet">{selectedCall.transcriptSnippet}</p>

              <div className="inspector-next-action">
                <CheckCircle2 size={14} className="inspector-action-check" />
                <div>
                  <strong>Next Action Executed:</strong>
                  <span>{selectedCall.nextAction}</span>
                </div>
              </div>
            </div>

            <div className="inspector-footer">
              <div className="inspector-crm-link">
                <span>View Contact in CRM</span>
                <ExternalLink size={12} />
              </div>
            </div>
          </div>
        </div>

        {/* Before vs After Telecalling Operations Summary */}
        <div className="telecalling-contrast-card">
          <div className="contrast-side contrast-side--old">
            <span className="contrast-badge contrast-badge--old">Traditional Manual Telecalling</span>
            <ul className="contrast-list">
              <li>Up to 65% of time wasted dialing numbers and waiting on voicemails</li>
              <li>Delayed response times to fresh inbound web leads (hours or days)</li>
              <li>Post-call notes are rushed, fragmented, or skipped under pressure</li>
              <li>Hiring and turnover costs scale linearly with call volume</li>
            </ul>
          </div>

          <div className="contrast-divider" aria-hidden="true">
            <ArrowRight size={20} className="contrast-arrow" />
          </div>

          <div className="contrast-side contrast-side--new">
            <span className="contrast-badge contrast-badge--new">With Nusums AI Telecalling</span>
            <ul className="contrast-list">
              <li>100% of outbound calls executed with consistent, polite human cadence</li>
              <li>Inbound speed-to-lead under 60 seconds, capturing leads while warm</li>
              <li>Automated verbatim transcripts and structured field dispositions in CRM</li>
              <li>Scales call capacity seamlessly without adding dedicated caller seats</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
