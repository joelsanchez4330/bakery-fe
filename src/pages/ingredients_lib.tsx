import { useEffect, useState } from "react";
import { ingredientService, type Ingredient } from "../api/ingredients";
import { Plus, Book } from "lucide-react";
import { LibrarySearch } from "../component/ingredients/library/search";
import { LibraryTable } from "../component/ingredients/library/table";
import { IngredientLibraryModal } from "../component/ingredients/library/modal";

export default function IngredientLibrary() {
  const [items, setItems] = useState<Ingredient[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState({ open: false, data: null as Ingredient | null });

  const load = async () => {
    const data = await ingredientService.getAll();
    setItems(data);
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (form: any) => {
    try {
      if (modal.data) {
        // For updates, we send the form as is
        await ingredientService.update(modal.data.id, form);
      } else {
        // ✅ THE FIX: Remove 'buyingPrice: 0' so the modal value survives!
        await ingredientService.create({ 
          ...form, 
          currentQty: 0 
        });
      }
      setModal({ open: false, data: null });
      load();
    } catch (error) {
      console.error("Save failed:", error);
      alert("Could not save ingredient.");
    }
  };

  const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-center gap-4">
        <div className="p-3 bg-amber-500 text-white rounded-lg">
          <Book size={20} />
        </div>
        <div>
          <h3 className="font-bold text-amber-900 text-sm">Ingredient Master Library</h3>
          <p className="text-amber-700 text-xs">Manage the definitions of ingredients used in your recipes. Changes here affect all associated products.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <LibrarySearch value={search} onChange={setSearch} />
        <button 
          onClick={() => setModal({ open: true, data: null })}
          className="flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-all"
        >
          <Plus size={20} /> Register New
        </button>
      </div>

      <LibraryTable 
        data={filtered} 
        onEdit={(item) => setModal({ open: true, data: item })}
        onDelete={async (id) => { if(confirm("Delete this definition?")) { await ingredientService.delete(id); load(); }}}
      />

      <IngredientLibraryModal
        isOpen={modal.open} 
        onClose={() => setModal({ open: false, data: null })}
        onSubmit={handleSave}
        initialData={modal.data}
      />
    </div>
  );
}