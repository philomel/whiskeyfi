import React from 'react';
import { User, Shield, Bell, Wallet } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-bold text-whisky-light mb-8">Settings</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-1">
          {[
            { name: 'Profile', icon: User, active: true },
            { name: 'Notifications', icon: Bell, active: false },
            { name: 'Security', icon: Shield, active: false },
            { name: 'Payment', icon: Wallet, active: false },
          ].map((item) => (
            <button 
              key={item.name} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${item.active ? 'bg-whisky-gold text-whisky-darkest' : 'text-whisky-muted hover:bg-whisky-panel hover:text-whisky-light'}`}
            >
              <item.icon size={18} /> {item.name}
            </button>
          ))}
        </div>

        {/* Content Area - Profile Settings */}
        <div className="flex-grow bg-whisky-panel/20 border border-whisky-border rounded-xl p-8">
          <h2 className="text-xl font-bold text-whisky-light mb-6">Profile Details</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
             <div>
               <label className="block text-sm font-bold text-whisky-muted mb-2">Username</label>
               <input type="text" defaultValue="WhiskyBaron" className="w-full bg-whisky-dark border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none" />
             </div>
             <div>
               <label className="block text-sm font-bold text-whisky-muted mb-2">Bio</label>
               <textarea defaultValue="Collector of rare single malts..." className="w-full bg-whisky-dark border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none h-24"></textarea>
             </div>
             <div>
               <label className="block text-sm font-bold text-whisky-muted mb-2">Email Address</label>
               <input type="email" defaultValue="baron@whisky.com" className="w-full bg-whisky-dark border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none" />
             </div>
             
             <div className="pt-6 border-t border-whisky-border">
               <button className="bg-whisky-gold text-whisky-darkest font-bold px-6 py-3 rounded hover:bg-whisky-light transition-colors">Save Changes</button>
             </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;