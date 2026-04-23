import { Package, AlertTriangle, Coins } from "lucide-react";

interface Props {
  totalValue: number;
  lowStockCount: number;
  totalItems: number;
}

export const StockSummaryCards = ({ totalValue, lowStockCount, totalItems }: Props) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><Coins size={24} /></div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase">Total Asset Value</p>
        <p className="text-xl font-black text-slate-800">Rp {totalValue.toLocaleString()}</p>
      </div>
    </div>
    
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className="p-3 bg-red-50 text-red-600 rounded-xl"><AlertTriangle size={24} /></div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase">Critical Stock</p>
        <p className="text-xl font-black text-slate-800">{lowStockCount} Items</p>
      </div>
    </div>

    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Package size={24} /></div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase">Unique SKUs</p>
        <p className="text-xl font-black text-slate-800">{totalItems} Varieties</p>
      </div>
    </div>
  </div>
);