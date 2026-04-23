import { TrendingUp, DollarSign } from "lucide-react";

interface Props {
  totalOpEx: number;
  highestCostName: string;
}

export const OpSummaryCards = ({ totalOpEx, highestCostName }: Props) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
    <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl flex items-center gap-4">
      <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-xl border border-indigo-500/30">
        <DollarSign size={24} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Consumption Cost</p>
        <p className="text-2xl font-black text-indigo-400">Rp {totalOpEx.toLocaleString()}</p>
      </div>
    </div>
    
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
        <TrendingUp size={24} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Main Cost Driver</p>
        <p className="text-2xl font-black text-slate-800">{highestCostName || "N/A"}</p>
      </div>
    </div>
  </div>
);