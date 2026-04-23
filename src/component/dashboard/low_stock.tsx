import { type LowStockItem } from "../../api/dashboard";

export const LowStockList = ({ items }: { items: LowStockItem[] }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full">
    <h3 className="text-lg font-bold text-slate-800 mb-4">Low Stock Alerts</h3>
    <div className="space-y-3">
      {items.length > 0 ? items.map(item => (
        <div key={item.id} className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-lg border border-transparent hover:border-red-100 transition-colors">
          <span className="text-slate-700 font-medium">{item.name}</span>
          <span className="font-mono font-bold text-red-600">{item.currentQty} {item.unit}</span>
        </div>
      )) : (
        <p className="text-slate-400 text-center py-4 italic">Stock levels are healthy 🥖</p>
      )}
    </div>
  </div>
);