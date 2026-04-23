import { type Operational } from "../../../api/operational";

export const OpLiveTable = ({ data }: { data: Operational[] }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Utility Item</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Units Consumed</th>
          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Total Expense</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item) => {
          // Placeholder usage logic (we'll replace this with real transaction math later)
          const usage = 0; 
          const totalCost = usage * item.price;

          return (
            <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4">
                <span className="font-bold text-slate-800">{item.name}</span>
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 rounded-md text-[10px] font-black uppercase bg-indigo-50 text-indigo-600 border border-indigo-100">
                  Active Tracking
                </span>
              </td>
              <td className="px-6 py-4 text-right font-mono font-bold text-slate-700">
                {usage.toLocaleString()} <span className="text-[10px] text-slate-400 uppercase">{item.unit}</span>
              </td>
              <td className="px-6 py-4 text-right font-black text-slate-900">
                Rp {totalCost.toLocaleString()}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);