// 1. Define the interface for clear data structure
interface CartItem {
  productId: number;
  name: string;
  qty: number;
  priceItems: number;
}

interface TransactionCartProps {
  items: CartItem[];
  onRemove: (productId: number) => void;
  onCheckout: () => void;
  total: number;
}

export const TransactionCart = ({ items, onRemove, onCheckout, total }: TransactionCartProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-white">
        <h3 className="text-lg font-bold text-slate-800">Current Order</h3>
      </div>
      
      {/* Cart Items List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-400">
            <p className="italic">Cart is empty</p>
          </div>
        ) : (
          items.map((item) => (
            <div 
              key={item.productId} 
              className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 group transition-all"
            >
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-800 text-sm truncate">{item.name}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {item.qty} x Rp {(item.priceItems || 0).toLocaleString()}
                </p>
              </div>
              
              <div className="flex items-center gap-4 ml-4">
                <span className="font-bold text-slate-700 whitespace-nowrap">
                  Rp {((item.qty || 0) * (item.priceItems || 0)).toLocaleString()}
                </span>
                
                <button 
                  onClick={() => onRemove(item.productId)}
                  className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove item"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
  
      {/* Footer / Summary */}
      <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-medium">Subtotal</span>
          <span className="text-xl font-black text-slate-900">
            Rp {(total || 0).toLocaleString()}
          </span>
        </div>
        
        <button
          disabled={items.length === 0}
          onClick={onCheckout}
          className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-amber-200 hover:bg-amber-700 active:transform active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          Complete Payment
        </button>
      </div>
    </div>
  );
};