import React, { useState } from 'react';
import { Filter, Search, Grid, List } from 'lucide-react';
import NFTCard from '../components/NFTCard';

const CATEGORIES = ['Single Malt', 'Blended', 'Bourbon', 'Rye', 'Cognac', 'Wine'];
const BRANDS = ['Macallan', 'Yamazaki', 'Springbank', 'Ardbeg', 'Bowmore'];

const Explore: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Mobile Filter Toggle (visible only on small screens) */}
      <div className="md:hidden mb-4 flex justify-between">
        <button className="flex items-center gap-2 px-4 py-2 bg-whisky-panel border border-whisky-border rounded text-whisky-light">
          <Filter size={16} /> Filters
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="hidden md:block w-64 flex-shrink-0 space-y-8">
          {/* Search in sidebar */}
          <div className="relative">
            <input 
              type="text" 
              placeholder="Filter items..." 
              className="w-full bg-whisky-panel/50 border border-whisky-border rounded p-2 pl-8 text-sm text-whisky-light focus:border-whisky-gold outline-none"
            />
            <Search className="absolute left-2.5 top-2.5 text-whisky-muted" size={14} />
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-whisky-light font-semibold mb-3">Price (ETH)</h3>
            <div className="flex items-center gap-2">
              <input type="number" placeholder="Min" className="w-1/2 bg-whisky-panel/50 border border-whisky-border rounded p-2 text-sm text-whisky-light" />
              <span className="text-whisky-muted">-</span>
              <input type="number" placeholder="Max" className="w-1/2 bg-whisky-panel/50 border border-whisky-border rounded p-2 text-sm text-whisky-light" />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-whisky-light font-semibold mb-3">Category</h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center gap-2 text-sm text-whisky-muted hover:text-whisky-light cursor-pointer">
                  <input type="checkbox" className="rounded border-whisky-border bg-whisky-panel text-whisky-gold focus:ring-whisky-gold" />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div>
            <h3 className="text-whisky-light font-semibold mb-3">Distillery</h3>
             <div className="space-y-2">
              {BRANDS.map(b => (
                <label key={b} className="flex items-center gap-2 text-sm text-whisky-muted hover:text-whisky-light cursor-pointer">
                  <input type="checkbox" className="rounded border-whisky-border bg-whisky-panel text-whisky-gold focus:ring-whisky-gold" />
                  {b}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-grow">
          {/* Toolbar */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-whisky-muted text-sm">Showing 1,203 results</p>
            <div className="flex items-center gap-4">
              <select className="bg-whisky-panel border border-whisky-border text-whisky-light text-sm rounded px-3 py-2 focus:outline-none">
                <option>Recently Listed</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Rare</option>
              </select>
              <div className="flex border border-whisky-border rounded overflow-hidden">
                <button 
                  onClick={() => setView('grid')}
                  className={`p-2 ${view === 'grid' ? 'bg-whisky-panel text-whisky-gold' : 'bg-transparent text-whisky-muted'}`}
                >
                  <Grid size={18} />
                </button>
                <button 
                   onClick={() => setView('list')}
                   className={`p-2 ${view === 'list' ? 'bg-whisky-panel text-whisky-gold' : 'bg-transparent text-whisky-muted'}`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <NFTCard 
                key={i} 
                nft={{
                  id: `${i}`,
                  name: `Cask #${2000+i} - Islay Special`,
                  collection: i % 2 === 0 ? 'Islay Legends' : 'Speyside Secrets',
                  image: `https://picsum.photos/seed/exp${i}/400/400`,
                  price: 3.5 + i,
                  currency: 'ETH',
                  likes: 12 + i
                }} 
              />
            ))}
          </div>
          
          <div className="mt-12 flex justify-center">
            <button className="px-6 py-2 border border-whisky-border text-whisky-light rounded hover:bg-whisky-panel transition-colors">Load More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;