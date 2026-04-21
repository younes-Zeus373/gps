
"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export const FAQ = () => {
  const { content } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-12 text-center">
            {content.faq.title}
          </h2>

          <div className="space-y-4">
            {content.faq.items.map((item, idx) => (
              <div 
                key={idx} 
                className="rounded-2xl border border-white/5 bg-card/50 overflow-hidden"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-semibold text-white">{item.q}</span>
                  <ChevronDown className={cn(
                    "w-5 h-5 text-primary transition-transform duration-300",
                    activeIndex === idx && "rotate-180"
                  )} />
                </button>
                <div className={cn(
                  "px-6 transition-all duration-300 ease-in-out",
                  activeIndex === idx ? "max-h-96 py-6 border-t border-white/5 opacity-100" : "max-h-0 opacity-0"
                )}>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
