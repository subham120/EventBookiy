import { Calendar, MapPin } from "lucide-react";

export default function EventCard({ event: e, sub, children }) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-[#E6DFD1] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="mb-3 flex h-40 items-center justify-center rounded-lg bg-[#111C32] text-[#D8BC83]">
          {e.image ? <img src={e.image} alt={e.title} className="h-full w-full rounded-lg object-cover" /> : <Calendar size={32} />}
        </div>
        <h3 className="text-lg font-semibold">{e.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-[#777777]"><Calendar size={14} /> {new Date(e.date).toLocaleDateString()}</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-[#777777]"><MapPin size={14} /> {e.location}</p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[#E6DFD1] pt-3">
        <span className="font-semibold">₹{e.price} {sub && <span className="text-xs font-normal text-[#777777]">· {sub}</span>}</span>
        {children}
      </div>
    </div>
  );
}
