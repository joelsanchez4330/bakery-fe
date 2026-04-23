import { useState, useEffect } from "react";
import { productService, type ProductOp } from "../../../api/product";
import { operationalApi, type Operational } from "../../../api/operational";
import { Trash2, Zap } from "lucide-react";

export const OpsManager = ({ product, onClose }: { product: any, onClose: () => void }) => {
  const [activeOps, setActiveOps] = useState<ProductOp[]>([]);
  const [library, setLibrary] = useState<Operational[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selection, setSelection] = useState({ operationalId: 0, usageAmount: 0 });

  const loadData = async () => {
    const [opsData, libData] = await Promise.all([
      productService.getOps(product.id),
      operationalApi.getAll()
    ]);
    setActiveOps(opsData);
    setLibrary(libData);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, [product.id]);

  const handleAdd = async () => {
    if (selection.operationalId && selection.usageAmount > 0) {
      await productService.addOp({ productId: product.id, ...selection });
      setSelection({ operationalId: 0, usageAmount: 0 });
      loadData();
    }
  };

  const handleRemove = async (id: number) => {
    await productService.removeOp(id);
    loadData();
  };

  const totalOpsCost = activeOps.reduce((sum, item) => {
    const libItem = library.find(l => l.id === item.operationalId);
    return sum + (item.usageAmount * (libItem?.price || 0));
  }, 0);

  if (loading) return <div className="p-10 text-center italic text-slate-400">Calculating utility overhead...</div>;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-indigo-50 border-b border-indigo-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-100">
              <Zap size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Utility Overhead</h2>
              <p className="text-sm text-indigo-700 font-medium">{product.name} • Overhead Allocation</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl font-bold">×</button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Add Ops Form */}
          <div className="bg-indigo-50/30 p-6 rounded-2xl border border-indigo-100">
            <p className="text-[10px] font-black text-indigo-400 uppercase mb-3 tracking-widest">Link Utility Usage</p>
            <div className="flex flex-col md:flex-row gap-3">
              <select 
                className="flex-1 border border-indigo-200 rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-indigo-500"
                value={selection.operationalId}
                onChange={(e) => setSelection({...selection, operationalId: Number(e.target.value)})}
              >
                <option value={0}>Select Utility Rate...</option>
                {library.map(i => (
                  <option key={i.id} value={i.id}>{i.name} (per {i.unit})</option>
                ))}
              </select>
              <input 
                type="number"
                step="any" // This allows any number of decimal places
                placeholder="Amount (e.g., 0.5 or 125)"
                className="w-full md:w-32 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-orange-500"
                value={selection.usageAmount === 0 ? "" : selection.usageAmount}
                onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || val === ".") {
                        setSelection({ ...selection, usageAmount: 0 }); 
                        return;
                      }
                      setSelection({ ...selection, usageAmount: parseFloat(val) });
                }}
                />
              <button 
                onClick={handleAdd}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
              >
                Link
              </button>
            </div>
          </div>

          {/* Current Ops List */}
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Active Utility Expenses</p>
            <div className="space-y-2">
              {activeOps.length === 0 ? (
                <div className="text-center p-10 border border-dashed rounded-2xl text-slate-400">No utilities linked yet</div>
              ) : (
                activeOps.map((item) => {
                  const libItem = library.find(l => l.id === item.operationalId);
                  const cost = (item.usageAmount || 0) * (libItem?.price || 0);
                  return (
                    <div key={item.id} className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                      <div>
                        <p className="font-bold text-slate-800">{libItem?.name}</p>
                        <p className="text-xs text-slate-500">{item.usageAmount} {libItem?.unit} @ Rp {libItem?.price.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <p className="font-mono font-bold text-indigo-600">Rp {Math.round(cost).toLocaleString()}</p>
                        <button onClick={() => handleRemove(item.id)} className="text-slate-300 hover:text-red-600 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Utility Cost / Unit</p>
            <p className="text-2xl font-black text-indigo-400">Rp {Math.round(totalOpsCost).toLocaleString()}</p>
          </div>
          <button onClick={onClose} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-bold transition-all">Save & Close</button>
        </div>
      </div>
    </div>
  );
};