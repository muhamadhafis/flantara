import Link from 'next/link';
import { Shield, ShieldCheck, Award, Sparkles, Globe, Leaf, ArrowRight } from 'lucide-react';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';

export const metadata = {
  title: 'About Flantara',
  description: 'Flantara is a boutique B2B sourcing platform connecting premium Indonesian farmers with global culinary professionals through AI-powered ingredient matching.',
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="editorial-container py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-4">
            About Flantara
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-coffee-dark leading-tight mb-6 text-balance">
            A digital bridge between Nusantara&apos;s farms and the world&apos;s best kitchens.
          </h1>
          <p className="text-lg text-coffee-text/70 leading-relaxed">
            Flantara is a boutique B2B sourcing platform that connects premium Indonesian
            ingredient growers with global culinary professionals — fine-dining chefs,
            boutique hotels, premium bars, and specialty food buyers. We combine
            AI-powered flavor matching with verified provenance to bring the soul of
            Indonesian terroir to the world.
          </p>
        </div>
      </section>

      <BotanicalDivider />

      {/* Mission */}
      <section className="editorial-container py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10">
          {[
            {
              icon: Leaf,
              title: 'Provenance First',
              desc: 'Every ingredient traces back to a verified farmer and a specific origin. We never compromise on authenticity.',
            },
            {
              icon: Sparkles,
              title: 'AI-Powered Matching',
              desc: 'Describe a dish or flavor profile, and our AI matches it with the perfect single-origin ingredient from Indonesia.',
            },
            {
              icon: Globe,
              title: 'Global B2B Commerce',
              desc: 'Export-ready ingredients with verified documentation, quality testing, and compliance for international markets.',
            },
          ].map((item) => (
            <div key={item.title} className="text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-terracotta/10 flex items-center justify-center mx-auto sm:mx-0 mb-4">
                <item.icon size={22} className="text-terracotta" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-coffee-dark mb-2">{item.title}</h3>
              <p className="text-sm text-coffee-text/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Framework */}
      <section id="trust" className="bg-cream-surface py-16 md:py-24">
        <div className="editorial-container">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">
              Trust Framework
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-4">
              Transparent verification. Trusted sourcing.
            </h2>
            <p className="text-base text-coffee-text/60 max-w-2xl mx-auto">
              Our multi-tier trust system ensures every transaction is backed by
              verified farmer identities, quality documentation, and official certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'In Progress',
                desc: 'Basic identity validation. The farmer has started their verification journey on the platform.',
                color: 'text-coffee-text/40',
                bg: 'bg-coffee-text/5',
              },
              {
                icon: ShieldCheck,
                title: 'Verified by Platform',
                desc: 'Identity, transaction record, and basic documentation have been reviewed and verified by the Flantara team.',
                color: 'text-gold',
                bg: 'bg-gold/10',
              },
              {
                icon: Award,
                title: 'Certified',
                desc: 'Official third-party certifications such as Organic, Fair Trade, or Geographical Indication verified.',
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

      {/* CTA */}
      <section className="editorial-container py-16 md:py-24 text-center">
        <h2 className="font-serif text-3xl font-bold text-coffee-dark mb-4">
          Ready to source premium Indonesian ingredients?
        </h2>
        <p className="text-base text-coffee-text/60 mb-8 max-w-xl mx-auto">
          Whether you&apos;re a chef seeking rare flavors or a farmer ready to
          share your harvest with the world — start your journey with Flantara.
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
