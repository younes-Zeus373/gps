
"use client";

import React from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { MapPin, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export const Hero = () => {
  const { content } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-ping" />
              {content.hero.badge}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              {content.hero.title}
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              {content.hero.description}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button size="lg" className="w-full sm:w-auto px-8 bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-xl shadow-lg shadow-primary/20">
                {content.hero.ctaPrimary}
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto px-8 border-white/10 hover:bg-white/5 text-white font-bold h-14 rounded-xl">
                {content.hero.ctaSecondary}
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                Certifié CNDP
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-secondary" />
                Vitesse 4G LTE
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
               <Image 
                src="https://picsum.photos/seed/trackmaroc-hero/1200/800" 
                alt="TrackMaroc Dashboard"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="gps tracking"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              
              {/* Floating Pulse Indicator */}
              <div className="absolute top-1/3 left-1/4 gps-pulse w-6 h-6 bg-primary rounded-full border-2 border-white shadow-lg" />
              <div className="absolute bottom-1/4 right-1/3 gps-pulse w-6 h-6 bg-primary rounded-full border-2 border-white shadow-lg delay-700" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -right-6 md:right-12 bg-card/80 backdrop-blur-xl border p-6 rounded-2xl shadow-2xl hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/20 rounded-xl">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">Live Tracking</div>
                  <div className="text-xs text-muted-foreground">Précision &lt; 5 mètres</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
