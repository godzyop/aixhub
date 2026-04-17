'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Categories } from '@/components/sections/Categories';
import { ToolsGrid } from '@/components/sections/ToolsGrid';
import { Trending } from '@/components/sections/Trending';
import { NewsFeed } from '@/components/sections/NewsFeed';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <ToolsGrid />
      <Trending />
      <NewsFeed />
      <Footer />
    </main>
  );
}