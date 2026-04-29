
import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { MapPin, ShieldCheck, Zap } from 'lucide-react';
import LiveMap from '@/components/LiveMap';
import DemoModal from '@/components/DemoModal';

export const Hero = () => {
  const { content, language } = useLanguage();
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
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
              <Button size="lg" onClick={() => setDemoOpen(true)} className="w-full sm:w-auto px-8 bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-xl shadow-lg shadow-primary/20">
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
            <div style={{ width: '100%', height: '500px' }}>
              <LiveMap />
            </div>
          </div>
        </div>
      </div>
    </section>
    <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} lang={language} />
    </>
  );
};
