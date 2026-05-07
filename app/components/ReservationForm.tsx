"use client";

import { useState } from "react";

interface ReservationFormProps {
  roomType?: string;
  onClose: () => void;
}

const roomOptions = [
  { value: "", label: "Sélectionnez une chambre" },
  { value: "standard", label: "Chambre Standard - 25 000 CFA/nuit" },
  { value: "superieure", label: "Chambre Supérieure - 40 000 CFA/nuit" },
  { value: "deluxe", label: "Chambre Deluxe - 60 000 CFA/nuit" },
  { value: "presidentielle", label: "Suite Présidentielle - 150 000 CFA/nuit" },
];

export default function ReservationForm({ roomType = "", onClose }: ReservationFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    room: roomType,
    checkIn: "",
    checkOut: "",
    guests: "1",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simuler l'envoi du formulaire
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Fermer après 2 secondes
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="text-xl font-bold text-green-600 mb-2">Réservation envoyée !</h4>
        <p className="text-gray-600">Nous vous contacterons bientôt pour confirmer votre réservation.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
            Prénom *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            value={formData.firstName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all"
            placeholder="Votre prénom"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
            Nom *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all"
            placeholder="Votre nom"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all"
          placeholder="votre@email.com"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Téléphone *
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all"
          placeholder="+228 XX XX XX XX"
        />
      </div>

      <div>
        <label htmlFor="room" className="block text-sm font-medium text-gray-700 mb-1">
          Type de chambre *
        </label>
        <select
          id="room"
          name="room"
          required
          value={formData.room}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all bg-white"
        >
          {roomOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700 mb-1">
            Date d&apos;arrivée *
          </label>
          <input
            type="date"
            id="checkIn"
            name="checkIn"
            required
            value={formData.checkIn}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all"
          />
        </div>
        <div>
          <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700 mb-1">
            Date de départ *
          </label>
          <input
            type="date"
            id="checkOut"
            name="checkOut"
            required
            value={formData.checkOut}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
          Nombre de personnes *
        </label>
        <select
          id="guests"
          name="guests"
          required
          value={formData.guests}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all bg-white"
        >
          <option value="1">1 personne</option>
          <option value="2">2 personnes</option>
          <option value="3">3 personnes</option>
          <option value="4">4 personnes</option>
          <option value="5+">5+ personnes</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message (optionnel)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#944413] focus:ring-2 focus:ring-[#944413]/20 outline-none transition-all resize-none"
          placeholder="Demandes spéciales, préférences..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-[#944413] text-white font-bold rounded-[10px] hover:bg-[#792E00] transition-colors btn-shine disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Envoi en cours...
          </>
        ) : (
          "Réserver maintenant"
        )}
      </button>
    </form>
  );
}
