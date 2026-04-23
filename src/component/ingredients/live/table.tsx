import { type Ingredient } from "../../../api/ingredients";

export const LiveStockTable = ({ data }: { data: Ingredient[] }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Ingredient</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Condition</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Qty in Stock</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Avg. Cost</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item) => {
          const isEmpty = item.currentQty <= 0;
          const isLow = item.currentQty > 0 && item.currentQty < 10; // Change 10 to your preference
          return (
            <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 font-bold text-slate-800">{item.name}</td>
              <td className="px-6 py-4">
              <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase border ${
                isEmpty 
                  ? 'bg-red-100 text-red-700 border-red-200' // Out of Stock
                  : isLow 
                    ? 'bg-amber-50 text-amber-600 border-amber-100' // Low Stock
                    : 'bg-emerald-50 text-emerald-600 border-emerald-100' // Stable
              }`}>
                {isEmpty ? 'Out of Stock' : isLow ? 'Low Stock' : 'Stable'}
              </span>
              </td>
              <td className="px-6 py-4 text-right font-mono font-bold text-slate-700">
                {item.currentQty.toLocaleString()} <span className="text-[10px] text-slate-400 uppercase">{item.unit}</span>
              </td>
              <td className="px-6 py-4 text-right text-slate-600 font-medium">
                Rp {item.buyingPrice.toLocaleString()}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);