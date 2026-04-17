'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bookmark, Menu, X, Sparkles, BookOpen } from 'lucide-react';
import { useStore } from '@/lib/store';
import { SearchBar } from '@/components/ui/SearchBar';
import { categories } from '@/data/categories';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const { bookmarks, selectedCategory, setSelectedCategory } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tools', href: '#tools' },
    { name: 'Trending', href: '#trending' },
    { name: 'News', href: '#news' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? 'nav-blur py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <span className="text-lg font-semibold hidden sm:block">
            <span className="text-text-primary">AI</span>
            <span className="text-primary">Hub</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4 flex-1 max-w-xs ml-8">
          <SearchBar />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowBookmarks(!showBookmarks)}
            className="relative p-2.5 rounded-xl bg-surface border border-border hover:border-border-hover transition-colors"
          >
            <Bookmark
              className={`w-4 h-4 ${
                bookmarks.length > 0 ? 'text-primary fill-current' : 'text-text-secondary'
              }`}
            />
            {bookmarks.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-background">
                {bookmarks.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-surface border border-border"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 right-0 nav-blur border-t border-border"
          >
            <div className="p-4 space-y-4">
              <SearchBar onSearch={() => {}} />
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-border">
                <p className="text-xs text-text-muted mb-2.5">Categories</p>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 6).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-primary text-background'
                          : 'bg-surface text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBookmarks && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full right-6 mt-2 w-72 card overflow-hidden"
          >
            <div className="p-4 border-b border-border flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Saved Tools ({bookmarks.length})</h3>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {bookmarks.length === 0 ? (
                <p className="p-4 text-sm text-text-muted">
                  No bookmarks yet. Click the bookmark icon on any tool to save it.
                </p>
              ) : (
                <div className="p-2">
                  {bookmarks.map((id) => (
                    <div
                      key={id}
                      className="px-3 py-2 rounded-lg hover:bg-surface-elevated transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-medium capitalize">{id.replace(/-/g, ' ')}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}