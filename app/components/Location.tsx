"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const contactInfo = [
  {
    title: "Adresse",
    content: "Quartier Tsévié Centre\nRoute de Kpalimé, Lomé",
  },
  {
    title: "Téléphone",
    content: "+228 70 70 70 70\n+228 90 90 90 90",
  },
  {
    title: "Email",
    content: "marysguesthouse@gmail.com\nreservations@marys.tg",
  },
  {
    title: "Réception",
    content: "Ouvert 24h/24\n7j/7",
  },
];

export default function Location() {
  return (
    <section id="localisation" className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <AnimatedSection animation="fadeInUp" className="text-center mb-16">
          <span className="text-[#944413] font-semibold text-sm uppercase tracking-wider mb-2 block">
            Où Nous Trouver
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            Notre Localisation
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Situé dans un quartier paisible à deux pas du Stade de Kégué
          </p>
          <div className="w-20 h-1 bg-[#944413] mx-auto mt-6 rounded-full"></div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <AnimatedSection animation="slideInLeft" className="lg:col-span-1 space-y-4">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover-lift relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#944413]/10 rounded-bl-full"></div>
                <span className="inline-block px-3 py-1 bg-[#944413] text-white text-xs font-bold rounded-full mb-3">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="text-lg font-bold text-black mb-2">{info.title}</h4>
                <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed">{info.content}</p>
              </div>
            ))}
            
            {/* CTA Button */}
            <a 
              href="https://maps.google.com/?q=Lome,Togo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full py-4 bg-[#944413] text-white text-center font-semibold rounded-xl hover:bg-[#792E00] transition-colors btn-shine"
            >
              Voir sur Google Maps
            </a>
          </AnimatedSection>

          {/* Map Container */}
          <AnimatedSection animation="fadeInUp" delay={200} className="lg:col-span-2">
            <a
              href="https://www.google.com/maps/search/?api=1&query=My+Guest's+Place,+Quartier+Tsévié+Centre,+Route+de+Kpalimé,+Lomé,+Togo"
              target="_blank"
              rel="noopener noreferrer"
              className="block relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
            >
              {/* Google Maps Embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d1.22586!3d6.17586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c113d7c3b3%3A0x3d5c9e2d7f5a8b1c!2sLom%C3%A9%2C%20Togo!5e0!3m2!1sfr!2s!4v1700000000000!5m2!1sfr!2s"
                width="100%"
                height="100%"
                style={{ border: 0, pointerEvents: "none" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />

              {/* Click Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

              {/* Click to View Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-semibold text-[#944413]">Cliquer pour ouvrir Maps</span>
              </div>

              {/* Location Badge */}
              <div className="absolute top-4 left-4 bg-white px-4 py-3 rounded-xl shadow-lg">
                <p className="font-semibold text-black">My Guest&apos;s Place</p>
                <p className="text-sm text-gray-500">Lomé, Togo</p>
              </div>
            </a>

            {/* Alternative Button Below Map */}
            <div className="mt-4 text-center">
              <a
                href="https://www.google.com/maps/search/?api=1&query=My+Guest's+Place,+Quartier+Tsévié+Centre,+Route+de+Kpalimé,+Lomé,+Togo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#944413] text-white font-semibold rounded-xl hover:bg-[#792E00] transition-colors btn-shine"
              >
                Ouvrir dans Google Maps
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
