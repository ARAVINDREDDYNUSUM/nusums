import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import './HowItWorks.css';

interface Step {
  num: string;
  title: string;
  desc: string;
}

const steps: Step[] = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We take time to understand your current process — the tools you use, the challenges you face, and the outcomes you want to achieve.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'We map the workflow, define automation logic, identify the integrations required, and establish where human review makes sense.',
  },
  {
    num: '03',
    title: 'Build & Integrate',
    desc: 'We develop the automation solution and connect it to the relevant systems — CRMs, databases, communication tools, or custom APIs.',
  },
  {
    num: '04',
    title: 'Test & Deploy',
    desc: 'We validate expected behaviour, test edge cases, and prepare the workflow for use — making sure it handles real-world variation gracefully.',
  },
  {
    num: '05',
    title: 'Monitor & Improve',
    desc: 'After launch, we review performance and work with you to refine the solution as your business needs evolve over time.',
  },
];

const HowItWorks: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  // Default to Step 03 ("Build & Integrate") as the featured active core phase
  const [activeStep, setActiveStep] = useState<number>(2);

  return (
    <section
      className="how-it-works section"
      id="how-it-works"
      ref={ref as React.RefObject<HTMLElement>}
      aria-label="Our Approach"
    >
      <div className="container">
        {/* Left-aligned editorial header */}
        <div className="how-it-works__header">
          <div className="how-it-works__header-title-block">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Our Approach
            </motion.span>
            <motion.h2
              className="section-heading how-it-works__heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              From Your First Idea to<br />a Working Automation.
            </motion.h2>
          </div>
          <motion.p
            className="section-subtext how-it-works__subtext"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            A structured, collaborative process that keeps you informed and in control at every stage.
          </motion.p>
        </div>

        {/* 5-step horizontal progression row */}
        <div
          className="how-it-works__grid"
          role="region"
          aria-label="Approach stages"
        >
          {steps.map((step, i) => {
            const isActive = activeStep === i;
            return (
              <motion.div
                key={step.num}
                className={`hiw-col ${isActive ? 'hiw-col--active' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActiveStep(i)}
                onMouseEnter={() => setActiveStep(i)}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                aria-label={`Step ${step.num}: ${step.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStep(i);
                  }
                }}
              >
                {/* Hairline progress indicator */}
                <div className="hiw-col__bar-wrap" aria-hidden="true">
                  <div className={`hiw-col__bar ${isActive ? 'hiw-col__bar--active' : ''}`} />
                </div>

                {/* Very large prominent number */}
                <div className="hiw-col__num-row">
                  <span className={`hiw-col__num ${isActive ? 'hiw-col__num--active' : ''}`}>
                    {step.num}
                  </span>
                  {isActive && (
                    <motion.span
                      className="hiw-col__pulse-dot"
                      layoutId="hiw-pulse-dot"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Title and description */}
                <h3 className="hiw-col__title">{step.title}</h3>
                <p className="hiw-col__desc">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
