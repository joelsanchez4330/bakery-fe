import { useState, useEffect } from "react";
import { productService, type ProductRecipe } from "../../../api/product";
import { ingredientService, type Ingredient } from "../../../api/ingredients";
import { Trash2} from "lucide-react";

export const RecipeManager = ({ product, onClose }: { product: any, onClose: () => void }) => {
  const [recipe, setRecipe] = useState<ProductRecipe[]>([]);
  const [library, setLibrary] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form state for adding new ingredient
  const [selection, setSelection] = useState({ ingredientId: 0, qtyUsed: 0 });

  const loadData = async () => {
    const [recipeData, libData] = await Promise.all([
      productService.getRecipe(product.id),
      ingredientService.getAll()
    ]);
    setRecipe(recipeData);
    setLibrary(libData);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, [product.id]);

  const handleAdd = async () => {
    if (selection.ingredientId && selection.qtyUsed > 0) {
      await productService.addIngredient({ productId: product.id, ...selection });
      setSelection({ ingredientId: 0, qtyUsed: 0 });
      loadData();
    }
  };

  const handleRemove = async (id: number) => {
    await productService.removeIngredient(id);
    loadData();
  };

  const totalCost = recipe.reduce((sum, item) => {
    const libItem = library.find(l => l.id === item.ingredientId);
    return sum + (item.qtyUsed * (libItem?.buyingPrice || 0));
  }, 0);

  if (loading) return <div className="p-10 text-center">Loading Recipe...</div>;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-orange-50 border-b border-orange-100 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Recipe Builder</h2>
            <p className="text-sm text-orange-700 font-medium">{product.name} • Target: Rp {(product.sellingPrice || 0).toLocaleString()}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl font-bold">×</button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Add Ingredient Form */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Add Ingredient to Recipe</p>
            <div className="flex flex-col md:flex-row gap-3">
              <select 
                className="flex-1 border border-slate-200 rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-orange-500"
                value={selection.ingredientId}
                onChange={(e) => setSelection({...selection, ingredientId: Number(e.target.value)})}
              >
                <option value={0}>Select from Library...</option>
                {library.map(i => (
                  <option key={i.id} value={i.id}>{i.name} (per {i.unit})</option>
                ))}
              </select>
              <input 
                type="number"
                step="any" // This allows any number of decimal places
                placeholder="Amount (e.g., 0.5 or 125)"
                className="w-full md:w-32 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-orange-500"
                value={selection.qtyUsed === 0 ? "" : selection.qtyUsed}
                onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || val === ".") {
                        setSelection({ ...selection, qtyUsed: 0 }); 
                        return;
                      }
                    setSelection({ ...selection, qtyUsed: parseFloat(val) });
                }}
                />
              <button 
                onClick={handleAdd}
                className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100"
              >
                Add
              </button>
            </div>
          </div>

          {/* Current Recipe Table */}
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Ingredient Breakdown</p>
            <div className="space-y-2">
              {recipe.map((item) => {
                const libItem = library.find(l => l.id === item.ingredientId);
                const cost = (item.qtyUsed || 0) * (libItem?.buyingPrice || 0);
                return (
                  <div key={item.id} className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-xl hover:shadow-sm transition-all">
                    <div>
                      <p className="font-bold text-slate-800">{libItem?.name}</p>
                      <p className="text-xs text-slate-500">{item.qtyUsed} {libItem?.unit} @ Rp {libItem?.buyingPrice.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <p className="font-mono font-bold text-slate-700">Rp {Math.round(cost).toLocaleString()}</p>
                      <button onClick={() => handleRemove(item.id)} className="text-red-300 hover:text-red-600 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer with Math */}
        <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
          <div className="flex gap-8">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Production Cost</p>
              <p className="text-2xl font-black text-orange-400">Rp {Math.round(totalCost).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Estimated Margin</p>
              <p className={`text-2xl font-black ${product.basePrice - totalCost > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {(((product.basePrice - totalCost) / product.basePrice) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
          <button onClick={onClose} className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-all">Done Building</button>
        </div>
      </div>
    </div>
  );
};