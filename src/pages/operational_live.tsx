import { useEffect, useState } from "react";
import { operationalApi, type Operational } from "../api/operational";
import { OpSummaryCards } from "../component/operational/live/cards";
import { OpLiveTable } from "../component/operational/live/table";

export default function OperationalLive() {
  const [data, setData] = useState<Operational[]>([]);

  useEffect(() => {
    operationalApi.getAll().then(setData);
  }, []);

  // For now, these are placeholder calculations until we link the sales data
  const totalOpEx = 0; 
  const mainDriver = data.length > 0 ? data[0].name : "None";

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800">Operational Live Feed</h2>
        <p className="text-sm text-slate-500">Real-time tracking of utility costs incurred via product sales.</p>
      </div>
      
      <OpSummaryCards 
        totalOpEx={totalOpEx} 
        highestCostName={mainDriver} 
      />
      
      <OpLiveTable data={data} />
      
      <div className="mt-6 p-4 bg-slate-100 rounded-xl text-xs text-slate-500 italic text-center border border-dashed border-slate-300">
        Note: Consumption data is derived from product recipes multiplied by total units sold.
      </div>
    </div>
  );
}