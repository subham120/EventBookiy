import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import EventCard from "../components/EventCard";

const empty = { title: "", description: "", date: "", location: "", price: "", capacity: "", image: "" };
const fields = [["title", "Title"], ["location", "Location"], ["date", "Date", "date"], ["price", "Price (₹)", "number"], ["capacity", "Capacity", "number"], ["image", "Image URL"]];
const cls = "w-full rounded-lg border border-[#E6DFD1] px-3 py-2 text-sm focus:border-[#D8BC83] focus:outline-none";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (!user) return navigate("/login");
    if (user.role === "organizer") api("/events").then((d) => setItems(d.filter((e) => e.organizer?._id === user.id)));
    else api("/bookings/my").then(setItems);
  }, [user, navigate, refresh]);

  const submit = async (e) => {
    e.preventDefault();
    await api(editId ? `/events/${editId}` : "/events", editId ? "PUT" : "POST", form);
    setForm(empty);
    setEditId(null);
    setRefresh((r) => r + 1);
  };

  if (!user) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-semibold">{user.role === "organizer" ? "Manage Events" : "My Tickets"}</h1>
      {user.role === "organizer" ? (
        <div className="space-y-8">
          <form onSubmit={submit} className="grid gap-3 rounded-xl border border-[#E6DFD1] bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
            <h2 className="text-lg font-semibold sm:col-span-2 lg:col-span-3">{editId ? "Edit Event" : "Create Event"}</h2>
            {fields.map(([k, label, type = "text"]) => (
              <input key={k} type={type} placeholder={label} required={k !== "image"} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={cls} />
            ))}
            <textarea placeholder="Description" rows={2} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`${cls} sm:col-span-2 lg:col-span-3`} />
            <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
              <button className="rounded-lg bg-[#D8BC83] px-6 py-2 text-sm font-medium text-[#111C32] hover:brightness-95 cursor-pointer">{editId ? "Update" : "Create Event"}</button>
              {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }} className="rounded-lg border border-[#E6DFD1] px-4 py-2 text-sm cursor-pointer">Cancel</button>}
            </div>
          </form>
          {!items.length ? (
            <p className="py-12 text-center text-sm text-[#777777]">No events yet.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((e) => (
                <EventCard key={e._id} event={e} sub={`${e.capacity} seats`}>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditId(e._id); setForm({ ...e, date: e.date.slice(0, 10) }); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-lg border border-[#E6DFD1] p-2 hover:border-[#D8BC83] cursor-pointer"><Pencil size={15} /></button>
                    <button onClick={() => api(`/events/${e._id}`, "DELETE").then(() => setRefresh((r) => r + 1))} className="rounded-lg border border-[#E6DFD1] p-2 text-red-600 hover:bg-red-50 cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                </EventCard>
              ))}
            </div>
          )}
        </div>
      ) : !items.length ? (
        <p className="py-8 text-center text-sm text-[#777777]">No tickets yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((b) => (
            <div key={b._id} className="flex items-center justify-between rounded-xl border border-[#E6DFD1] bg-white p-4 shadow-sm">
              <div>
                <h3 className="font-semibold">{b.event?.title}</h3>
                <p className="text-sm text-[#777777]">Qty: {b.quantity} · Total: ₹{b.totalAmount}</p>
              </div>
              <span className="rounded-full bg-[#D8BC83] px-3 py-1 text-xs font-medium text-[#111C32]">{b.paymentStatus}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
