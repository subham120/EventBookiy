import { Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-[#D8BC83]/20 bg-[#111C32] text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-[#D8BC83]" style={{ fontFamily: "Playfair Display, serif" }}>
              <img src="/logo.png" alt="EventBookiy" className="h-6 w-auto" /> EventBookiy
            </Link>
            <p className="mt-2 max-w-xs text-sm text-gray-400">Find, book, and host events across India with ease.</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-medium text-[#D8BC83]">Explore</p>
            <div className="flex flex-col gap-1.5">
              <Link to="/" className="hover:text-[#D8BC83]">Home</Link>
              <Link to="/events" className="hover:text-[#D8BC83]">Events</Link>
              <Link to="/dashboard" className="hover:text-[#D8BC83]">Dashboard</Link>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-medium text-[#D8BC83]">Contact</p>
            <p className="flex items-center gap-2 text-gray-400"><Mail size={14} className="text-[#D8BC83]" /> eventbookiy@gmail.com</p>
            <p className="flex items-center gap-2 text-gray-400"><MapPin size={14} className="text-[#D8BC83]" /> All India</p>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#D8BC83]/15 pt-5 text-xs text-gray-400 sm:flex-row">
          <p>© {new Date().getFullYear()} EventBookiy. All rights reserved.</p>
          <p>Prices in INR (₹)</p>
        </div>
      </div>
    </footer>
  );
}
