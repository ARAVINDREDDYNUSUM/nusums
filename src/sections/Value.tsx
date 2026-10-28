import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import { ShieldCheck, Network, RefreshCw } from 'lucide-react';
import './Value.css';

interface ValueItem {
  num: string;
  tag: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const values: ValueItem[] = [
  {
    num: '01',
    tag: 'Reliability',
    title: 'Process Consistency',
    desc: 'Workflows run with exact precision every time—eliminating handoff errors, dropped inquiries, and the variability of manual data entry.',
    icon: <ShieldCheck size={20} className="value-card__icon-svg" />,
  },
  {
    num: '02',
    tag: 'Integration',
    title: 'Connected Stack',
    desc: 'Automation bridges the gaps between your existing software—unifying inboxes, CRMs, and internal databases without replacing tools.',
    icon: <Network size={20} className="value-card__icon-svg" />,
  },
  {
    num: '03',
    tag: 'Adaptability',
    title: 'Evolutive Systems',
    desc: 'Modular workflow logic adjusts gracefully as business rules shift, volume scales, or new applications are added to your operations.',
    icon: <RefreshCw size={20} className="value-card__icon-svg" />,
  },
];

const Value: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      className="value section"
      id="value"
      ref={ref as React.RefObject<HTMLElement>}
      aria-labelledby="value-heading"
    >
      <div className="container">
        {/* Editorial side-by-side header */}
        <div className="value__header">
          <div className="value__header-left">
            <motion.span
              className="eyebrow value__eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              The Value of Automation
            </motion.span>
            <motion.h2
              id="value-heading"
              className="section-heading value__heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Predictable Operations.<br />Zero Wasted Motion.
            </motion.h2>
          </div>

          <motion.div
            className="value__header-right"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="section-subtext value__subtext">
              Well-designed automation delivers three practical advantages to everyday
              operations—without requiring team retraining or software overhauls.
            </p>
          </motion.div>
        </div>

        {/* 3 Streamlined Value Cards */}
        <div className="value__grid" role="region" aria-label="Core Operational Benefits">
          {values.map((v, i) => (
            <motion.div
              key={v.num}
              className="value-card"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
            >
              <div className="value-card__top">
                <span className="value-card__badge">{v.tag}</span>
                <span className="value-card__num">{v.num}</span>
              </div>

              <div className="value-card__body">
                <div className="value-card__title-row">
                  <div className="value-card__icon" aria-hidden="true">
                    {v.icon}
                  </div>
                  <h3 className="value-card__title">{v.title}</h3>
                </div>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Value;
