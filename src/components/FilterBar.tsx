import { Search, X } from 'lucide-react';
import type { CollectionCounts, MintFilter } from '../types/nft';

interface FilterBarProps {
  activeFilter: MintFilter;
  onFilterChange: (filter: MintFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  counts: CollectionCounts;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6">
      <div className="relative w-full lg:w-96">
        <label htmlFor="nft-search-input" className="sr-only">
          Search NFTs by ID
        </label>
        <Search
          className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id="nft-search-input"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by #ID..."
          className="w-full pl-10 pr-10 py-2.5 text-sm bg-white text-zinc-900 placeholder:text-zinc-400 border-2 border-zinc-900 rounded-xl shadow-[2px_2px_0px_#18181B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] transition-shadow"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5E5B]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
