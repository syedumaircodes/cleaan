import { useState } from "react";
import { Phone, Menu, X, BrushCleaning } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const navLinks: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full px-6 py-5 md:px-12 relative select-none bg-black text-white font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO SECTION */}
        <a
          href="/"
          className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity"
        >
          <BrushCleaning className="w-6 h-6 stroke-off-white" />
          <span className="font-semibold text-xl tracking-tight font-sans text-white">
            Cleaan
          </span>
        </a>

        <div className="hidden lg:flex items-center  rounded-2xl px-6 py-3.5 gap-8">
          {navLinks.map((link) => {
            return (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-2 text-off-white font-medium text-sm transition-transform duration-200 hover:-translate-y-[1px] hover:text-white"
              >
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* RIGHT CALL-TO-ACTION SECTION */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="tel:270234567876"
            className="bg-off-white hover:bg-white text-black p-3 rounded-2xl transition-all duration-200 shadow-sm flex items-center justify-center hover:scale-105"
            aria-label="Call Us"
          >
            <Phone className="w-5 h-5 fill-current" />
          </a>
          {/* Phone Numbers Text */}
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold tracking-wider text-off-white/60 uppercase leading-none mb-1">
              Call Us
            </span>
            <a
              href="tel:270234567876"
              className="text-white font-bold text-sm md:text-base hover:underline transition-all leading-none"
            >
              (270) 234-567876
            </a>
          </div>
        </div>

        {/* MOBILE BURGER MENU BUTTON */}
        <div className="lg:hidden flex items-center gap-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white p-1.5 rounded-lg hover:bg-off-white/10 transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN DRAWER */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-black  px-6 py-6 flex flex-col gap-6 lg:hidden z-50 shadow-2xl">
          <div className="flex flex-col gap-4 items-center">
            {navLinks.map((link) => {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 text-off-white font-medium text-base py-2 px-3 rounded-xl text-center hover:bg-off-white/10 hover:text-white transition-all"
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Call section inside mobile drawer */}
          <div className="pt-4 border-t border-off-white/10 flex items-center gap-3">
            <div className="bg-off-white text-black p-3 rounded-2xl">
              <Phone className="w-5 h-5 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold tracking-wider text-off-white/60 uppercase leading-none mb-1">
                Call Us
              </span>
              <a
                href="tel:270234567876"
                className="text-white font-bold text-base"
              >
                (270) 234-567876
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
