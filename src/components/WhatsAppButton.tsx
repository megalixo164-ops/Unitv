import React from 'react';
import { WHATSAPP_STORE_URL } from '../data/mockData';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  whatsappUrl?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 select-none">
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Consultar TVs disponíveis no WhatsApp"
        aria-label="Consultar TVs disponíveis no WhatsApp"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white shadow-lg shadow-slate-950/20 active:scale-95 transition-transform duration-150 flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>
    </div>
  );
};
