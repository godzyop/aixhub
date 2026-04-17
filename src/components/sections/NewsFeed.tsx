'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Calendar, Newspaper } from 'lucide-react';
import { news } from '@/data/news';

export function NewsFeed() {
  return (
    <section id="news" className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="section-title">Latest News</h2>
          <p className="section-subtitle">Stay updated with AI innovations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {news.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -2 }}
              className="group card p-5 hover:border-border-hover"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-1.5 text-xs text-text-muted">
                  <Newspaper className="w-3 h-3" />
                  {item.source}
                </span>
                <span className="flex items-center gap-1 text-xs text-text-muted">
                  <Calendar className="w-3 h-3" />
                  {new Date(item.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-text-secondary line-clamp-2 mb-3">
                {item.summary}
              </p>

              <span className="link inline-flex items-center gap-1.5 text-sm font-medium">
                Read more
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}