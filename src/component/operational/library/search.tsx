import { Search } from "lucide-react";

export const OpLibrarySearch = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => (
  <div className="relative w-full max-w-md">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
    <input 
      placeholder="Search utility rates (Gas, Water...)"
      className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-indigo-500 shadow-sm transition-all"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);