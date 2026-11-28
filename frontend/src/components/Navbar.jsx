import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const cls = (p) => `transition ${pathname === p ? "text-[#D8BC83]" : "text-gray-300 hover:text-[#D8BC83]"}`;

  const logout = () => {
    localStorage.clear();
    setOpen(false);
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-[#D8BC83]/20 bg-[#111C32] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold tracking-wide text-[#D8BC83]" style={{ fontFamily: "Playfair Display, serif" }}>
          <img src="/logo.png" alt="EventBookiy" className="h-7 w-auto" /> EventBookiy
        </Link>
        <div className="hidden items-center gap-7 text-base font-medium md:flex">
          <Link to="/" className={cls("/")}>Home</Link>
          <Link to="/events" className={cls("/events")}>Events</Link>
          {user && <Link to="/dashboard" className={cls("/dashboard")}>Dashboard</Link>}
        </div>
        <div className="hidden items-center gap-4 text-base md:flex">
          {user ? (
            <button onClick={logout} className="flex items-center gap-1.5 rounded-lg bg-[#D8BC83] px-3.5 py-1.5 font-medium text-[#111C32] hover:brightness-95 cursor-pointer">
              <LogOut size={15} /> Logout
            </button>
          ) : (
            <>
              <Link to="/login" className={cls("/login")}>Login</Link>
              <Link to="/register" className="rounded-lg bg-[#D8BC83] px-3.5 py-1.5 font-medium text-[#111C32] hover:brightness-95">Register</Link>
            </>
          )}
        </div>
        <button onClick={() => setOpen(!open)} className="text-[#D8BC83] md:hidden cursor-pointer">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="flex flex-col gap-3 border-t border-[#D8BC83]/20 px-4 py-4 text-base md:hidden">
          <Link to="/" onClick={() => setOpen(false)} className={cls("/")}>Home</Link>
          <Link to="/events" onClick={() => setOpen(false)} className={cls("/events")}>Events</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} className={cls("/dashboard")}>Dashboard</Link>
              <button onClick={logout} className="flex items-center gap-1.5 text-left text-[#D8BC83] cursor-pointer"><LogOut size={15} /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className={cls("/login")}>Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="text-[#D8BC83]">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
