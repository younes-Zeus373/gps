
"use client";

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';

export const WhatsAppButton = () => {
  const { isRTL } = useLanguage();

  return (
    <a
      href="https://wa.me/212600000000"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-8 ${isRTL ? 'left-8' : 'right-8'} z-40 group flex items-center gap-3`}
    >
      <div className="hidden group-hover:block bg-white text-[#25D366] px-4 py-2 rounded-xl text-sm font-bold shadow-xl animate-in slide-in-from-bottom-2">
        Contactez-nous sur WhatsApp
      </div>
      <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform duration-300">
        <MessageCircle className="w-8 h-8 fill-current" />
      </div>
    </a>
  );
};
