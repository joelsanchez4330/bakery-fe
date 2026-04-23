import { useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Format path to Title (e.g. /ingredients -> Ingredients)
  const pageTitle = location.pathname === "/" 
    ? "Dashboard Overview" 
    : location.pathname.substring(1).charAt(0).toUpperCase() + location.pathname.slice(2);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <h1 className="text-xl font-semibold text-slate-800">{pageTitle}</h1>
      
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900">{user.username || "Admin"}</p>
          <p className="text-xs text-slate-500 capitalize">{user.role || "User"}</p>
        </div>
        <div className="h-10 w-10 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700 font-bold">
          {user.username?.charAt(0).toUpperCase() || "A"}
        </div>
      </div>
    </header>
  );
}