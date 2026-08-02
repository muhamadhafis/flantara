import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { TopNavbar } from '@/components/layout/TopNavbar';
import { MobileHeader } from '@/components/layout/MobileHeader';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import { Footer } from '@/components/layout/Footer';
import { ChatbotPopup } from '@/components/ai/ChatbotPopup';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'Flantara — AI Export Copilot for Indonesia\'s Spice Economy',
    template: '%s | Flantara',
  },
  description:
    'Premium single-origin Indonesian ingredients sourced directly from verified farmers. AI-powered menu-to-ingredient matching for global culinary professionals.',
  keywords: [
    'Indonesian spices',
    'cacao',
    'vanilla',
    'single-origin',
    'premium ingredients',
    'farm-to-table',
    'AI matching',
    'export',
    'B2B sourcing',
  ],
  openGraph: {
    title: 'Flantara — Bring the Soul of Nusantara to Your Table',
    description:
      'Connect with premium single-origin Indonesian ingredients and the farmers who grow them.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Flantara',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flantara — AI Export Copilot',
    description:
      'Premium Indonesian ingredients, AI-matched to your recipe.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FFFFFF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        {/* Desktop Navigation */}
        <TopNavbar />
        {/* Mobile Header */}
        <MobileHeader />

        {/* Main Content */}
        <main className="flex-1 pb-20 md:pb-0">
          {children}
        </main>

        {/* Footer (hidden on mobile to avoid bottom tab overlap) */}
        <div className="hidden md:block">
          <Footer />
        </div>

        {/* Mobile Bottom Tab Bar */}
        <BottomTabBar />

        {/* AI Chatbot Popup — visible on all pages */}
        <ChatbotPopup />
      </body>
    </html>
  );
}
