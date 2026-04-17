'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import { categories } from '@/data/categories';
import * as Icons from 'lucide-react';

export function Categories() {
  const { selectedCategory, setSelectedCategory } = useStore();

  const getIcon = (iconName: string) => {
    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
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
    };
    return iconMap[iconName] || Icons.MessageCircle;
  };

  return (
    <section className="py-10 border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-2">
          <motion.button
            onClick={() => setSelectedCategory(null)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedCategory === null
                ? 'bg-primary text-background'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            All
          </motion.button>

          {categories.map((category) => {
            const Icon = getIcon(category.icon);
            return (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                  selectedCategory === category.id
                    ? 'text-background'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
                style={
                  selectedCategory === category.id
                    ? { backgroundColor: category.color }
                    : undefined
                }
              >
                <Icon className="w-3.5 h-3.5" />
                {category.name}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}