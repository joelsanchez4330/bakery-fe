import { useEffect, useState, useMemo } from "react";
import { productService, type Product } from "../api/product";
import { transactionApi, type TransactionResponse } from "../api/transaction";
import { ProductPicker } from "../component/transaction/picker";
import { TransactionCart } from "../component/transaction/cart";
import { TransactionHistoryTable } from "../component/transaction/history";

// Define local interface to match the Cart component exactly
interface CartItem {
  productId: number;
  name: string;
  qty: number;
  priceItems: number;
}

export default function Transactions() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [recentTransactions, setRecentTransactions] = useState<TransactionResponse[]>([]);

  // Load products on mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productService.getAll();
        setProducts(data);
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };
    loadProducts();
    loadHistory();
  }, []);

  // Filter products based on search
  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      // CRITICAL FIX: Match the key 'productId' used in your Cart component
      const exists = prev.find((item) => item.productId === product.id);
      
      if (exists) {
        return prev.map((item) =>
          item.productId === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      // CRITICAL FIX: Map 'basePrice' to 'priceItems' to prevent the undefined crash
      return [...prev, { 
        productId: product.id, 
        name: product.name, 
        qty: 1, 
        priceItems: product.sellingPrice
      }];
    });
  };

  const removeFromCart = (id: number) => {
    // Logic: If qty > 1, decrease qty. If 1, remove completely.
    setCart(prev => {
      const item = prev.find(i => i.productId === id);
      if (item && item.qty > 1) {
        return prev.map(i => i.productId === id ? { ...i, qty: i.qty - 1 } : i);
      }
      return prev.filter(i => i.productId !== id);
    });
  };

  const loadHistory = async () => {
    try {
      // 1. Correct the function name to match your API file
      const data = await transactionApi.getAll();
      
      // 2. Sort them so the newest transaction is at the top
      const sortedData = [...data].sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  
      setRecentTransactions(sortedData);
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  // Calculate total safely
  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.qty * (item.priceItems || 0)), 0);
  }, [cart]);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    if (!confirm("Confirm payment?")) return;
    
    try {
      const response = await transactionApi.create({
        gmv: total,
        paymentMethod: "CASH",
        statusPayment: "DONE", 
        items: cart
      });
      
      console.log("Check-out Response:", response); // DEBUG LOG
      
      alert("Sale Successful!");
      setCart([]);
      
      // Force a small delay or just await the fetch
      await loadHistory(); 
      console.log("History reloaded");
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Transaction failed.");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)]">
  {/* LEFT COLUMN (Selection + Table) */}
  <div className="flex-1 flex flex-col min-h-0 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
    
    {/* 1. PRODUCT SELECTION CARD */}
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm shrink-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-black text-slate-800">Select Products</h2>
        <div className="relative">
          <input 
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-4 pr-10 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 outline-none w-full md:w-64"
          />
        </div>
      </div>

      <div className="max-h-[400px] overflow-y-auto pr-2">
        {filteredProducts.length > 0 ? (
          <ProductPicker products={filteredProducts} onAdd={handleAddToCart} />
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-slate-400">
            <p>No products matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>

    {/* 2. TABULAR HISTORY (Directly below selection) */}
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-10">
      <div className="p-5 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-lg font-black text-slate-800">Recent Activity</h2>
      </div>
      <TransactionHistoryTable transactions={recentTransactions} />
    </div>
  </div>
  
  {/* RIGHT COLUMN: CART SUMMARY */}
  <div className="w-full lg:w-[400px] flex flex-col min-h-0 sticky top-0">
    <TransactionCart 
      items={cart} 
      onRemove={removeFromCart} 
      onCheckout={handleCheckout}
      total={total}
    />
  </div>
</div>
  );
}