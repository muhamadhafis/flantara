import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'About Flantara',
  description:
    'Flantara is a boutique B2B sourcing platform connecting premium Indonesian farmers with global culinary professionals through AI-powered ingredient matching.',
};

export default function AboutLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
