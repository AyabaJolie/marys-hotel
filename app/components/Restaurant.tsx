"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { value: "4.9", label: "Note moyenne" },
  { value: "500+", label: "Clients satisfaits" },
  { value: "50+", label: "Plats signature" },
  { value: "24/7", label: "Service continu" },
];

export default function Restaurant() {
  return (
    <section id="restaurant" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Restaurant raffiné"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <AnimatedSection animation="slideInLeft">
            <span className="text-[#E8C4A0] font-semibold text-sm uppercase tracking-wider mb-4 block">
              Gastronomie
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Une Expérience
              <span className="block text-[#E8C4A0]">Culinaire Unique</span>
            </h2>
            <p className="text-gray-200 text-lg leading-relaxed mb-8">
              Découvrez notre restaurant raffiné, où saveurs authentiques togolaises 
              et cuisine internationale de qualité se réunissent. Notre chef étoilé 
              vous propose des créations gastronomiques dans une ambiance chaleureuse 
              et élégante.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm">
                Cuisine locale & internationale
              </span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm">
                Bar & Lounge
              </span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm">
                Petit-déjeuner buffet
              </span>
            </div>
          </AnimatedSection>

          {/* Right Stats */}
          <AnimatedSection animation="slideInRight" delay={200}>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center hover:bg-white/20 transition-all hover-lift"
                >
                  <p className="text-4xl sm:text-5xl font-bold text-[#E8C4A0] mb-2">{stat.value}</p>
                  <p className="text-white/80 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
