import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";

const cls = "w-full rounded-lg border border-[#E6DFD1] px-3 py-2 text-sm focus:border-[#D8BC83] focus:outline-none";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "attendee" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api("/auth/register", "POST", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/events");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-3 rounded-xl border border-[#E6DFD1] bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Register</h2>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <input placeholder="Name" required className={cls} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="email" placeholder="Email" required className={cls} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" required className={cls} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select value={form.role} className={cls} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="attendee">Attendee</option>
          <option value="organizer">Organizer</option>
        </select>
        <button className="w-full rounded-lg bg-[#D8BC83] py-2 text-sm font-medium text-[#111C32] hover:brightness-95 cursor-pointer">Register</button>
        <p className="text-center text-sm text-[#777777]">Have an account? <Link to="/login" className="font-medium text-[#33343A] underline">Login</Link></p>
      </form>
    </div>
  );
}
