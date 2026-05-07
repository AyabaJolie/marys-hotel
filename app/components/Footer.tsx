"use client";

import { useState } from "react";
import Link from "next/link";
import Modal from "./Modal";
import ContactForm from "./ContactForm";

const quickLinks = [
  { name: "À Propos", href: "#about" },
  { name: "Nos Chambres", href: "#chambres" },
  { name: "Restaurant", href: "#restaurant" },
  { name: "Témoignages", href: "#avis" },
  { name: "Localisation", href: "#localisation" },
];

const services = [
  "WiFi Gratuit",
  "Parking",
  "Room Service",
  "Navette",
];

export default function Footer() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Merci de votre inscription !");
    setEmail("");
  };

  return (
    <footer id="reserver" className="bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 
              className="text-3xl font-normal text-[#E8C4A0] mb-4"
              style={{ fontFamily: "Charm, cursive" }}
            >
              My Guest&apos;s Place
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Votre havre de paix au cœur de Lomé. Un lieu où confort, authenticité et service d&apos;excellence se rencontrent.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {["Facebook", "Instagram", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-4 py-2 bg-white/10 rounded-lg text-sm text-gray-300 hover:bg-[#944413] hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#E8C4A0]">Liens Rapides</h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#E8C4A0]">Nos Services</h4>
            <div className="grid grid-cols-2 gap-3">
              {services.map((service) => (
                <div key={service} className="text-gray-400 text-sm">
                  {service}
                </div>
              ))}
            </div>
            <button
              onClick={() => setContactModalOpen(true)}
              className="mt-6 w-full py-3 bg-[#944413] text-white font-semibold rounded-xl hover:bg-[#792E00] transition-colors btn-shine"
            >
              Nous contacter
            </button>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#E8C4A0]">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Recevez nos offres spéciales et actualités directement dans votre boîte mail.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email"
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#944413] transition-colors"
              />
              <button
                type="submit"
                className="w-full py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                S&apos;inscrire
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 My Guest&apos;s Place — Tous droits réservés.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="#" className="hover:text-white transition-colors">Mentions légales</Link>
              <Link href="#" className="hover:text-white transition-colors">Politique de confidentialité</Link>
              <Link href="#" className="hover:text-white transition-colors">CGV</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title="Contactez-nous"
      >
        <ContactForm onClose={() => setContactModalOpen(false)} />
      </Modal>
    </footer>
  );
}
