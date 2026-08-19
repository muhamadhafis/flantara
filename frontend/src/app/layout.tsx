import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { TopNavbar } from '@/components/layout/TopNavbar';
import { MobileHeader } from '@/components/layout/MobileHeader';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import { Footer } from '@/components/layout/Footer';
import { GlobalChatbotWrapper } from '@/components/ai/GlobalChatbotWrapper';
import { LocaleProvider } from '@/components/LocaleProvider';
import { Toaster } from 'react-hot-toast';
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
    default: 'Flantara',
    template: '%s | Flantara',
  },
  description:
    'Premium single-origin Indonesian ingredients sourced directly from verified farmers.',
  keywords: [
    'Indonesian spices',
    'cacao',
    'vanilla',
    'single-origin',
    'premium ingredients',
    'farm-to-table',
    'export',
    'B2B sourcing',
  ],
  icons: {
    icon: '/flantara-favicon.svg',
    shortcut: '/flantara-favicon.svg',
  },
  openGraph: {
    title: 'Flantara | Premium Indonesian Ingredients',
    description:
      'Connect with premium single-origin Indonesian ingredients and the farmers who grow them.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Flantara',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flantara | Premium Indonesian Ingredients',
    description:
      'Premium Indonesian ingredients, matched to your recipe.',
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
        <LocaleProvider>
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
          <GlobalChatbotWrapper />

          {/* Toast Notifications */}
          <Toaster 
            position="top-right"
            toastOptions={{
              className: 'font-inter text-sm shadow-card border border-border-subtle rounded-xl',
              duration: 4000,
            }}
          />
        </LocaleProvider>
      </body>
    </html>
  );
}
