import { useState } from "react";
import IngredientLibrary from "./ingredients_lib";
import LiveStockCondition from "./ingredients_live";

export default function Ingredients() {
  const [view, setView] = useState<"library" | "live">("library");

  return (
    <div className="space-y-6">
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setView("library")}
          className={`px-6 py-3 font-bold text-sm transition-all ${
            view === "library" ? "border-b-2 border-amber-600 text-amber-600" : "text-slate-500"
          }`}
        >
          Ingredient Library
        </button>
        <button
          onClick={() => setView("live")}
          className={`px-6 py-3 font-bold text-sm transition-all ${
            view === "live" ? "border-b-2 border-amber-600 text-amber-600" : "text-slate-500"
          }`}
        >
          Live Stock Condition
        </button>
      </div>

      {view === "library" ? <IngredientLibrary /> : <LiveStockCondition />}
    </div>
  );
}