'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Bookmark, TrendingUp, Star } from 'lucide-react';
import { AITool } from '@/types';
import { useStore } from '@/lib/store';

interface ToolCardProps {
  tool: AITool;
  index: number;
}

function ToolCardComponent({ tool, index }: ToolCardProps) {
  const { toggleBookmark, isBookmarked } = useStore();
  const bookmarked = isBookmarked(tool.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      whileHover={{ y: -4 }}
      className="card p-5 hover:border-border-hover group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-1.5">
          {tool.trending && (
            <span className="badge badge-primary flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              Hot
            </span>
          )}
          {tool.featured && !tool.trending && (
            <span className="badge badge-secondary flex items-center gap-1">
              <Star className="w-3 h-3" />
              New
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleBookmark(tool.id);
          }}
          className={`p-1.5 rounded-lg transition-all ${
            bookmarked
              ? 'text-primary bg-primary/10'
              : 'text-text-muted hover:text-primary hover:bg-primary/10'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="w-12 h-12 rounded-xl bg-surface-elevated flex items-center justify-center mb-4 overflow-hidden">
        <img
          src={tool.image}
          alt={tool.name}
          className="w-8 h-8 object-contain"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(tool.name)}&background=18181b&color=06b6d4&size=64`;
          }}
        />
      </div>

      <h3 className="text-base font-semibold mb-1.5 group-hover:text-primary transition-colors truncate">
        {tool.name}
      </h3>

      <p className="text-sm text-text-secondary mb-4 line-clamp-2 leading-relaxed">
        {tool.shortDescription}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {tool.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <a
          href={tool.link}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex items-center gap-1.5 text-sm font-medium"
        >
          Visit
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.div>
  );
}

export const ToolCard = memo(ToolCardComponent);