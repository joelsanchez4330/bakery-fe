import { userApi, type User } from "../api/user";
import { UserForm } from "../component/user/form";
import { User as UserIcon, ShieldCheck } from "lucide-react";

export default function Profile() {
  // Pull current user from storage
  const savedUser = JSON.parse(localStorage.getItem("user") || "{}") as User;

  const handleUpdate = async (formData: any) => {
    // We only send the password if the user actually typed one
    const payload = { ...formData };
    if (!payload.password) delete payload.password;

    await userApi.update(savedUser.id, payload);
    
    // Update localStorage so the Navbar reflects the new username
    localStorage.setItem("user", JSON.stringify({ ...savedUser, username: formData.username }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100">
          <div className="h-20 w-20 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 border border-amber-200 shadow-inner">
            <UserIcon size={40} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Admin Profile</h1>
            <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mt-1 w-fit">
              <ShieldCheck size={14} />
              <span className="text-xs font-bold uppercase">Verified System {savedUser.role}</span>
            </div>
          </div>
        </div>

        <UserForm user={savedUser} onUpdate={handleUpdate} />
      </div>

      {/* Security Tip Card */}
      <div className="bg-indigo-900 p-6 rounded-2xl text-indigo-100 flex items-center justify-between">
        <div className="space-y-1">
          <p className="font-bold">Security Tip</p>
          <p className="text-sm text-indigo-300">Always use a strong password and logout when using public devices.</p>
        </div>
        <button 
          onClick={() => userApi.logout()}
          className="px-4 py-2 bg-indigo-800 hover:bg-indigo-700 rounded-lg text-sm font-bold transition-colors"
        >
          Force Logout
        </button>
      </div>
    </div>
  );
}