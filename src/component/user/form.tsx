import { useState } from "react";
import { type User } from "../../api/user";

interface Props {
  user: User;
  onUpdate: (data: any) => Promise<void>;
}

export const UserForm = ({ user, onUpdate }: Props) => {
  const [formData, setFormData] = useState({
    username: user.username,
    password: "", // Keep empty unless changing
    role: user.role
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await onUpdate(formData);
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      setStatus("idle");
      alert("Update failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Username</label>
          <input 
            className="w-full border border-slate-200 rounded-xl p-3 outline-amber-500 shadow-sm"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Account Role</label>
          <select 
            disabled 
            className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 text-slate-500 cursor-not-allowed"
            value={formData.role}
          >
            <option value="admin">Administrator</option>
            <option value="staff">Staff</option>
          </select>
          <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold ml-1">Role cannot be changed by user</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
        <input 
          type="password"
          placeholder="Leave blank to keep current password"
          className="w-full border border-slate-200 rounded-xl p-3 outline-amber-500 shadow-sm"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <p className="text-sm text-slate-500 italic">
          Account created: {new Date(user.createdAt || "").toLocaleDateString()}
        </p>
        <button 
          type="submit"
          disabled={status === "loading"}
          className={`px-8 py-3 rounded-xl font-bold text-white transition-all ${
            status === "success" ? "bg-emerald-500" : "bg-slate-900 hover:bg-slate-800 shadow-lg shadow-slate-200"
          }`}
        >
          {status === "loading" ? "Saving..." : status === "success" ? "Profile Updated!" : "Update Account"}
        </button>
      </div>
    </form>
  );
};