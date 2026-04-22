
"use client";

import React from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const WHATSAPP_NUMBER = "212661725971";

export const Pricing = () => {
  const { content, isRTL, language } = useLanguage();

  return (
    <section id="pricing" className="py-24 bg-card/20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            {content.pricing.title}
          </h2>
          <p className="text-xl text-muted-foreground">
            {content.pricing.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {content.pricing.plans.map((plan, idx) => {
            const message = language === 'fr'
              ? `Bonjour, je suis intéressé par le plan ${plan.name}`
              : `مرحباً، أنا مهتم بالباقة ${plan.name}`;
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            return <div
              key={idx} 
              className={cn(
                "relative p-8 rounded-3xl border flex flex-col transition-all duration-300",
                plan.popular 
                  ? "bg-primary/5 border-primary shadow-2xl shadow-primary/10 scale-105 z-10" 
                  : "bg-card border-white/5 hover:border-white/20"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase px-4 py-1 rounded-full">
                  Le plus populaire
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className={cn("w-4 h-4", plan.popular ? "text-primary" : "text-secondary")} />
                    {feature}
                  </li>
                ))}
              </ul>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
                <Button
                  variant={plan.popular ? "default" : "outline"}
                  className={cn(
                    "w-full h-12 rounded-xl font-bold",
                    plan.popular ? "bg-primary hover:bg-primary/90" : "border-white/10 hover:bg-white/5"
                  )}
                >
                  {plan.cta}
                </Button>
              </a>
            </div>;
          })}
        </div>
      </div>
    </section>
  );
};
