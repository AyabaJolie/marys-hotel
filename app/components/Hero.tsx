"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Modal from "./Modal";
import ReservationForm from "./ReservationForm";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80",
    alt: "Réception de l'hôtel",
  },
  {
    src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&q=80",
    alt: "Chambre luxueuse",
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80",
    alt: "Intérieur moderne",
  },
  {
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1920&q=80",
    alt: "Suite élégante",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80",
    alt: "Restaurant raffiné",
  },
];

export default function Hero() {
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // Auto-slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 animate-fade-in">
          <span className="text-white text-sm font-medium">Ouvert 24h/24</span>
        </div>

        <h1 
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up"
          style={{ fontFamily: "var(--font-afacad), sans-serif" }}
        >
          Un havre de calme
          <br />
          <span className="text-[#E8C4A0]">au cœur de Lomé</span>
        </h1>
        
        <p 
          className="text-base sm:text-lg lg:text-xl text-gray-100 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200 leading-relaxed"
          style={{ fontFamily: "var(--font-afacad), sans-serif" }}
        >
          Nichée dans un quartier paisible à deux pas du Stade de Kégué, 
          My Guest&apos;s Place vous offre confort, chaleur et authenticité 
          pour un séjour inoubliable.
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-6 mb-10 animate-fade-in-up delay-300">
          {["WiFi Gratuit", "Climatisation", "Parking", "Petit-déj"].map((feature) => (
            <div key={feature} className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90">
              <span className="text-sm font-medium">{feature}</span>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-500">
          <button
            onClick={() => setReservationModalOpen(true)}
            className="inline-flex items-center justify-center px-8 py-4 bg-[#944413] text-white text-lg font-bold rounded-full hover:bg-[#792E00] transition-all min-w-[220px] btn-shine hover-lift shadow-lg shadow-[#944413]/30"
          >
            Réserver maintenant
          </button>
          <Link
            href="#chambres"
            className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-semibold rounded-full hover:bg-white/20 transition-all min-w-[180px] border border-white/30"
          >
            Voir les chambres
          </Link>
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentImage 
                  ? "w-8 h-2 bg-white" 
                  : "w-2 h-2 bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Image ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <Link href="#about" className="flex flex-col items-center text-white/70 hover:text-white transition-colors">
          <span className="text-xs">Découvrir</span>
        </Link>
      </div>

      {/* Reservation Modal */}
      <Modal
        isOpen={reservationModalOpen}
        onClose={() => setReservationModalOpen(false)}
        title="Réserver une chambre"
      >
        <ReservationForm onClose={() => setReservationModalOpen(false)} />
      </Modal>
    </section>
  );
}
