import { useState, useEffect } from "react";
import { ingredientService, type Ingredient } from "../../api/ingredients";
import { operationalApi, type Operational } from "../../api/operational";

export const RestockModal = ({ isOpen, onClose, onSubmit }: any) => {
  const [type, setType] = useState<"INGREDIENT" | "OPERATIONAL">("INGREDIENT");
  const [items, setItems] = useState<Ingredient[]>([]);
  const [ops, setOps] = useState<Operational[]>([]);
  
  const [form, setForm] = useState({ id: 0, qty: 0, totalPrice: 0 });

  useEffect(() => {
    if (isOpen) {
      ingredientService.getAll().then(setItems);
      operationalApi.getAll().then(setOps);
    }
  }, [isOpen]);

  // Find the "Default Rate" for the hint
  const selectedObj = type === "INGREDIENT" 
    ? items.find(i => i.id === form.id) 
    : ops.find(o => o.id === form.id);
  
  const defaultRate = type === "INGREDIENT" 
    ? (selectedObj as Ingredient)?.buyingPrice || 0 
    : (selectedObj as Operational)?.price || 0;

  const handleConfirm = () => {
    let finalPrice = form.totalPrice;
    
    // FALLBACK LOGIC: If price is 0/null, use master rate * qty
    if (!finalPrice || finalPrice === 0) {
      finalPrice = defaultRate * form.qty;
    }

    onSubmit({ ...form, totalPrice: finalPrice, type });
    setForm({ id: 0, qty: 0, totalPrice: 0 });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 border border-slate-100 overflow-hidden relative">
        <div className={`absolute top-0 left-0 w-full h-2 ${type === 'INGREDIENT' ? 'bg-amber-500' : 'bg-indigo-600'}`} />
        
        <h2 className="text-2xl font-black text-slate-800 mb-1">Expense Entry</h2>
        <p className="text-xs text-slate-500 mb-6 font-medium uppercase tracking-wider">Restock or Utility Payment</p>
        
        {/* TYPE TOGGLE */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
          <button 
            onClick={() => { setType("INGREDIENT"); setForm({id: 0, qty: 0, totalPrice: 0}); }}
            className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all ${type === "INGREDIENT" ? "bg-white shadow-sm text-amber-600" : "text-slate-500 hover:text-slate-700"}`}
          >
            INGREDIENTS
          </button>
          <button 
            onClick={() => { setType("OPERATIONAL"); setForm({id: 0, qty: 0, totalPrice: 0}); }}
            className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all ${type === "OPERATIONAL" ? "bg-white shadow-sm text-indigo-600" : "text-slate-500 hover:text-slate-700"}`}
          >
            OPERATIONAL
          </button>
        </div>

        <div className="space-y-5">
          {/* ITEM SELECT */}
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Select Item</label>
            <select 
              className="w-full border-2 border-slate-100 rounded-2xl p-4 bg-slate-50 outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold text-slate-700"
              value={form.id}
              onChange={(e) => setForm({...form, id: Number(e.target.value)})}
            >
              <option value={0}>Choose from Library...</option>
              {type === "INGREDIENT" 
                ? items.map(i => <option key={i.id} value={i.id}>{i.name} ({i.unit})</option>)
                : ops.map(o => <option key={o.id} value={o.id}>{o.name}</option>)
              }
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* QUANTITY */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1 text-center">Qty Bought</label>
              <input 
                type="number"
                step="any"
                placeholder="0.00"
                className="w-full border-2 border-slate-100 rounded-2xl p-4 text-center outline-none focus:border-indigo-500 font-mono font-bold"
                value={form.qty || ""}
                onChange={(e) => setForm({...form, qty: parseFloat(e.target.value)})}
              />
            </div>

            {/* TOTAL PRICE */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1 text-center">Total Rp (Opt)</label>
              <input 
                type="number"
                placeholder="Auto-calc"
                className="w-full border-2 border-slate-100 rounded-2xl p-4 text-center outline-none focus:border-indigo-500 font-mono font-bold"
                value={form.totalPrice || ""}
                onChange={(e) => setForm({...form, totalPrice: Number(e.target.value)})}
              />
            </div>
          </div>

          {/* HINT LOGIC */}
          {form.id !== 0 && !form.totalPrice && (
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center justify-between">
               <span className="text-[10px] font-bold text-slate-400 uppercase">Estimated Total:</span>
               <span className="text-xs font-black text-slate-700">
                 Rp {(defaultRate * (form.qty || 0)).toLocaleString()}
               </span>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-10">
          <button onClick={onClose} className="flex-1 py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-600 transition-colors">Cancel</button>
          <button 
            onClick={handleConfirm}
            disabled={!form.id || !form.qty}
            className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-slate-800 disabled:opacity-50 transition-all"
          >
            Record Bill
          </button>
        </div>
      </div>
    </div>
  );
};