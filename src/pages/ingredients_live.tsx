import { useEffect, useState } from "react";
import { ingredientService, type Ingredient } from "../api/ingredients";
import { StockSummaryCards } from "../component/ingredients/live/cards";
import { LiveStockTable } from "../component/ingredients/live/table";

export default function LiveStockCondition() {
  const [items, setItems] = useState<Ingredient[]>([]);

  useEffect(() => {
    ingredientService.getAll().then(setItems);
  }, []);

  const totalValue = items.reduce((sum, i) => sum + (i.currentQty * i.buyingPrice), 0);
  const lowStock = items.filter(i => i.currentQty < 1000).length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
      <StockSummaryCards 
        totalValue={totalValue} 
        lowStockCount={lowStock} 
        totalItems={items.length} 
      />
      <LiveStockTable data={items} />
    </div>
  );
}