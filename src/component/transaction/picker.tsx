import { type Product } from "../../api/product";

export const ProductPicker = ({ products, onAdd }: { products: Product[], onAdd: (p: Product) => void }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
    {products.map(product => (
      <button
        key={product.id}
        onClick={() => onAdd(product)}
        className="p-4 bg-white border border-slate-200 rounded-xl text-left hover:border-amber-500 hover:shadow-md transition-all group"
      >
        <p className="text-xs text-slate-400 font-bold uppercase">{product.category}</p>
        <p className="font-bold text-slate-800 group-hover:text-amber-600 truncate">{product.name}</p>
        <p className="text-sm font-mono text-slate-600 mt-1">Rp {product.sellingPrice.toLocaleString()}</p>
      </button>
    ))}
  </div>
);