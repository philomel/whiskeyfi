import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Activity as ActivityIcon } from 'lucide-react';
import NFTCard from '../components/NFTCard';

const MOCK_NFTS = [
  { id: '1', name: 'Highland Park 50yo', collection: 'Distillery Rare', image: 'https://picsum.photos/seed/whisky1/400/400', price: 4.5, currency: 'ETH', likes: 24 },
  { id: '2', name: 'Macallan 1926', collection: 'Holy Grail Series', image: 'https://picsum.photos/seed/whisky2/400/400', price: 120, currency: 'ETH', likes: 156 },
  { id: '3', name: 'Yamazaki 25yo', collection: 'Japanese Harmony', image: 'https://picsum.photos/seed/whisky3/400/400', price: 12.8, currency: 'ETH', likes: 45 },
  { id: '4', name: 'Bowmore 1965', collection: 'Islay Legends', image: 'https://picsum.photos/seed/whisky4/400/400', price: 22, currency: 'ETH', likes: 89 },
];

const MOCK_COLLECTIONS = [
  { name: 'The Macallan Red', floor: '5.2 ETH', img: 'https://picsum.photos/seed/c1/300/200' },
  { name: 'Dalmore Decades', floor: '3.1 ETH', img: 'https://picsum.photos/seed/c2/300/200' },
  { name: 'Karuizawa Ghost', floor: '15.5 ETH', img: 'https://picsum.photos/seed/c3/300/200' },
];

const Home: React.FC = () => {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://picsum.photos/seed/barrel/1920/1080" alt="Background" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-whisky-darkest via-whisky-darkest/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-whisky-darkest via-transparent to-whisky-darkest"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-whisky-gold/10 border border-whisky-gold/30 text-whisky-gold text-sm font-medium mb-6 animate-pulse">
            The Premier Spirit Exchange
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-whisky-light mb-6 leading-tight shadow-black drop-shadow-lg">
            Invest in Liquid <span className="text-transparent bg-clip-text bg-gradient-to-r from-whisky-gold to-[#b08050]">History</span>
          </h1>
          <p className="text-lg md:text-xl text-whisky-light/80 mb-10 max-w-2xl mx-auto font-light">
            Discover, trade, and own the world's most exclusive whisky casks and bottles as verified NFTs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/explore" className="w-full sm:w-auto px-8 py-4 bg-whisky-gold text-whisky-darkest font-bold rounded-md hover:bg-whisky-light transition-all shadow-[0_0_20px_rgba(212,165,116,0.3)]">
              Explore NFTs
            </Link>
            <Link to="/create" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-whisky-light/30 text-whisky-light font-medium rounded-md hover:bg-whisky-light/10 transition-all backdrop-blur-sm">
              Start Creating
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections - Horizontal Scroll */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-serif font-bold text-whisky-light">Featured Collections</h2>
          <Link to="/explore?type=collections" className="text-whisky-gold hover:text-whisky-light text-sm flex items-center gap-1">View All <ArrowRight size={14}/></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_COLLECTIONS.map((col, i) => (
            <div key={i} className="relative group rounded-xl overflow-hidden cursor-pointer aspect-video">
              <img src={col.img} alt={col.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 flex flex-col justify-end">
                <h3 className="text-xl font-bold text-white">{col.name}</h3>
                <p className="text-whisky-gold text-sm mt-1">Floor: {col.floor}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending NFTs */}
      <section className="bg-whisky-panel/20 py-16 border-y border-whisky-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="text-whisky-gold" />
            <h2 className="text-3xl font-serif font-bold text-whisky-light">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_NFTS.map((nft) => (
              <NFTCard key={nft.id} nft={nft} />
            ))}
          </div>
          <div className="text-center mt-12">
             <Link to="/explore" className="inline-block px-6 py-3 border border-whisky-border rounded text-whisky-muted hover:text-whisky-light hover:border-whisky-gold transition-colors">View All Trending</Link>
          </div>
        </div>
      </section>

      {/* Activity Stream Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <ActivityIcon className="text-whisky-gold" />
            <h2 className="text-3xl font-serif font-bold text-whisky-light">Recent Activity</h2>
          </div>
        </div>
        <div className="bg-whisky-panel/30 border border-whisky-border rounded-xl divide-y divide-whisky-border overflow-hidden">
           {[1, 2, 3].map((i) => (
             <div key={i} className="p-4 flex items-center gap-4 hover:bg-whisky-panel/50 transition-colors">
               <img src={`https://picsum.photos/seed/act${i}/50/50`} alt="" className="w-12 h-12 rounded-md object-cover" />
               <div className="flex-grow">
                 <p className="text-sm text-whisky-light">
                   <span className="font-bold text-whisky-gold">@User{i}88</span> bought <span className="font-bold">Springbank 21yo #{100+i}</span>
                 </p>
                 <p className="text-xs text-whisky-muted">{i * 5} minutes ago</p>
               </div>
               <div className="text-right">
                 <p className="font-medium text-whisky-light">2.4 ETH</p>
               </div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Home;