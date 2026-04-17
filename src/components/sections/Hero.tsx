'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap, FolderOpen } from 'lucide-react';
import { tools } from '@/data/tools';
import { categories } from '@/data/categories';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.08)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(6,182,212,0.06)_0%,_transparent_50%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-sm text-text-secondary font-medium">
            {tools.length} tools &middot; {categories.length} categories
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight"
        >
          <span className="text-text-primary">Discover the Best </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            AI Tools
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-text-secondary max-w-xl mx-auto mb-10 leading-relaxed"
        >
          A curated collection of powerful AI tools for productivity, creativity, and development.
          Updated daily with the latest innovations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16"
        >
          <a href="#tools" className="btn-primary inline-flex items-center gap-2">
            Explore Tools
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#news" className="btn-secondary inline-flex items-center gap-2">
            Latest News
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-3 gap-4 max-w-md mx-auto"
        >
          <div className="card p-4 text-center">
            <Sparkles className="w-5 h-5 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold">{tools.length}</p>
            <p className="text-xs text-text-secondary">Tools</p>
          </div>
          <div className="card p-4 text-center">
            <FolderOpen className="w-5 h-5 text-secondary mx-auto mb-2" />
            <p className="text-2xl font-bold">{categories.length}</p>
            <p className="text-xs text-text-secondary">Categories</p>
          </div>
          <div className="card p-4 text-center">
            <Zap className="w-5 h-5 text-accent mx-auto mb-2" />
            <p className="text-2xl font-bold">Daily</p>
            <p className="text-xs text-text-secondary">Updates</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-text-muted">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}