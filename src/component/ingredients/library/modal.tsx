import { useState, useEffect } from "react";

interface IngredientForm {
  id?: number; // The '?' makes it optional
  name: string;
  unit: string;
  buyingPrice: number;
}

export const IngredientLibraryModal = ({ isOpen, onClose, onSubmit, initialData }: any) => {
  const [formData, setFormData] = useState<IngredientForm>({ 
    name: "", 
    unit: "kg", 
    buyingPrice: 0 
  });

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // Now TS knows 'id' is allowed here!
        setFormData({
          id: initialData.id,
          name: initialData.name || "",
          unit: initialData.unit || "kg",
          buyingPrice: initialData.buyingPrice || 0 
        });
      } else {
        setFormData({ name: "", unit: "kg", buyingPrice: 0 });
      }
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 border border-slate-100">
        <h2 className="text-xl font-black text-slate-800 mb-2">Ingredient Master</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Ingredient Name</label>
            <input 
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-500"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Unit</label>
              <input 
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.unit}
                onChange={(e) => setFormData({...formData, unit: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Master Rate (Rp)</label>
              <input 
                type="number"
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                // Crucial: allow user to clear the input while typing
                value={formData.buyingPrice === 0 ? "" : formData.buyingPrice}
                onChange={(e) => {
                  const val = e.target.value === "" ? 0 : Number(e.target.value);
                  setFormData({...formData, buyingPrice: val});
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button onClick={onClose} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl">Cancel</button>
          <button 
            onClick={() => {
              console.log("SUBMITTING FROM MODAL:", formData); // CHECK YOUR BROWSER CONSOLE
              onSubmit(formData);
            }} 
            className="flex-1 py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 shadow-lg shadow-amber-100"
          >
            {initialData ? "Update Master" : "Create Master"}
          </button>
        </div>
      </div>
    </div>
  );
};