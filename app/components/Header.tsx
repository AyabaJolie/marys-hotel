"use client";

import { useState } from "react";
import Link from "next/link";
import Modal from "./Modal";
import ReservationForm from "./ReservationForm";
import ContactForm from "./ContactForm";

const navItems = [
  { name: "Accueil", href: "#accueil", active: true },
  { name: "A propos", href: "#about" },
  { name: "Chambres", href: "#chambres" },
  { name: "Restaurant", href: "#restaurant" },
  { name: "Avis", href: "#avis" },
  { name: "Localisation", href: "#localisation" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-normal text-[#792E00]" style={{ fontFamily: "Charm, cursive" }}>
              My Guest&apos;s Place
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-[#A9663D] ${
                  item.active ? "text-[#A9663D] underline" : "text-black"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Reserve Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => setReservationModalOpen(true)}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#944413] text-white text-base font-bold rounded-[10px] hover:bg-[#792E00] transition-colors btn-shine animate-pulse-soft"
            >
              Réserver
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium px-2 py-2 rounded ${
                    item.active ? "text-[#A9663D] bg-orange-50" : "text-black hover:bg-gray-50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setReservationModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#944413] text-white text-base font-bold rounded-[10px] hover:bg-[#792E00] transition-colors btn-shine mx-2"
              >
                Réserver
              </button>
            </nav>
          </div>
        )}
      </div>

      {/* Reservation Modal */}
      <Modal
        isOpen={reservationModalOpen}
        onClose={() => setReservationModalOpen(false)}
        title="Réserver une chambre"
      >
        <ReservationForm onClose={() => setReservationModalOpen(false)} />
      </Modal>

      {/* Contact Modal */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title="Contactez-nous"
      >
        <ContactForm onClose={() => setContactModalOpen(false)} />
      </Modal>
    </header>
  );
}
