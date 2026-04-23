import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./component/shared/main_layout";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Ingredients from "./pages/ingredients"; 
import OperationalPage from "./pages/operational"; 
import Products from "./pages/product";
import RestockPage from "./pages/restock";
import Transactions from "./pages/transaction";
import Profile from "./pages/profile";

// Temporary placeholders for remaining pages
// const Placeholder = ({ name }: { name: string }) => (
//   <div className="p-4 bg-white rounded-lg border border-slate-200">
//     <h2 className="text-xl font-bold">Building {name} Page...</h2>
//   </div>
// );

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* The Layout wraps all private pages */}
        <Route path="/" element={<MainLayout />}>
          {/* CORRECTED LINE: index is a prop of Route */}
          <Route index element={<Dashboard />} /> 
          <Route path="ingredients" element={<Ingredients />} />
          <Route path="operational" element={<OperationalPage />} />
          <Route path="products" element={<Products />} />
          <Route path="restock" element={<RestockPage />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="profile" element={<Profile />} />

          {/* Fallback for any unknown routes inside the app */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;