import { Edit2, Trash2, Zap } from "lucide-react";
import { type Operational } from "../../../api/operational";

interface Props {
  data: Operational[];
  onEdit: (item: Operational) => void;
  onDelete: (id: number) => void;
}

export const OpLibraryTable = ({ data, onEdit, onDelete }: Props) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Utility Type</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Unit</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Current Rate</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
            <td className="px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Zap size={14} />
                </div>
                <span className="font-bold text-slate-800">{item.name}</span>
              </div>
            </td>
            <td className="px-6 py-4">
              <span className="text-sm text-slate-600 font-medium">{item.unit}</span>
            </td>
            <td className="px-6 py-4">
              <span className="font-mono text-indigo-700 font-bold">
                Rp {item.price.toLocaleString()}
              </span>
              <span className="text-[10px] text-slate-400 ml-1 italic">/ {item.unit}</span>
            </td>
            <td className="px-6 py-4 text-right space-x-1">
              <button onClick={() => onEdit(item)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg">
                <Edit2 size={16} />
              </button>
              <button onClick={() => onDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                <Trash2 size={16} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);