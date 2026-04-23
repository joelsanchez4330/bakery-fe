import { useState, useEffect } from "react";

export const ProductModal = ({ isOpen, onClose, onSubmit, initialData }: any) => {
  // Mapping 'basePrice' from my previous suggestion to 'sellingPrice' to match your backend
  const [formData, setFormData] = useState({ 
    name: "", 
    title: "", // Added Title field
    category: "Bread", 
    sellingPrice: 0 
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        title: initialData.title || "",
        category: initialData.category || "Bread",
        sellingPrice: initialData.sellingPrice || 0
      });
    } else {
      setFormData({ name: "", title: "", category: "Bread", sellingPrice: 0 });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    // Ensure we send numbers to the backend to prevent DB errors
    onSubmit({
      ...formData,
      sellingPrice: Number(formData.sellingPrice)
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 border border-slate-100">
        <h2 className="text-xl font-black text-slate-800 mb-6">
          {initialData ? "Edit Product Master" : "Register New Product"}
        </h2>
        
        <div className="space-y-4">
          {/* PRODUCT NAME */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Internal Name</label>
            <input 
              placeholder="e.g., Croissant_Choco_01"
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* PRODUCT TITLE (Added as requested) */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Display Title</label>
            <input 
              placeholder="e.g., Premium Chocolate Croissant"
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Category</label>
            <select 
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 bg-white outline-none cursor-pointer"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="Bread">Bread</option>
              <option value="Pastry">Pastry</option>
              <option value="Cake">Cake</option>
              <option value="Cookies">Cookies</option>
            </select>
          </div>

          {/* SELLING PRICE (Matched to your Backend 'sellingPrice') */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Selling Price (IDR)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">Rp</span>
              <input 
                type="number"
                className="w-full border border-slate-200 rounded-xl p-3 pl-10 focus:ring-2 focus:ring-amber-500 outline-none transition-all font-mono"
                value={formData.sellingPrice}
                onChange={(e) => setFormData({...formData, sellingPrice: Number(e.target.value)})}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button onClick={onClose} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">Cancel</button>
          <button onClick={handleSubmit} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg">
            {initialData ? "Update Info" : "Create Product"}
          </button>
        </div>
      </div>
    </div>
  );
};