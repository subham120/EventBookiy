import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import EventCard from "../components/EventCard";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    api("/events").then(setEvents);
  }, []);

  const list = events.filter((e) => `${e.title} ${e.location}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="mb-6 flex items-center gap-2 rounded-lg border border-[#E6DFD1] bg-white px-3 py-2 focus-within:border-[#D8BC83]">
        <Search size={18} className="text-[#777777]" />
        <input placeholder="Search events..." value={q} onChange={(e) => setQ(e.target.value)} className="w-full text-sm outline-none" />
      </div>
      {!list.length ? (
        <p className="py-12 text-center text-sm text-[#777777]">No events found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((e) => (
            <EventCard key={e._id} event={e}>
              <Link to={`/events/${e._id}`} className="rounded-lg bg-[#D8BC83] px-3 py-1.5 text-sm font-medium text-[#111C32] hover:brightness-95">View Details</Link>
            </EventCard>
          ))}
        </div>
      )}
    </div>
  );
}
