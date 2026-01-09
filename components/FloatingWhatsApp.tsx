"use client";

import { MessageCircle } from "lucide-react";
import { pushDataLayerEvent, getStoredUTMs } from "@/lib/utils";

export function FloatingWhatsApp() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

  if (!whatsappNumber) return null;

  const handleClick = () => {
    pushDataLayerEvent("whatsapp_click", {
      whatsapp_number: whatsappNumber,
      ...getStoredUTMs(),
    });

    const utms = getStoredUTMs();
    const params = new URLSearchParams();
    Object.entries(utms).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });

    const utmString = params.toString();
    const message = encodeURIComponent(
      "Olá! Tenho interesse no Curso de Psicanálise. Gostaria de mais informações."
    );
    const url = `https://wa.me/${whatsappNumber}${utmString ? `?${utmString}&text=${message}` : `?text=${message}`}`;

    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:scale-110 hover:shadow-xl"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </button>
  );
}
