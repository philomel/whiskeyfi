import React from 'react';
import { Upload, Plus } from 'lucide-react';

const CreateNFT: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-whisky-light mb-8">Create New Item</h1>
      
      <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
        {/* File Upload */}
        <div>
          <label className="block text-sm font-bold text-whisky-light mb-2">Image, Video, Audio, or 3D Model</label>
          <p className="text-xs text-whisky-muted mb-4">File types supported: JPG, PNG, GIF, SVG, MP4, WEBM, MP3, WAV, OGG, GLB, GLTF. Max size: 100 MB</p>
          <div className="border-2 border-dashed border-whisky-border hover:border-whisky-gold rounded-xl p-12 flex flex-col items-center justify-center bg-whisky-panel/20 cursor-pointer transition-colors group">
             <Upload className="text-whisky-muted group-hover:text-whisky-gold mb-4" size={48} />
             <p className="text-whisky-muted group-hover:text-whisky-light font-medium">Click to upload or drag and drop</p>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-6">
           <div>
             <label className="block text-sm font-bold text-whisky-light mb-2">Name</label>
             <input type="text" className="w-full bg-whisky-panel/30 border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none" placeholder="Item Name" />
           </div>
           <div>
             <label className="block text-sm font-bold text-whisky-light mb-2">Description</label>
             <textarea className="w-full bg-whisky-panel/30 border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none h-32" placeholder="Provide a detailed description of your item."></textarea>
           </div>
           <div>
             <label className="block text-sm font-bold text-whisky-light mb-2">Collection</label>
             <select className="w-full bg-whisky-panel/30 border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none">
               <option>Select a collection</option>
               <option>Create New Collection</option>
             </select>
           </div>
        </div>

        {/* Properties */}
        <div>
           <div className="flex justify-between items-center mb-2">
             <div className="flex items-center gap-2">
               <span className="text-sm font-bold text-whisky-light">Properties</span>
             </div>
             <button className="text-whisky-gold border border-whisky-border p-2 rounded hover:bg-whisky-panel"><Plus size={16} /></button>
           </div>
           <p className="text-xs text-whisky-muted mb-4">Textual traits that show up as rectangles</p>
           
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
             <div className="bg-whisky-panel/40 border border-whisky-border rounded p-3 text-center">
               <p className="text-xs text-whisky-gold uppercase">Type</p>
               <p className="text-sm font-medium">Whisky</p>
             </div>
             <div className="bg-whisky-panel/40 border border-whisky-border rounded p-3 text-center">
               <p className="text-xs text-whisky-gold uppercase">Age</p>
               <p className="text-sm font-medium">12 Year</p>
             </div>
           </div>
        </div>

        {/* Listing Options */}
        <div className="border-t border-whisky-border pt-8">
           <h3 className="text-lg font-bold text-whisky-light mb-4">Listing Options</h3>
           <div className="flex items-center justify-between mb-4 p-4 bg-whisky-panel/20 rounded border border-whisky-border">
              <div>
                <p className="text-whisky-light font-medium">List for sale</p>
                <p className="text-xs text-whisky-muted">Put this item on the marketplace immediately</p>
              </div>
              <input type="checkbox" className="toggle" defaultChecked />
           </div>
           
           <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-whisky-muted mb-2">Price</label>
                <input type="number" className="w-full bg-whisky-panel/30 border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none" placeholder="0.00" />
              </div>
              <div>
                <label className="block text-sm font-medium text-whisky-muted mb-2">Currency</label>
                <select className="w-full bg-whisky-panel/30 border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none">
                  <option>ETH</option>
                  <option>USDC</option>
                </select>
              </div>
           </div>
        </div>

        <button className="w-full bg-whisky-gold text-whisky-darkest font-bold text-lg py-4 rounded-lg hover:bg-whisky-light transition-colors shadow-[0_0_20px_rgba(212,165,116,0.3)]">
          Create Item
        </button>
      </form>
    </div>
  );
};

export default CreateNFT;