"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    id: 1,
    name: "Sophie K.",
    role: "Cliente régulière",
    text: "Un accueil exceptionnel et des chambres très confortables. Le personnel est aux petits soins. Je recommande vivement !",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
  },
  {
    id: 2,
    name: "Daniel M.",
    role: "Voyageur d'affaires",
    text: "Le restaurant de My Guest's Place est excellent et l'ambiance de l'hôtel est vraiment agréable. Parfait pour les séjours professionnels.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
  },
  {
    id: 3,
    name: "Amina T.",
    role: "Touriste",
    text: "Séjour parfait, service professionnel et cadre magnifique. La Suite Présidentielle est à couper le souffle !",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="avis" className="py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <AnimatedSection animation="fadeInUp" className="text-center mb-16">
          <span className="text-[#944413] font-semibold text-sm uppercase tracking-wider mb-2 block">
            Témoignages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            Ce Que Disent Nos Clients
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Des expériences authentiques partagées par ceux qui ont séjourné chez nous
          </p>
          <div className="w-20 h-1 bg-[#944413] mx-auto mt-6 rounded-full"></div>
        </AnimatedSection>

        {/* Stats Banner */}
        <AnimatedSection animation="fadeIn" delay={100} className="mb-16">
          <div className="bg-[#944413] rounded-2xl p-8 text-white">
            <div className="grid sm:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold mb-1">4.9/5</p>
                <p className="text-white/80 text-sm">Note moyenne</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-1">500+</p>
                <p className="text-white/80 text-sm">Avis vérifiés</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-1">98%</p>
                <p className="text-white/80 text-sm">Clients satisfaits</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection
              key={testimonial.id}
              animation="fadeInUp"
              delay={index * 150}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift h-full flex flex-col">
                {/* Rating */}
                <div className="mb-4">
                  <span className="text-[#944413] font-bold">{testimonial.rating}/5</span>
                  <span className="text-gray-400 text-sm ml-2">Excellent</span>
                </div>

                {/* Text */}
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  {testimonial.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-black">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
