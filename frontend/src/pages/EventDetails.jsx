import { Calendar, MapPin, Ticket } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    api(`/events/${id}`).then(setEvent);
  }, [id]);

  const book = async () => {
    if (!localStorage.getItem("token")) return navigate("/login");
    await api("/bookings", "POST", { eventId: id, quantity });
    navigate("/dashboard");
  };

  if (!event) return <p className="p-8 text-center text-[#777777]">Loading...</p>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="rounded-xl border border-[#E6DFD1] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex h-48 items-center justify-center rounded-lg bg-[#111C32] text-[#D8BC83] sm:h-60">
          {event.image ? <img src={event.image} alt={event.title} className="h-full w-full rounded-lg object-cover" /> : <Calendar size={40} />}
        </div>
        <h1 className="text-2xl font-semibold">{event.title}</h1>
        <p className="mt-2 text-sm text-[#777777]">{event.description}</p>
        <div className="mt-4 space-y-1 text-sm text-[#777777]">
          <p className="flex items-center gap-2"><Calendar size={15} /> {new Date(event.date).toLocaleDateString()}</p>
          <p className="flex items-center gap-2"><MapPin size={15} /> {event.location}</p>
          <p>Organizer: {event.organizer?.name}</p>
        </div>
        <div className="mt-6 flex flex-col gap-4 border-t border-[#E6DFD1] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <input type="number" min={1} max={event.capacity} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-20 rounded-lg border border-[#E6DFD1] px-3 py-1.5 text-sm focus:border-[#D8BC83] focus:outline-none" />
            <span className="font-semibold">Total: ₹{event.price * quantity}</span>
          </div>
          <button onClick={book} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D8BC83] px-4 py-2 text-sm font-medium text-[#111C32] hover:brightness-95 cursor-pointer sm:w-auto">
            <Ticket size={16} /> Buy Ticket
          </button>
        </div>
      </div>
    </div>
  );
}
