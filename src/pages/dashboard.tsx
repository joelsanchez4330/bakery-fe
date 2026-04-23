import { useEffect, useState } from 'react';
// Correcting the import to match your file
import { dashboardService, type DashboardStats } from '../api/dashboard';
import { DollarSign, ShoppingCart, TrendingUp, BarChart3 } from 'lucide-react';
import { StatCard } from '../component/dashboard/stats_card';
import { LowStockList } from '../component/dashboard/low_stock';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await dashboardService.getStats();
        setStats(data);
      } catch (error) {
        console.error("Dashboard Load Error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <div className="p-8 animate-pulse text-slate-400">Loading metrics...</div>;
  if (!stats) return <div className="p-8 text-red-500">Could not connect to dashboard service.</div>;

  return (
    <div className="space-y-6">
      {/* 1. Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
            title="Total Revenue" 
            value={`Rp ${stats.revenue.toLocaleString()}`} 
            icon={<DollarSign size={20} />} 
            color="bg-emerald-50 text-emerald-600" 
        />
        <StatCard 
            title="Gross Profit" 
            value={`Rp ${stats.grossProfit.toLocaleString()}`} 
            icon={<TrendingUp size={20} />} 
            color="bg-blue-50 text-blue-600" 
        />
        <StatCard 
            title="Margin" 
            value={`${stats.marginPercentage.toFixed(1)}%`} 
            icon={<BarChart3 size={20} />} 
            color="bg-purple-50 text-purple-600" 
        />
        <StatCard 
            title="Orders" 
            value={stats.orderCount.toString()} 
            icon={<ShoppingCart size={20} />} 
            color="bg-amber-50 text-amber-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 2. COGS & Inventory Asset */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Inventory Financials</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 font-bold uppercase">Ingredient COGS</p>
                <p className="text-xl font-bold">Rp {stats.ingredientCogs.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 font-bold uppercase">Operational COGS</p>
                <p className="text-xl font-bold">Rp {stats.operationalCogs.toLocaleString()}</p>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 flex justify-between items-center">
            <span className="text-slate-600 font-medium">Total Inventory Asset Value</span>
            <span className="text-2xl font-bold text-emerald-600 font-mono">Rp {stats.inventoryValue.toLocaleString()}</span>
          </div>
        </div>

        {/* 3. Low Stock Component */}
        <LowStockList items={stats.lowStockItems} />
      </div>

      {/* 4. Top Selling Products */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Top 5 Best Sellers</h3>
        <div className="flex flex-wrap gap-4">
          {stats.topProducts.map((p, i) => (
            <div key={i} className="flex-1 min-w-[150px] p-4 bg-slate-50 rounded-lg border border-slate-100">
              <p className="text-xs font-bold text-amber-600">RANK #{i+1}</p>
              <p className="font-bold text-slate-800 truncate">{p.name}</p>
              <p className="text-sm text-slate-500">{p.totalSold} Units Sold</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}