'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import { tools } from '@/data/tools';
import { categories } from '@/data/categories';
import { ToolCard } from '@/components/ui/ToolCard';

export function ToolsGrid() {
  const { searchQuery, selectedCategory } = useStore();

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      searchQuery === '' ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === null || tool.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categoryName = selectedCategory
    ? categories.find((c) => c.id === selectedCategory)?.name
    : 'All Tools';

  return (
    <section id="tools" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4"
        >
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-2">
              {categoryName}
            </h2>
            <p className="text-text-secondary">
              {filteredTools.length} tools available
            </p>
          </div>
        </motion.div>

        {filteredTools.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-text-secondary text-lg">
              No tools found matching your search.
            </p>
            <p className="text-text-secondary text-sm mt-2">
              Try adjusting your filters or search query.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}