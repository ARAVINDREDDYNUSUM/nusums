import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../components/useInView';
import { Plus, Minus, ArrowRight, HelpCircle } from 'lucide-react';
import './FAQ.css';

interface FAQItem {
  q: string;
  a: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    category: 'Capabilities',
    q: 'What telecalling workflows does Nusums software automate?',
    a: 'Our software focuses on high-volume, structured business phone calls. Common workflows include sub-60-second speed-to-lead follow-ups, appointment confirmation and verbal rescheduling reminders, inbound customer enquiry qualification, and routine service or delivery notifications. If a call has a defined business goal and structured qualification questions, it can be automated.',
  },
  {
    category: 'Voice Quality',
    q: 'How natural do the voice conversations sound to prospects?',
    a: 'Our voice agents are engineered with sub-500ms conversational turn-taking latency, natural breathing pauses, and real-time interruption handling (barge-in). The agent pauses if the prospect interrupts, answers with conversational rhythm, and avoids the rigid, robotic phone tree experience associated with legacy IVRs.',
  },
  {
    category: 'Human Transfer',
    q: 'What happens when a prospect asks an unexpected or complex question?',
    a: 'Every campaign has strict boundary parameters. If a prospect asks an off-script question (e.g. custom pricing negotiation), expresses distress, or asks to speak with a human manager, the voice agent politely explains its boundaries and initiates a live telephony warm transfer to an available representative or schedules a priority callback with complete context.',
  },
  {
    category: 'Telephony & Caller ID',
    q: 'Can calls be made using our existing business phone number or caller ID?',
    a: 'Yes. The software connects through enterprise SIP telephony and can be configured to display your verified business caller ID (CLI). When your prospects receive a call, they see your familiar corporate telephone number on their caller ID.',
  },
  {
    category: 'CRM Integrations',
    q: 'How does the software integrate with our existing CRM and tools?',
    a: 'We connect directly into major CRMs including HubSpot, Salesforce, Zoho, and custom webhooks. Immediately upon call completion, full verbatim transcripts, audio playback links, and structured disposition fields (e.g. Qualified, Meeting Booked, Rescheduled) are pushed into the customer’s contact timeline.',
  },
  {
    category: 'Team & Skills',
    q: 'Do we need in-house developers or voice AI experts to run this?',
    a: 'No. Our engineering team handles the conversational script design, telephony trunk configuration, and CRM synchronization. Your team simply provides the campaign goals, qualification guidelines, and target lead lists or webhook triggers.',
  },
  {
    category: 'Privacy & Security',
    q: 'How is customer speech data and compliance handled?',
    a: 'Your audio recordings and transcripts remain under your organization’s control and are encrypted over TLS/SRTP telephony protocols. Customer speech is never used to train public foundation models. We evaluate regulatory compliance requirements (such as calling window hours and consent) upfront during campaign design.',
  },
  {
    category: 'Pilots & Pricing',
    q: 'How is an AI telecalling pilot structured and priced?',
    a: 'We structure transparent, milestone-based pilots tailored to your campaign type, estimated monthly call volume, and integration complexity. Following an initial discovery consultation, you receive a clear proposal outlining call volume allowances, telephony costs, and deliverable timelines before any dialing begins.',
  },
];

const FAQ: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.06 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="faq section" id="faq" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="faq__layout">
          {/* Left Column: Editorial Summary & Quick Inquiries */}
          <div className="faq__sidebar">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Frequently Asked
            </motion.span>
            <motion.h2
              className="section-heading faq__heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Questions on Voice AI<br />&amp; Telecalling.
            </motion.h2>
            <motion.p
              className="section-subtext faq__subtext"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Clear answers regarding voice naturalness, telephony caller ID, human escalation, CRM logging, and pilot onboarding.
            </motion.p>

            <div className="faq__contact-card">
              <div className="faq__contact-icon" aria-hidden="true">
                <HelpCircle size={20} />
              </div>
              <div>
                <h4 className="faq__contact-title">Have a specific campaign question?</h4>
                <p className="faq__contact-desc">
                  We are glad to discuss your calling volume and evaluate feasibility.
                </p>
                <a
                  href="#contact"
                  className="faq__contact-link"
                  onClick={(e) => { e.preventDefault(); handleNav('#contact'); }}
                >
                  Ask our team directly <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Streamlined Accessible Accordion */}
          <div className="faq__list" role="list">
            {faqs.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <motion.div
                  key={item.q}
                  className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.1 + i * 0.05 }}
                  role="listitem"
                >
                  <button
                    className="faq-item__btn"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-ans-${i}`}
                    id={`faq-btn-${i}`}
                  >
                    <div className="faq-item__q-wrap">
                      <span className="faq-item__category">{item.category}</span>
                      <span className="faq-item__q">{item.q}</span>
                    </div>
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-ans-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="faq-item__answer">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
