import { Edit2, Trash2, Tag } from "lucide-react";
import { type Ingredient } from "../../../api/ingredients";

interface Props {
  data: Ingredient[];
  onEdit: (item: Ingredient) => void;
  onDelete: (id: number) => void;
}

export const LibraryTable = ({ data, onEdit, onDelete }: Props) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Ingredient Name</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Measurement Unit</th>
          {/* NEW COLUMN HEADER */}
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Master Rate</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
            <td className="px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 text-slate-400 rounded-lg group-hover:bg-amber-100 group-hover:text-amber-600 transition-colors">
                  <Tag size={14} />
                </div>
                <span className="font-bold text-slate-800">{item.name}</span>
              </div>
            </td>
            <td className="px-6 py-4">
              <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-black rounded uppercase tracking-wider">
                Per {item.unit}
              </span>
            </td>
            
            {/* NEW COLUMN DATA: MASTER RATE */}
            <td className="px-6 py-4 text-right">
              <div className="flex flex-col items-end">
                <span className="font-mono font-bold text-slate-700">
                  Rp {(item.buyingPrice || 0).toLocaleString()}
                </span>
                <span className="text-[9px] text-slate-400 uppercase font-bold tracking-tighter">
                  Standard Cost
                </span>
              </div>
            </td>

            <td className="px-6 py-4 text-right space-x-1">
              <button onClick={() => onEdit(item)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                <Edit2 size={16} />
              </button>
              <button onClick={() => onDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                <Trash2 size={16} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);