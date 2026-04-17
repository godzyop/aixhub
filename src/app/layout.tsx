import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Information Hub - Discover the Best AI Tools',
  description: 'A curated directory of the best AI tools, chatbots, image generators, and more.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}