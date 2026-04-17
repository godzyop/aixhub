'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';
import { useRef } from 'react';
import { tools } from '@/data/tools';
import { ToolCard } from '@/components/ui/ToolCard';

export function Trending() {
  const trendingTools = tools.filter((tool) => tool.trending || tool.featured);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="trending" className="py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-primary" />
            <div>
              <h2 className="section-title mb-0">Trending</h2>
              <p className="section-subtitle mb-0">Most popular this month</p>
            </div>
          </div>

          <div className="flex gap-1.5">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-lg bg-surface border border-border hover:border-border-hover transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-lg bg-surface border border-border hover:border-border-hover transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-2 px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {trendingTools.slice(0, 8).map((tool, index) => (
            <div key={tool.id} className="flex-shrink-0 w-[280px]">
              <ToolCard tool={tool} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}