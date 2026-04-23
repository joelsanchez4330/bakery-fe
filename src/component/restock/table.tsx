import { type RestockHistory } from "../../api/restock";

export const RestockTable = ({ data }: { data: RestockHistory[] }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Item</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Category</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Quantity</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Total Cost</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item: any) => (
          <tr key={item.id} className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4 text-sm text-slate-500">
              {new Date(item.date).toLocaleDateString()}
            </td>
            
            {/* --- FIX 1: PICK THE NAME --- */}
            <td className="px-6 py-4">
              <span className="font-bold text-slate-800">
                {item.ingredientName || item.operationalName || "Unknown Item"}
              </span>
            </td>

            <td className="px-6 py-4">
              <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase border ${
                item.type === 'INGREDIENT' 
                ? 'bg-amber-50 text-amber-600 border-amber-100' 
                : 'bg-indigo-50 text-indigo-600 border-indigo-100'
              }`}>
                {item.type}
              </span>
            </td>

            {/* --- FIX 2: PICK THE UNIT --- */}
            <td className="px-6 py-4 text-right font-mono text-sm font-bold">
              {item.qtyBought} <span className="text-[10px] text-slate-400">
                {item.ingredientUnit || item.operationalUnit || ""}
              </span>
            </td>

            <td className="px-6 py-4 text-right">
              <span className="font-black text-slate-900">
                Rp {Math.round(item.totalCost).toLocaleString()}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);