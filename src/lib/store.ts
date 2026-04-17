import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  bookmarks: string[];
  searchQuery: string;
  selectedCategory: string | null;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  toggleBookmark: (toolId: string) => void;
  isBookmarked: (toolId: string) => boolean;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      searchQuery: '',
      selectedCategory: null,

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedCategory: (category) => set({ selectedCategory: category }),

      toggleBookmark: (toolId) => {
        const { bookmarks } = get();
        const newBookmarks = bookmarks.includes(toolId)
          ? bookmarks.filter((id) => id !== toolId)
          : [...bookmarks, toolId];
        set({ bookmarks: newBookmarks });
      },

      isBookmarked: (toolId) => get().bookmarks.includes(toolId),
    }),
    {
      name: 'ai-hub-storage',
    }
  )
);