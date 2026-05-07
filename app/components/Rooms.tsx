"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import Modal from "./Modal";
import ReservationForm from "./ReservationForm";

const roomTypes: Record<string, string> = {
  "Chambre Standard": "standard",
  "Chambre Supérieure": "superieure",
  "Chambre Deluxe": "deluxe",
  "Suite Présidentielle": "presidentielle",
};

const rooms = [
  {
    id: 1,
    name: "Chambre Standard",
    description: "Chambre confortable avec lit double, climatisation et salle de bain privée. Parfaite pour un séjour économique sans compromis sur le confort.",
    price: "25 000",
    currency: "CFA",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    features: ["Lit double", "Climatisation", "WiFi", "TV"],
    badge: "Populaire",
    size: "20 m²",
    capacity: "2 personnes",
    amenities: ["Salle de bain privée", "Douche", "Sèche-cheveux", "Coffre-fort", "Bureau", "Service en chambre"],
  },
  {
    id: 2,
    name: "Chambre Supérieure",
    description: "Espace moderne avec grand lit, télévision écran plat et vue agréable sur le jardin. Idéale pour les séjours prolongés.",
    price: "40 000",
    currency: "CFA",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    features: ["Grand lit", "Vue jardin", "Minibar", "Bureau"],
    badge: null,
    size: "28 m²",
    capacity: "2 personnes",
    amenities: ["Salle de bain privée", "Baignoire", "Minibar", "Nespresso", "Balcon", "Peignoirs"],
  },
  {
    id: 3,
    name: "Chambre Deluxe",
    description: "Chambre luxueuse avec lit king size, minibar garni et espace détente privé. L'élégance à son sommet.",
    price: "60 000",
    currency: "CFA",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    features: ["King size", "Balcon", "Minibar", "Baignoire"],
    badge: "Luxe",
    size: "35 m²",
    capacity: "2 personnes",
    amenities: ["Salle de bain marbre", "Baignoire", "Douche séparée", "Minibar premium", "Machine Nespresso", "Service de pressing"],
  },
  {
    id: 4,
    name: "Suite Présidentielle",
    description: "Suite prestigieuse avec grand espace de vie, vue panoramique sur la ville et service VIP dédié. L'excellence My Guest&apos;s.",
    price: "150 000",
    currency: "CFA",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    features: ["Salon privé", "Vue panoramique", "Service VIP", "Jacuzzi"],
    badge: "Premium",
    size: "80 m²",
    capacity: "4 personnes",
    amenities: ["Salon séparé", "Jacuzzi privé", "Cuisine équipée", "Bar privé", "Service majordome", "Transfert aéroport"],
  },
];

export default function Rooms() {
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("");
  const [selectedRoomDetails, setSelectedRoomDetails] = useState<typeof rooms[0] | null>(null);

  const handleReserve = (roomName: string) => {
    setSelectedRoom(roomTypes[roomName] || "");
    setReservationModalOpen(true);
  };

  const handleDetails = (room: typeof rooms[0]) => {
    setSelectedRoomDetails(room);
    setDetailsModalOpen(true);
  };

  return (
    <section id="chambres" className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <AnimatedSection animation="fadeInUp" className="text-center mb-16">
          <span className="text-[#944413] font-semibold text-sm uppercase tracking-wider mb-2 block">
            Hébergement
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
            Nos Chambres
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Des espaces soigneusement aménagés pour votre confort, du standard à la suite présidentielle
          </p>
          <div className="w-20 h-1 bg-[#944413] mx-auto mt-6 rounded-full"></div>
        </AnimatedSection>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {rooms.map((room, index) => (
            <AnimatedSection
              key={room.id}
              animation="fadeInUp"
              delay={index * 100}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Badge */}
                  {room.badge && (
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${
                      room.badge === "Premium" 
                        ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black" 
                        : room.badge === "Luxe"
                        ? "bg-gradient-to-r from-purple-400 to-purple-600 text-white"
                        : "bg-[#944413] text-white"
                    }`}>
                      {room.badge}
                    </div>
                  )}
                  {/* Price Overlay */}
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
                    <span className="text-2xl font-bold text-[#944413]">{room.price}</span>
                    <span className="text-sm text-gray-600 ml-1">{room.currency}/nuit</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-black mb-3">
                    {room.name}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {room.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleReserve(room.name)}
                      className="flex-1 py-3 bg-[#944413] text-white font-semibold rounded-xl hover:bg-[#792E00] transition-colors btn-shine"
                    >
                      Réserver
                    </button>
                    <button
                      onClick={() => handleDetails(room)}
                      className="px-4 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:border-[#944413] hover:text-[#944413] transition-colors"
                    >
                      Détails
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Reservation Modal */}
        <Modal
          isOpen={reservationModalOpen}
          onClose={() => setReservationModalOpen(false)}
          title="Réserver une chambre"
        >
          <ReservationForm
            roomType={selectedRoom}
            onClose={() => setReservationModalOpen(false)}
          />
        </Modal>

        {/* Details Modal */}
        <Modal
          isOpen={detailsModalOpen}
          onClose={() => setDetailsModalOpen(false)}
          title={selectedRoomDetails?.name || "Détails"}
        >
          {selectedRoomDetails && (
            <div className="space-y-6">
              {/* Room Image */}
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src={selectedRoomDetails.image}
                  alt={selectedRoomDetails.name}
                  fill
                  className="object-cover"
                />
                {selectedRoomDetails.badge && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#944413] text-white text-xs font-bold rounded-full">
                    {selectedRoomDetails.badge}
                  </div>
                )}
              </div>

              {/* Price & Info */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                <div>
                  <p className="text-sm text-gray-500">Prix par nuit</p>
                  <p className="text-2xl font-bold text-[#944413]">{selectedRoomDetails.price} {selectedRoomDetails.currency}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Surface</p>
                  <p className="font-semibold">{selectedRoomDetails.size}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-bold text-black mb-2">Description</h4>
                <p className="text-gray-600 leading-relaxed">{selectedRoomDetails.description}</p>
              </div>

              {/* Capacity */}
              <div>
                <h4 className="font-bold text-black mb-2">Capacité</h4>
                <p className="text-gray-600">{selectedRoomDetails.capacity}</p>
              </div>

              {/* Features */}
              <div>
                <h4 className="font-bold text-black mb-3">Équipements principaux</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedRoomDetails.features.map((feature, idx) => (
                    <span key={idx} className="px-3 py-1 bg-[#944413]/10 text-[#944413] text-sm rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="font-bold text-black mb-3">Prestations incluses</h4>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {selectedRoomDetails.amenities.map((amenity, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#944413] rounded-full"></span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => {
                  setDetailsModalOpen(false);
                  handleReserve(selectedRoomDetails.name);
                }}
                className="w-full py-4 bg-[#944413] text-white font-bold rounded-xl hover:bg-[#792E00] transition-colors btn-shine"
              >
                Réserver cette chambre
              </button>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
