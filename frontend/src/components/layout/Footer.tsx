import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';

const footerLinks = {
  platform: [
    { label: 'Explore Ingredients', href: '/explore' },
    { label: 'AI Matcher', href: '/matcher' },
    { label: 'Spotlights', href: '/spotlights' },
    { label: 'Meet Farmers', href: '/farmers' },
  ],
  company: [
    { label: 'About Flantara', href: '/about' },
    { label: 'Trust & Verification', href: '/about#trust' },
    { label: 'For Farmers', href: '/auth/register' },
    { label: 'For Buyers', href: '/auth/register' },
  ],
  resources: [
    { label: 'Export Guide', href: '/about#export' },
    { label: 'Sensory Profiles', href: '/about#sensory' },
    { label: 'API Documentation', href: '#' },
    { label: 'Contact Us', href: '/about#contact' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-coffee-dark text-cream-base/80 mt-auto">
      <BotanicalDivider className="bg-cream-base py-4" />

      <div className="editorial-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="font-serif text-2xl font-bold text-cream-base tracking-wide">
                FLANTARA
              </span>
            </div>
            <p className="text-sm text-cream-base/60 leading-relaxed mb-6">
              Bringing the soul of Nusantara to the world&apos;s finest kitchens.
              Premium single-origin Indonesian ingredients, sourced directly from
              verified farmers.
            </p>
            <p className="text-xs text-cream-base/40">
              AI-powered sourcing for the global culinary industry.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-cream-base mb-4 tracking-wider uppercase">
              Platform
            </h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-base/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-cream-base mb-4 tracking-wider uppercase">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-base/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-cream-base mb-4 tracking-wider uppercase">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-base/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-cream-base/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream-base/40">
            © {new Date().getFullYear()} Flantara. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-cream-base/40 hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-cream-base/40 hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
