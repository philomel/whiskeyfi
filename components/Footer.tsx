import React from 'react';
import { Twitter, Github, Disc } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-whisky-darkest border-t border-whisky-border py-12 mt-12 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-whisky-gold to-whisky-panel flex items-center justify-center border border-whisky-gold">
                <span className="text-whisky-dark font-serif font-bold text-lg">W</span>
              </div>
              <span className="font-serif font-bold text-xl text-whisky-gold tracking-wide">WHISKY CASK</span>
            </div>
            <p className="text-whisky-muted text-sm mb-4">
              The premium marketplace for fine spirit NFTs and OTC deals. Liquid assets on the blockchain.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-whisky-muted hover:text-whisky-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-whisky-muted hover:text-whisky-gold transition-colors"><Github size={20} /></a>
              <a href="#" className="text-whisky-muted hover:text-whisky-gold transition-colors"><Disc size={20} /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-whisky-light font-semibold mb-4">Marketplace</h3>
            <ul className="space-y-2 text-sm text-whisky-muted">
              <li><a href="#/explore" className="hover:text-whisky-gold">All NFTs</a></li>
              <li><a href="#/otc" className="hover:text-whisky-gold">OTC Deals</a></li>
              <li><a href="#/activity" className="hover:text-whisky-gold">Activity</a></li>
              <li><a href="#" className="hover:text-whisky-gold">Top Collections</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-whisky-light font-semibold mb-4">My Account</h3>
            <ul className="space-y-2 text-sm text-whisky-muted">
              <li><a href="#/profile" className="hover:text-whisky-gold">Profile</a></li>
              <li><a href="#/create" className="hover:text-whisky-gold">Create</a></li>
              <li><a href="#/settings" className="hover:text-whisky-gold">Settings</a></li>
              <li><a href="#/otc/my-deals" className="hover:text-whisky-gold">My OTC</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-whisky-light font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-whisky-muted">
              <li><a href="#" className="hover:text-whisky-gold">Help Center</a></li>
              <li><a href="#" className="hover:text-whisky-gold">Partners</a></li>
              <li><a href="#" className="hover:text-whisky-gold">Docs</a></li>
              <li><a href="#" className="hover:text-whisky-gold">Newsletter</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-whisky-border mt-12 pt-8 flex justify-between items-center text-xs text-whisky-muted">
          <p>&copy; 2025 Whisky Cask Marketplace. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-whisky-light">Privacy Policy</a>
            <a href="#" className="hover:text-whisky-light">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;