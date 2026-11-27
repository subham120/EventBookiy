import { ArrowRight, Calendar, ShieldCheck, Ticket } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  [Ticket, "Easy Ticket Booking", "Book seats in seconds with clear prices in rupees.", "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"],
  [Calendar, "Events Across India", "Music shows, tech talks, and festivals in top Indian cities.", "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80"],
  [ShieldCheck, "Host Your Own Event", "Create, edit, and manage your events from one place.", "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"],
];

const steps = [
  ["1. Pick an Event", "Search events by name or city across India."],
  ["2. Book Your Ticket", "Choose your seats and pay in rupees."],
  ["3. Join & Enjoy", "See all your booked tickets in your dashboard."],
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:space-y-16 sm:px-6 sm:py-16">
      <section className="flex flex-col items-center text-center">
        <span className="mb-3 text-xs font-semibold tracking-widest text-[#D8BC83]">EVENTS ACROSS INDIA</span>
        <h1 className="max-w-2xl text-3xl font-semibold sm:text-5xl">Find and Book Events Easily</h1>
        <p className="mt-4 max-w-md text-[#777777]">Browse events across India, book your tickets in seconds, or host your own.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/events" className="flex items-center gap-2 rounded-lg bg-[#D8BC83] px-5 py-2.5 text-sm font-medium text-[#111C32] hover:brightness-95">
            Browse Events <ArrowRight size={16} />
          </Link>
          <Link to="/login" className="rounded-lg border border-[#E6DFD1] bg-white px-5 py-2.5 text-sm font-medium hover:bg-gray-50">
            Login
          </Link>
        </div>
      </section>

      <section className="space-y-10">
        {features.map(([Icon, title, desc, img], i) => (
          <div key={title} className={`flex flex-col items-center gap-8 rounded-xl border border-[#E6DFD1] bg-white p-6 shadow-sm md:flex-row ${i % 2 ? "md:flex-row-reverse" : ""}`}>
            <img src={img} alt={title} className="h-56 w-full rounded-lg bg-[#111C32] object-cover md:w-1/2" />
            <div className="md:w-1/2">
              <div className="mb-3 inline-flex rounded-lg bg-[#111C32] p-2.5 text-[#D8BC83]"><Icon size={20} /></div>
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[#777777]">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-5 text-center text-2xl font-semibold">How It Works</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-[#E6DFD1] bg-white p-5 shadow-sm">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-[#777777]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center justify-between gap-4 rounded-xl bg-[#111C32] p-6 text-center text-white sm:flex-row sm:p-8 sm:text-left">
        <div>
          <h2 className="text-2xl font-semibold text-[#D8BC83]">Ready to get started?</h2>
          <p className="mt-1 text-sm text-gray-300">Explore upcoming events or create an organizer account today.</p>
        </div>
        <Link to="/register" className="rounded-lg bg-[#D8BC83] px-5 py-2.5 text-sm font-medium text-[#111C32] hover:brightness-95">
          Create Account
        </Link>
      </section>
    </div>
  );
}
