'use client';

import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

interface CategoryPillProps {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export function CategoryPill({ id, name, icon, color }: CategoryPillProps) {
  const { selectedCategory, setSelectedCategory } = useStore();
  const isSelected = selectedCategory === id;

  const IconComponent = {
    MessageCircle: Icons.MessageCircle,
    Image: Icons.Image,
    Video: Icons.Video,
    Mic: Icons.Mic,
    Code: Icons.Code,
    Zap: Icons.Zap,
    BookOpen: Icons.BookOpen,
    Palette: Icons.Palette,
    DollarSign: Icons.DollarSign,
    Heart: Icons.Heart,
  }[icon] || Icons.MessageCircle;

  return (
    <motion.button
      onClick={() => setSelectedCategory(isSelected ? null : id)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-5 py-3 rounded-xl font-medium flex items-center gap-2 transition-all ${
        isSelected
          ? 'text-background'
          : 'bg-surface border border-border text-text-secondary hover:border-primary hover:text-primary'
      }`}
      style={
        isSelected
          ? { background: `linear-gradient(135deg, ${color}, ${color}99)` }
          : undefined
      }
    >
      <IconComponent className="w-4 h-4" />
      {name}
    </motion.button>
  );
}