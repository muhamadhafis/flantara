'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ShieldCheck, Sparkles, CreditCard, Ship, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    category: 'Quality & Curation',
    icon: ShieldCheck,
    question: 'How does Flantara ensure product quality from farmers?',
    answer: 'Flantara utilizes an Interactive Trust Framework with 3 tiers (In Progress, Verified, Certified). We verify identity, farm GPS locations, transaction history, quality lab testing, and organic/Fair Trade certifications to ensure every commodity is export-ready.',
  },
  {
    category: 'AI Technology',
    icon: Sparkles,
    question: 'What is the AI Matcher feature?',
    answer: 'The AI Matcher is an intelligent feature that allows buyers (such as chefs or business owners) to find ingredients based on dish descriptions, recipes, or flavor profiles. Our AI analyzes your input and matches it with the finest single-origin commodities across the Indonesian archipelago.',
  },
  {
    category: 'Payment System',
    icon: CreditCard,
    question: 'How does the payment system work on Flantara?',
    answer: 'We use a secure Escrow payment system. Funds from the buyer are safely held by the platform and only released to the farmer after the goods are delivered and verified according to the order details.',
  },
  {
    category: 'Export & Logistics',
    icon: Ship,
    question: 'Are farmers supported during the export process?',
    answer: 'Yes! Flantara features an Export Readiness tracker in the Farmer Dashboard, providing step-by-step guidance, document checklists, and assistance in obtaining phytosanitary certifications for global export preparation.',
  },
  {
    category: 'B2B & Partnerships',
    icon: Building2,
    question: 'Who can join as a buyer on Flantara?',
    answer: 'Our platform is specifically designed for B2B (Business-to-Business) buyers, such as global restaurant chefs, boutique hotels, artisanal food manufacturers, and importers seeking premium ingredients with 100% traceable origin.',
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-b from-white to-amber-50/20 py-20 md:py-28 overflow-hidden border-t border-border-subtle/50">
      <div className="editorial-container relative z-10">
        
        {/* Glow Effects */}
        <div className="absolute top-1/4 -left-64 w-[30rem] h-[30rem] bg-gold/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-1/4 -right-64 w-[25rem] h-[25rem] bg-terracotta/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

        {/* Centered Headings */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta/10 border border-terracotta/20">
              <HelpCircle size={14} className="text-terracotta" />
              <span className="text-xs font-bold text-terracotta tracking-wider uppercase">
                FAQ / Support Center
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-dark leading-tight">
              Frequently Asked <span className="italic font-normal text-terracotta">Questions</span>
            </h2>
            <p className="text-sm md:text-base text-coffee-text/80 leading-relaxed">
              Need more information? We have compiled the most common questions to help you understand our premium commodity sourcing platform.
            </p>
          </motion.div>
        </div>

        {/* FAQ List Centered Below */}
        <div className="w-full space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const IconComponent = faq.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={cn(
                  'group border rounded-2xl overflow-hidden transition-all duration-300 bg-white relative',
                  isOpen 
                    ? 'border-terracotta shadow-xl shadow-terracotta/5' 
                    : 'border-border-subtle hover:border-coffee-dark/20 hover:shadow-lg hover:shadow-coffee-dark/5'
                )}
              >
                {/* Subtle Active Left Accent Bar */}
                <div 
                  className={cn(
                    'absolute left-0 top-0 bottom-0 w-1 transition-all duration-300',
                    isOpen ? 'bg-terracotta' : 'bg-transparent group-hover:bg-coffee-dark/25'
                  )} 
                />

                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-start gap-4 p-5 md:p-6 text-left focus:outline-none relative z-10"
                >
                  {/* Index & Icon Wrapper */}
                  <div className="flex flex-col items-center flex-shrink-0 mt-0.5">
                    <span className={cn(
                      'text-[10px] font-mono font-bold tracking-wider mb-1 transition-colors duration-300',
                      isOpen ? 'text-terracotta' : 'text-coffee-text/40 group-hover:text-coffee-dark'
                    )}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-300',
                      isOpen ? 'bg-terracotta/10 text-terracotta' : 'bg-coffee-dark/5 text-coffee-text/50 group-hover:bg-coffee-dark/10 group-hover:text-coffee-dark'
                    )}>
                      <IconComponent size={14} />
                    </div>
                  </div>

                  {/* Question & Answer Wrapper */}
                  <div className="flex-1 min-w-0">
                    {/* Category Badge */}
                    <span className={cn(
                      'text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md border transition-all duration-300 inline-block mb-1.5',
                      isOpen 
                        ? 'bg-terracotta/5 border-terracotta/20 text-terracotta' 
                        : 'bg-coffee-dark/5 border-transparent text-coffee-text/60 group-hover:bg-coffee-dark/10'
                    )}>
                      {faq.category}
                    </span>
                    
                    {/* Smaller Question Text */}
                    <h3 className={cn(
                      'font-serif text-sm md:text-base font-bold leading-snug transition-colors duration-300',
                      isOpen ? 'text-coffee-dark' : 'text-coffee-dark/95 group-hover:text-terracotta'
                    )}>
                      {faq.question}
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                          className="overflow-hidden"
                        >
                          <p className="text-xs md:text-sm text-coffee-text/75 leading-relaxed font-normal">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Smaller Chevron Indicator */}
                  <div className={cn(
                    'w-7 h-7 rounded-full border border-border-subtle flex items-center justify-center flex-shrink-0 transition-all duration-300 mt-1',
                    isOpen 
                      ? 'bg-terracotta border-terracotta text-white rotate-180' 
                      : 'bg-transparent text-coffee-text/40 group-hover:border-coffee-dark/30 group-hover:text-coffee-dark'
                  )}>
                    <ChevronDown size={14} />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Small Bottom Help Prompt */}
        <div className="text-center mt-12">
          <p className="text-xs text-coffee-text/60">
            Still have other questions?{' '}
            <a href="/about#contact" className="font-bold text-terracotta hover:underline">
              Contact Our Support Team
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
