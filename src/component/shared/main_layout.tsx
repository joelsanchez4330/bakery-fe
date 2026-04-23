import { Outlet, Navigate } from "react-router-dom";
import Sidebar from "./sidebar";
import Navbar from "./navbar";

export default function MainLayout() {
  const token = localStorage.getItem("token");

  // If no token, redirect to login automatically
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-8">
          {/* This is where your Dashboard, Ingredients, etc. will render */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}