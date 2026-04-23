import { useEffect, useState } from "react";
import { operationalApi, type Operational } from "../api/operational";
import { Settings } from "lucide-react";
import { OpLibrarySearch } from "../component/operational/library/search";
import { OpLibraryTable } from "../component/operational/library/table";
import { OpLibraryModal } from "../component/operational/library/modal";

export default function OperationalLibrary() {
  const [data, setData] = useState<Operational[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState({ open: false, data: null as Operational | null });

  const load = async () => {
    const result = await operationalApi.getAll();
    setData(result);
  };

  useEffect(() => { load(); }, []);

  const handleAction = async (form: any) => {
    if (modal.data) await operationalApi.update(modal.data.id, form);
    else await operationalApi.create(form);
    setModal({ open: false, data: null });
    load();
  };

  const filtered = data.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-center gap-4">
        <div className="p-3 bg-indigo-600 text-white rounded-lg"><Settings size={20} /></div>
        <div>
          <h3 className="font-bold text-indigo-900 text-sm">Operational Cost Definitions</h3>
          <p className="text-indigo-700 text-xs">Set your fixed rates for utilities. These rates are used to calculate the overhead cost for every product sold.</p>
        </div>
      </div>

      <div className="flex justify-between gap-4">
        <OpLibrarySearch value={search} onChange={setSearch} />
        <button 
          onClick={() => setModal({ open: true, data: null })}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
        >
          Register Rate
        </button>
      </div>

      <OpLibraryTable 
        data={filtered} 
        onEdit={(item) => setModal({ open: true, data: item })}
        onDelete={async (id) => { if(confirm("Remove rate definition?")) { await operationalApi.delete(id); load(); }}}
      />

      <OpLibraryModal 
        isOpen={modal.open} 
        onClose={() => setModal({ open: false, data: null })}
        onSubmit={handleAction}
        initialData={modal.data}
      />
    </div>
  );
}