import { useEffect, useState } from "react";
import { productService, type Product } from "../api/product";
import { Search, Layers } from "lucide-react";
import { ProductTable } from "../component/product/table";
import { ProductModal } from "../component/product/modal";
import { RecipeManager } from "../component/product/recipe/recipe_manager";
import { OpsManager } from "../component/product/ops/ops_manager";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState({ open: false, data: null as Product | null });
  
  // States for sub-managers
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeManager, setActiveManager] = useState<"RECIPE" | "OPS" | null>(null);

  const loadData = async () => {
    const data = await productService.getAll();
    setProducts(data);
  };

  useEffect(() => { loadData(); }, []);

  const handleSave = async (form: any) => {
    try {
      // Map the form data to match the backend expectations
      const payload = {
        name: form.name,
        title: form.title,
        category: form.category,
        sellingPrice: Number(form.sellingPrice) // Critical fix
      };
  
      if (modal.data) {
        await productService.update(modal.data.id, payload);
      } else {
        await productService.create(payload);
      }
      
      setModal({ open: false, data: null });
      loadData(); // Refresh the list
    } catch (err) {
      console.error("Failed to save product:", err);
      alert("Check your console. The server rejected the names or values.");
    }
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-100 text-slate-600 rounded-xl"><Layers size={24} /></div>
          <div>
            <h1 className="text-xl font-black text-slate-800">Menu Catalog</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-tight">Manage your bakery items & cost structures</p>
          </div>
        </div>
        <button 
          onClick={() => setModal({ open: true, data: null })}
          className="w-full md:w-auto px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 shadow-lg transition-all"
        >
          Add New Product
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          placeholder="Search products..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-amber-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <ProductTable 
        data={filtered}
        onEdit={(p) => setModal({ open: true, data: p })}
        onDelete={async (id) => { if(confirm("Delete product?")) { await productService.delete(id); loadData(); }}}
        onManageRecipe={(p) => { setSelectedProduct(p); setActiveManager("RECIPE"); }}
        onManageOps={(p) => { setSelectedProduct(p); setActiveManager("OPS"); }}
      />

      <ProductModal 
        isOpen={modal.open}
        onClose={() => setModal({ open: false, data: null })}
        onSubmit={handleSave}
        initialData={modal.data}
      />

      {/* PLACEHOLDERS FOR MANAGERS - WE BUILD THESE NEXT */}
      {activeManager === "RECIPE" && selectedProduct && (
        <RecipeManager 
          product={selectedProduct} 
          onClose={() => { setActiveManager(null); loadData(); }} 
        />
      )}

      {activeManager === "OPS" && selectedProduct && (
        <OpsManager 
          product={selectedProduct} 
          onClose={() => { setActiveManager(null); loadData(); }} 
        />
      )}
    </div>
  );
}