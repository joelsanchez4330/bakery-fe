import { useEffect, useState } from "react";
import { restockApi, type RestockHistory } from "../api/restock";
import { Plus, History } from "lucide-react";
import { RestockTable } from "../component/restock/table"; // Ensure this matches your folder name (component vs components)
import { RestockModal } from "../component/restock/modal";

export default function RestockPage() {
  const [history, setHistory] = useState<RestockHistory[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const data = await restockApi.getHistory();
      setHistory(data);
    } catch (err) {
      console.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  // UPDATED LOGIC: Handles the mapping between Modal and API
  const handleRestock = async (formData: any) => {
    try {
      const payload = {
        type: formData.type,
        // Mapping generic 'id' from Modal to the specific field backend needs
        ingredientId: formData.type === 'INGREDIENT' ? formData.id : undefined,
        operationalId: formData.type === 'OPERATIONAL' ? formData.id : undefined,
        qtyBought: formData.qty,
        totalCost: formData.totalPrice,
      };

      await restockApi.create(payload);
      setIsModalOpen(false);
      loadData(); 
    } catch (err) {
      alert("Restock failed. Check console/logs.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Keeping your nice header UI */}
      <div className="flex justify-between items-center bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-900 text-white rounded-lg">
            <History size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Expense History</h2>
            <p className="text-sm text-slate-500">Log ingredient restocks and utility payments here.</p>
          </div>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
        >
          <Plus size={20} /> Add New Entry
        </button>
      </div>

      {loading ? (
        <div className="p-10 text-center text-slate-400 italic">Fetching logs...</div>
      ) : (
        <RestockTable data={history} />
      )}

      <RestockModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleRestock} 
      />
    </div>
  );
}