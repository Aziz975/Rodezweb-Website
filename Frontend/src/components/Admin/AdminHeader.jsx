import { NavLink, useNavigate } from "react-router-dom";
import { LogOut, BookOpen, Briefcase, House, Mail } from "lucide-react";
import { authApi } from "../../lib/api";

// Shared header for every admin page: title, section tabs and logout.
const tabs = [
  { to: "/admin/home", label: "Home Page", icon: House },
  { to: "/admin/dashboard", label: "Blogs", icon: BookOpen },
  { to: "/admin/careers", label: "Careers", icon: Briefcase },
  { to: "/admin/messages", label: "Messages", icon: Mail },
];

export default function AdminHeader({ title = "Admin Dashboard" }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to log out?")) return;
    try {
      await authApi.logout();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      navigate("/admin", { replace: true });
    }
  };

  return (
    <header className="border-b border-white/10 bg-[#12181a]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8">
        <div>
          <p className="text-sm font-bold tracking-[0.2em] text-[#e8eeee]">RODEZ WEB TECHNOLOGIES</p>
          <h1 className="mt-1 text-xl font-bold text-white">{title}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <nav aria-label="Admin sections" className="flex flex-wrap rounded-xl border border-white/10 bg-[#0b0f10] p-1">
            {tabs.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-white text-[#111516]" : "text-[#b8c2c3] hover:text-white"
                  }`
                }
              >
                <Icon size={16} /> {label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl bg-[white] px-4 py-2.5 text-sm font-semibold text-[#111516] transition hover:bg-[#e8eeee]"
          >
            <LogOut size={17} /> Logout
          </button>
        </div>
      </div>
    </header>
  );
}
