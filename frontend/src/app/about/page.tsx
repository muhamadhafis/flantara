'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, ShieldCheck, Award, Sparkles, Globe, Leaf,
  ArrowRight, Users, Package, MapPin, TrendingUp, Heart, Zap,
  Mail, Phone, MessageSquare, Send, CheckCircle
} from 'lucide-react';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { useLocale } from '@/components/LocaleProvider';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: 'easeOut' as const },
};

const staggerContainer = {
  whileInView: 'visible',
  initial: 'hidden',
  viewport: { once: true },
  variants: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  },
};

const staggerItem = {
  variants: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  },
};

export default function AboutPage() {
  const { strings } = useLocale();
  const s = strings.about;

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="overflow-hidden">

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-amber-50/50 via-white to-white pt-12 pb-16 md:pt-20 md:pb-24">
        {/* Ambient blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-80 h-80 rounded-full bg-terracotta/6 blur-3xl" />

        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div {...fadeUp} className="max-w-2xl">
              <span className="inline-block text-xs font-bold text-terracotta tracking-widest uppercase mb-4 px-3 py-1 rounded-full bg-terracotta/10 border border-terracotta/20">
                {s.sectionLabel}
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-coffee-dark leading-[1.1] mb-6 text-balance">
                {s.heroTitle}
              </h1>
              <p className="text-lg md:text-xl text-coffee-text/75 leading-relaxed mb-4 max-w-2xl">
                {s.heroLead}
              </p>
              <p className="text-base text-coffee-text/55 leading-relaxed max-w-xl">
                {s.heroDesc}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <Image 
                src="/about-hero-illustration.svg" 
                alt="Flantara About Illustration" 
                width={500} 
                height={500} 
                className="w-full max-w-[400px] lg:max-w-[500px] h-auto object-contain" 
                priority
              />
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            {...staggerContainer}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { icon: Users, value: '40+', label: 'Verified Farmers' },
              { icon: Package, value: '120+', label: 'Premium Ingredients' },
              { icon: MapPin, value: '12', label: 'Origins Across Indonesia' },
              { icon: TrendingUp, value: '94%', label: 'Avg. Match Score' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                {...staggerItem}
                className="bg-white rounded-2xl border border-border-subtle p-5 shadow-subtle hover:shadow-card transition-shadow"
              >
                <div className="w-9 h-9 rounded-xl bg-terracotta/10 flex items-center justify-center mb-3">
                  <stat.icon size={18} className="text-terracotta" />
                </div>
                <p className="font-serif text-2xl font-bold text-coffee-dark">{stat.value}</p>
                <p className="text-xs text-coffee-text/55 mt-0.5 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <BotanicalDivider />

      {/* ── MISSION CARDS ───────────────────────────────────── */}
      <section className="editorial-container py-16 md:py-20">
        <motion.div {...fadeUp} className="text-center mb-12">
          <p className="text-xs font-bold text-terracotta tracking-widest uppercase mb-3">{s.whatWeDoLabel}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-4 text-balance">
            {s.whatWeDoTitle}
          </h2>
          <p className="text-base text-coffee-text/60 max-w-xl mx-auto leading-relaxed">
            {s.whatWeDoText}
          </p>
        </motion.div>

        <motion.div
          {...staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: Leaf,
              label: s.featureOne,
              desc: 'Every ingredient traces directly to a named farmer, GPS-verified plot, and documented harvest date.',
              color: 'bg-green-50 text-green-700',
            },
            {
              icon: Sparkles,
              label: s.featureTwo,
              desc: 'Our AI analyzes eight sensory dimensions to match your recipe with the perfect single-origin ingredient.',
              color: 'bg-gold/15 text-gold',
            },
            {
              icon: Globe,
              label: s.featureThree,
              desc: 'Export-ready documentation, phytosanitary compliance, and quality testing aligned with EU & US markets.',
              color: 'bg-terracotta/10 text-terracotta',
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              {...staggerItem}
              className="group bg-white rounded-2xl border border-border-subtle p-7 hover:shadow-card transition-all hover:-translate-y-1 duration-200"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${item.color}`}>
                <item.icon size={22} />
              </div>
              <h3 className="font-serif text-lg font-bold text-coffee-dark mb-2">{item.label}</h3>
              <p className="text-sm text-coffee-text/60 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <BotanicalDivider variant="short" />

      {/* ── OUR STORY ───────────────────────────────────────── */}
      <section className="editorial-container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left: text */}
          <motion.div {...fadeUp}>
            <p className="text-xs font-bold text-terracotta tracking-widest uppercase mb-4">{s.storyLabel}</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-5 text-balance">
              {s.storyTitle}
            </h2>
            <p className="text-base text-coffee-text/70 leading-relaxed mb-8">
              {s.storyText}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {s.bullets.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 bg-cream-surface rounded-xl border border-border-subtle p-4"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-terracotta mt-1.5 flex-shrink-0" />
                  <p className="text-sm text-coffee-text/80 leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: visual card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="bg-coffee-dark rounded-3xl p-8 text-cream-base relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

              <Heart size={28} className="text-gold mb-5 relative z-10" />
              <h3 className="font-serif text-2xl font-bold text-white mb-4 relative z-10">
                Built for the hands that feed the world.
              </h3>
              <p className="text-sm text-cream-base/70 leading-relaxed mb-6 relative z-10">
                Flantara was created with one belief — the best ingredients start with the best farmers.
                We exist to make their stories heard and their harvests valued globally.
              </p>

              <div className="grid grid-cols-2 gap-3 relative z-10">
                {[
                  { icon: Zap, text: 'AI-powered matching' },
                  { icon: ShieldCheck, text: 'Verified provenance' },
                  { icon: Globe, text: 'Global B2B ready' },
                  { icon: Heart, text: 'Farmer-first mission' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 bg-white/8 rounded-xl px-3 py-2.5">
                    <item.icon size={14} className="text-gold flex-shrink-0" />
                    <span className="text-xs text-cream-base/80 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <BotanicalDivider />

      {/* ── TRUST FRAMEWORK ─────────────────────────────────── */}
      <section id="trust" className="bg-cream-surface py-16 md:py-24 border-y border-border-subtle">
        <div className="editorial-container">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-xs font-bold text-terracotta tracking-widest uppercase mb-3">
              {s.trustLabel}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-4 text-balance">
              {s.trustTitle}
            </h2>
            <p className="text-base text-coffee-text/60 max-w-2xl mx-auto leading-relaxed">
              {s.trustText}
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              {
                icon: Shield,
                step: '01',
                title: s.trustCardOneTitle,
                desc: s.trustCardOneDesc,
                iconColor: 'text-coffee-text/50',
                iconBg: 'bg-coffee-text/8',
                border: 'border-border-subtle',
              },
              {
                icon: ShieldCheck,
                step: '02',
                title: s.trustCardTwoTitle,
                desc: s.trustCardTwoDesc,
                iconColor: 'text-gold',
                iconBg: 'bg-gold/15',
                border: 'border-gold/30',
              },
              {
                icon: Award,
                step: '03',
                title: s.trustCardThreeTitle,
                desc: s.trustCardThreeDesc,
                iconColor: 'text-terracotta',
                iconBg: 'bg-terracotta/10',
                border: 'border-terracotta/30',
              },
            ].map((tier) => (
              <motion.div
                key={tier.title}
                {...staggerItem}
                className={`bg-white rounded-2xl border ${tier.border} p-7 relative overflow-hidden hover:shadow-card transition-shadow`}
              >
                {/* Step number bg */}
                <span className="absolute top-4 right-5 font-serif text-5xl font-bold text-coffee-dark/5 select-none">
                  {tier.step}
                </span>
                <div className={`w-14 h-14 rounded-2xl ${tier.iconBg} flex items-center justify-center mb-5`}>
                  <tier.icon size={24} className={tier.iconColor} />
                </div>
                <h3 className="font-serif text-lg font-bold text-coffee-dark mb-2">{tier.title}</h3>
                <p className="text-sm text-coffee-text/60 leading-relaxed">{tier.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT SECTION ───────────────────────────────────── */}
      <section id="contact" className="bg-cream-surface py-16 md:py-24 border-t border-border-subtle">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            
            {/* Left side: Contact info */}
            <motion.div {...fadeUp} className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta/10 border border-terracotta/20">
                  <MessageSquare size={14} className="text-terracotta" />
                  <span className="text-xs font-bold text-terracotta tracking-wider uppercase">
                    Get in Touch
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark">
                  Contact Us
                </h2>
                <p className="text-sm md:text-base text-coffee-text/70 leading-relaxed">
                  Have questions about our sourcing process, AI matching, or ready to establish a partnership? Drop us a message, and our team will get back to you shortly.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-border-subtle hover:border-terracotta/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center text-terracotta flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-coffee-text/50 font-bold uppercase tracking-wider">Email Us</p>
                    <a href="mailto:support@flantara.com" className="text-sm font-semibold text-coffee-dark hover:text-terracotta transition-colors">support@flantara.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-border-subtle hover:border-terracotta/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center text-terracotta flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-coffee-text/50 font-bold uppercase tracking-wider">Call or WhatsApp</p>
                    <a href="tel:+6281234567890" className="text-sm font-semibold text-coffee-dark hover:text-terracotta transition-colors">+62 812-3456-7890</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-border-subtle hover:border-terracotta/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center text-terracotta flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-coffee-text/50 font-bold uppercase tracking-wider">Headquarters</p>
                    <p className="text-sm font-semibold text-coffee-dark">{s.officeAddressLine1}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side: Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 bg-white rounded-3xl border border-border-subtle p-6 md:p-8 shadow-card relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 rounded-full blur-2xl pointer-events-none" />
              
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-6">
                      <CheckCircle size={36} />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-coffee-dark mb-2">Message Sent!</h3>
                    <p className="text-sm text-coffee-text/70 max-w-sm">
                      Thank you for contacting us. Our team has received your message and will respond within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-coffee-dark/80 uppercase tracking-wider">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-border-subtle bg-cream-surface/50 text-sm text-coffee-dark placeholder:text-coffee-text/30 focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-coffee-dark/80 uppercase tracking-wider">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-border-subtle bg-cream-surface/50 text-sm text-coffee-dark placeholder:text-coffee-text/30 focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-coffee-dark/80 uppercase tracking-wider">Subject</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-border-subtle bg-cream-surface/50 text-sm text-coffee-dark placeholder:text-coffee-text/30 focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all"
                        placeholder="Inquiry about sourcing cacao"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-coffee-dark/80 uppercase tracking-wider">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-border-subtle bg-cream-surface/50 text-sm text-coffee-dark placeholder:text-coffee-text/30 focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all resize-none"
                        placeholder="Type your message here..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-terracotta hover:bg-cta-primary-hover text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={14} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── OFFICE MAP ──────────────────────────────────────── */}
      <section className="editorial-container py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-center">
          <motion.div {...fadeUp}>
            <p className="text-xs font-bold text-terracotta tracking-widest uppercase mb-4">
              {s.officeLabel}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-5 text-balance">
              {s.officeTitle}
            </h2>
            <p className="text-base text-coffee-text/70 leading-relaxed mb-6">
              {s.officeText}
            </p>
            <div className="rounded-2xl border border-border-subtle bg-cream-surface p-6">
              <p className="text-xs text-coffee-text/50 uppercase tracking-wider font-semibold mb-2">
                {s.officeAddressLabel}
              </p>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-terracotta mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-coffee-dark">{s.officeAddressLine1}</p>
                  <p className="text-sm text-coffee-text/60 mt-0.5">{s.officeAddressLine2}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-3xl border border-border-subtle shadow-card"
          >
            <div className="aspect-video w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3965.546937623039!2d107.3038778!3d-6.3230809!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6977ccb34822e1%3A0x6c4c7c12678610e0!2sUniversitas%20Singaperbangsa%20Karawang%20(UNSIKA)!5e0!3m2!1sid!2sid!4v1785657732418!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
                title="Flantara Office Location"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="bg-coffee-dark py-16 md:py-24">
        <div className="editorial-container text-center">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/30 bg-gold/10 mb-6">
              <Sparkles size={14} className="text-gold" />
              <span className="text-xs font-bold text-gold tracking-wider uppercase">Start Today</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
              {s.ctaTitle}
            </h2>
            <p className="text-base text-cream-base/65 mb-8 leading-relaxed">
              {s.ctaText}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold text-coffee-dark font-bold text-sm hover:bg-gold/90 transition-colors shadow-lg"
              >
                {s.ctaPrimary}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-cream-base/20 text-cream-base font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                {s.ctaSecondary}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
