import { useState } from "react";
import OperationalLibrary from "./operational_lib"; // Building this next
import OperationalLive from "./operational_live";       // Placeholder for now

export default function OperationalPage() {
  const [view, setView] = useState<"library" | "live">("library");

  return (
    <div className="space-y-6">
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setView("library")}
          className={`px-6 py-3 font-bold text-sm transition-all ${
            view === "library" 
              ? "border-b-2 border-indigo-600 text-indigo-600" 
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          Master Utility Rates
        </button>
        <button
          onClick={() => setView("live")}
          className={`px-6 py-3 font-bold text-sm transition-all ${
            view === "live" 
              ? "border-b-2 border-indigo-600 text-indigo-600" 
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          Consumption Live Feed
        </button>
      </div>

      {view === "library" ? <OperationalLibrary /> : <OperationalLive />}
    </div>
  );
}