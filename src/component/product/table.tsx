import { Edit2, Trash2, Utensils, Zap, ShoppingBag } from "lucide-react";
import { type Product } from "../../api/product";

interface Props {
  data: Product[];
  onEdit: (p: Product) => void;
  onDelete: (id: number) => void;
  onManageRecipe: (p: Product) => void;
  onManageOps: (p: Product) => void;
}

export const ProductTable = ({ data, onEdit, onDelete, onManageRecipe, onManageOps }: Props) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Product</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Category</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Selling Price</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Configurations</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
            <td className="px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                  <ShoppingBag size={16} />
                </div>
                <span className="font-bold text-slate-800">{item.name}</span>
              </div>
            </td>
            <td className="px-6 py-4">
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                {item.category}
              </span>
            </td>
            <td className="px-6 py-4 font-mono font-bold text-slate-700">
              Rp {item.sellingPrice.toLocaleString()}
            </td>
            <td className="px-6 py-4 text-right">
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => onManageRecipe(item)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-lg text-xs font-bold hover:bg-orange-100 transition-colors"
                >
                  <Utensils size={14} /> Recipe
                </button>
                <button 
                  onClick={() => onManageOps(item)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors"
                >
                  <Zap size={14} /> Ops
                </button>
                <div className="w-px h-8 bg-slate-100 mx-1" />
                <button onClick={() => onEdit(item)} className="p-2 text-slate-400 hover:text-slate-600"><Edit2 size={16} /></button>
                <button onClick={() => onDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={16} /></button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);