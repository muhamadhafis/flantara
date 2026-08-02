'use client';

import Link from 'next/link';
import { Shield, ShieldCheck, Award, Sparkles, Globe, Leaf, ArrowRight } from 'lucide-react';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { useLocale } from '@/components/LocaleProvider';

export default function AboutPage() {
  const { strings } = useLocale();

  return (
    <div>
      {/* Hero */}
      <section className="editorial-container py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-4">
              {strings.about.sectionLabel}
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-coffee-dark leading-tight mb-6 text-balance">
              {strings.about.heroTitle}
            </h1>
            <p className="text-lg text-coffee-text/70 leading-relaxed mb-6">
              {strings.about.heroLead}
            </p>
            <p className="text-base text-coffee-text/60 max-w-2xl leading-relaxed">
              {strings.about.heroDesc}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] border border-border-subtle bg-cream-surface p-6 shadow-subtle">
            <img
              src="/about-hero-illustration.svg"
              alt="Ilustrasi bahan premium Nusantara"
              className="h-full w-full max-h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      <BotanicalDivider />

      {/* Story & Values */}
      <section className="editorial-container py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-2 items-start">
          <div>
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-4">
              {strings.about.storyLabel}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-6 text-balance">
              {strings.about.storyTitle}
            </h2>
            <p className="text-base text-coffee-text/70 leading-relaxed mb-6">
              {strings.about.storyText}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {strings.about.bullets.map((item) => (
                <div key={item} className="rounded-3xl border border-border-subtle bg-cream-base p-5 text-sm text-coffee-text/80">
                  • {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-cream-surface border border-border-subtle p-8 shadow-subtle flex h-full flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-terracotta uppercase tracking-widest mb-3">
                {strings.about.whatWeDoLabel}
              </p>
              <h3 className="font-serif text-2xl font-bold text-coffee-dark mb-4 text-balance">
                {strings.about.whatWeDoTitle}
              </h3>
              <p className="text-sm text-coffee-text/70 leading-relaxed">
                {strings.about.whatWeDoText}
              </p>
            </div>
            <div className="grid gap-4 mt-8">
              {[
                { icon: Leaf, label: strings.about.featureOne },
                { icon: Sparkles, label: strings.about.featureTwo },
                { icon: Globe, label: strings.about.featureThree },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-3xl border border-border-subtle bg-white p-4">
                  <div className="rounded-2xl bg-terracotta/10 p-3 text-terracotta">
                    <item.icon size={18} />
                  </div>
                  <p className="text-sm text-coffee-dark font-medium">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BotanicalDivider />

      {/* Trust Framework */}
      <section id="trust" className="bg-cream-surface py-16 md:py-24">
        <div className="editorial-container">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">
              Trust Framework
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-4">
              Transparansi dan keamanan dalam setiap pasokan.
            </h2>
            <p className="text-base text-coffee-text/60 max-w-2xl mx-auto">
              Sistem kami memastikan setiap transaksi memiliki bukti asal, validasi petani,
              dan jaminan kualitas sebelum bahan dikirim ke pasar internasional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'In Progress',
                desc: 'Identitas petani dicatat dan proses tracking dimulai dari lapangan.',
                color: 'text-coffee-text/40',
                bg: 'bg-coffee-text/5',
              },
              {
                icon: ShieldCheck,
                title: 'Verified by Platform',
                desc: 'Dokumen dan catatan transaksi diverifikasi oleh tim Flantara.',
                color: 'text-gold',
                bg: 'bg-gold/10',
              },
              {
                icon: Award,
                title: 'Certified',
                desc: 'Sertifikasi pihak ketiga seperti organik, fair trade, atau GI terverifikasi.',
                color: 'text-gold',
                bg: 'bg-gold/15',
              },
            ].map((tier) => (
              <div
                key={tier.title}
                className="bg-cream-base rounded-xl border border-border-subtle p-6 text-center"
              >
                <div className={`w-14 h-14 rounded-full ${tier.bg} flex items-center justify-center mx-auto mb-4`}>
                  <tier.icon size={24} className={tier.color} />
                </div>
                <h3 className="font-serif text-lg font-semibold text-coffee-dark mb-2">{tier.title}</h3>
                <p className="text-sm text-coffee-text/60 leading-relaxed">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Map */}
      <section className="editorial-container py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div>
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-4">
              Our Office
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-5">
              Kantor Flantara di jantung Karawang.
            </h2>
            <p className="text-base text-coffee-text/70 leading-relaxed mb-6">
              Kunjungi kantor kami untuk berdiskusi tentang peluang kemitraan, logistik ekspor,
              dan dukungan langsung untuk peladang. Kami hadir di lingkungan pendidikan dan
              inovasi yang terhubung dengan jaringan agribisnis lokal.
            </p>
            <div className="rounded-3xl border border-border-subtle bg-cream-base p-6">
              <p className="text-sm text-coffee-text/70 mb-3">Alamat kantor:</p>
              <p className="font-medium text-coffee-dark">Universitas Singaperbangsa Karawang (UNSIKA)</p>
              <p className="text-sm text-coffee-text/70">Karawang, Jawa Barat, Indonesia</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-border-subtle shadow-sm">
            <div className="aspect-[16/9] w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3965.546937623039!2d107.3038778!3d-6.3230809!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6977ccb34822e1%3A0x6c4c7c12678610e0!2sUniversitas%20Singaperbangsa%20Karawang%20(UNSIKA)!5e0!3m2!1sid!2sid!4v1785657732418!5m2!1sid!2sid"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="editorial-container py-16 md:py-24 text-center">
        <h2 className="font-serif text-3xl font-bold text-coffee-dark mb-4">
          Siap membawa produk Nusantara ke pasar global?
        </h2>
        <p className="text-base text-coffee-text/60 mb-8 max-w-xl mx-auto">
          Hubungi kami, daftar sebagai partner, atau jelajahi bahan eksklusif yang siap
          menambah nilai pada hidangan Anda.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cta-primary text-cream-base font-medium text-sm hover:bg-cta-primary-hover transition-colors"
          >
            Create Account
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border-medium text-coffee-dark font-medium text-sm hover:border-terracotta hover:text-terracotta transition-colors"
          >
            Explore Ingredients
          </Link>
        </div>
      </section>
    </div>
  );
}
