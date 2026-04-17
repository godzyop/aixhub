'use client';

import { Search } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useState, useEffect } from 'react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const { searchQuery, setSearchQuery } = useStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
      onSearch?.(localQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery, onSearch]);

  return (
    <div className="relative w-full">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
      <input
        type="text"
        placeholder="Search tools..."
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        className="input w-full pl-10 pr-4 py-2.5 text-sm"
      />
    </div>
  );
}