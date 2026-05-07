"use client";

import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

const features = [
  { title: "Confort & élégance", desc: "Chambres soigneusement aménagées" },
  { title: "Accueil chaleureux", desc: "Service personnalisé 24h/24" },
  { title: "Calme & détente", desc: "Environnement paisible" },
  { title: "Chambres modernes", desc: "Équipements contemporains" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <AnimatedSection animation="fadeInUp" className="text-center mb-16">
          <span className="text-[#944413] font-semibold text-sm uppercase tracking-wider mb-2 block">
            Découvrez-nous
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            À Propos de Nous
          </h2>
          <div className="w-20 h-1 bg-[#944413] mx-auto mt-4 rounded-full"></div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <AnimatedSection animation="slideInLeft" className="relative">
            <div className="relative">
              {/* Main Image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80"
                  alt="Intérieur élégant"
                  fill
                  className="object-cover hover-scale"
                />
              </div>
              {/* Secondary Image */}
              <div className="absolute -bottom-6 -right-6 w-40 sm:w-56 aspect-square rounded-xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80"
                  alt="Chambre confortable"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Experience Badge */}
              <div className="absolute -top-4 -left-4 bg-[#944413] text-white px-6 py-4 rounded-xl shadow-lg">
                <p className="text-3xl font-bold">10+</p>
                <p className="text-sm">Ans d&apos;expérience</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Content Side */}
          <AnimatedSection animation="slideInRight" delay={200}>
            <h3 
              className="text-2xl sm:text-3xl font-bold text-black mb-6"
              style={{ fontFamily: "var(--font-afacad), sans-serif" }}
            >
              Bienvenue à <span className="text-[#944413]">My Guest&apos;s Place</span>
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Nichée dans un quartier paisible à deux pas du Stade de Kégué, 
              notre établissement vous offre le mélange parfait entre confort 
              moderne et authenticité togolaise. Que vous voyagiez pour affaires 
              ou pour le plaisir, nous vous garantissons un séjour inoubliable.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-sm hover:shadow-lg transition-all cursor-default group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-[#944413] group-hover:w-4 transition-all"></div>
                    <h4 className="font-bold text-black">{feature.title}</h4>
                  </div>
                  <p className="text-sm text-gray-500 pl-5">{feature.desc}</p>
                </div>
              ))}
            </div>

            <Link
              href="#chambres"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#944413] text-white font-bold rounded-full hover:bg-[#792E00] transition-all btn-shine hover-lift shadow-lg shadow-[#944413]/20"
            >
              Découvrir nos chambres
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
