import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import { Clock, Unlink, BellOff, TrendingUp, ArrowRight } from 'lucide-react';
import './Challenges.css';

const Challenges: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      className="challenges section"
      id="challenges"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="challenges-heading"
    >
      <div className="container">
        {/* Side-by-side editorial header */}
        <div className="challenges__header">
          <div className="challenges__header-left">
            <motion.span
              className="eyebrow challenges__eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              The Challenge
            </motion.span>
            <motion.h2
              id="challenges-heading"
              className="section-heading challenges__heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Your Team Wasn't Built<br />for Repetitive Work.
            </motion.h2>
          </div>

          <motion.p
            className="section-subtext challenges__subtext"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            As operations grow, manual coordination and fragmented tools quietly
            drain capacity—pulling valuable attention away from strategic priorities.
          </motion.p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="challenges__bento">
          {/* TILE 1: Main Featured Tile — Strongest Visual Emphasis (Dark Navy) */}
          <motion.div
            className="bento-tile bento-tile--main"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-tile__top">
              <span className="bento-badge bento-badge--accent">
                01 • Core Constraint
              </span>
              <div className="bento-icon bento-icon--navy" aria-hidden="true">
                <Clock size={20} />
              </div>
            </div>

            <div className="bento-tile__body">
              <h3 className="bento-tile__title bento-tile__title--light">
                Manual Processes Consume Time
              </h3>
              <p className="bento-tile__desc bento-tile__desc--light">
                Repetitive, manual tasks pull attention away from the work that
                actually grows your business. Every hour spent on routine work is an
                hour not spent on strategic priorities.
              </p>
            </div>

            {/* Visual Indicator: Resource Allocation Drain */}
            <div className="bento-metric" aria-hidden="true">
              <div className="bento-metric__row">
                <span className="bento-metric__label">Routine manual tasks</span>
                <span className="bento-metric__tag">Attention drain</span>
              </div>
              <div className="bento-metric__bar">
                <div className="bento-metric__fill bento-metric__fill--blue" style={{ width: '68%' }} />
              </div>
              <div className="bento-metric__caption">
                Hours diverted from strategic client and business development
              </div>
            </div>
          </motion.div>

          {/* TILE 2: Supporting Tile — Disconnected Systems (White Card) */}
          <motion.div
            className="bento-tile bento-tile--supporting"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-tile__top">
              <span className="bento-badge">
                02 • Friction Point
              </span>
              <div className="bento-icon" aria-hidden="true">
                <Unlink size={20} />
              </div>
            </div>

            <div className="bento-tile__body">
              <h3 className="bento-tile__title">
                Disconnected Systems Create Friction
              </h3>
              <p className="bento-tile__desc">
                When tools don't talk to each other, teams spend time copying
                information between systems, creating unnecessary handoffs and
                opportunities for errors.
              </p>
            </div>

            {/* Visual Micro-Flow: Data Fragment */}
            <div className="bento-flow" aria-hidden="true">
              <span className="bento-flow__node">CRM</span>
              <span className="bento-flow__cross">⤬</span>
              <span className="bento-flow__node">Spreadsheet</span>
              <span className="bento-flow__cross">⤬</span>
              <span className="bento-flow__node">Inbox</span>
            </div>
          </motion.div>

          {/* TILE 3: Supporting Tile — Follow-Ups Become Inconsistent (White Card) */}
          <motion.div
            className="bento-tile bento-tile--supporting"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-tile__top">
              <span className="bento-badge">
                03 • Operational Risk
              </span>
              <div className="bento-icon" aria-hidden="true">
                <BellOff size={20} />
              </div>
            </div>

            <div className="bento-tile__body">
              <h3 className="bento-tile__title">
                Follow-Ups Become Inconsistent
              </h3>
              <p className="bento-tile__desc">
                Routine follow-up tasks — whether to leads, clients, or internal
                teams — can become delayed, missed, or inconsistent without a
                structured system to manage them.
              </p>
            </div>

            {/* Visual Micro-Tag: Delayed Status */}
            <div className="bento-status-pill" aria-hidden="true">
              <span className="bento-status-pill__dot" />
              <span>Unsynced follow-up timing</span>
            </div>
          </motion.div>

          {/* TILE 4: Feature-Span Tile — Bottlenecks Scale With the Business (Cloud Gray Surface) */}
          <motion.div
            className="bento-tile bento-tile--wide"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-tile__top">
              <span className="bento-badge">
                04 • Compounding Impact
              </span>
              <div className="bento-icon" aria-hidden="true">
                <TrendingUp size={20} />
              </div>
            </div>

            <div className="bento-tile__body">
              <h3 className="bento-tile__title">
                Bottlenecks Scale With the Business
              </h3>
              <p className="bento-tile__desc">
                Operational bottlenecks that feel manageable early on become
                significant constraints as your business grows. Manual processes
                that worked for a small team rarely scale smoothly.
              </p>
            </div>

            {/* Visual Growth Scale Diagram */}
            <div className="bento-scale-bar" aria-hidden="true">
              <div className="bento-scale-bar__item">
                <span className="bento-scale-bar__step">Small Team</span>
                <span className="bento-scale-bar__label">Ad-hoc workarounds</span>
              </div>
              <ArrowRight size={14} className="bento-scale-bar__arrow" />
              <div className="bento-scale-bar__item bento-scale-bar__item--active">
                <span className="bento-scale-bar__step">Growing Business</span>
                <span className="bento-scale-bar__label">Manual bottlenecks compound</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Challenges;
