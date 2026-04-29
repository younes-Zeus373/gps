
import React, { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MapPin, History, Bell, ZapOff, Fuel, BarChart3, LucideIcon } from 'lucide-react';

export const Features = () => {
  const { content } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  const iconMap: Record<string, LucideIcon> = {
    MapPin,
    History,
    Bell,
    ZapOff,
    Fuel,
    BarChart3,
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = sectionRef.current?.querySelectorAll('.fade-in-section');
    elements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 fade-in-section">
          <h2 className="text-secondary font-bold uppercase tracking-widest mb-4">
            {content.features.title}
          </h2>
          <p className="text-3xl md:text-5xl font-extrabold text-white">
            {content.features.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.features.items.map((item, idx) => (
            <div 
              key={idx} 
              className="fade-in-section group p-8 rounded-3xl bg-card border border-white/5 hover:border-primary/50 transition-all duration-300"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">
                {(() => {
                  const Icon = iconMap[item.icon]
                  return Icon ? <Icon className="w-8 h-8 text-primary" /> : null
                })()}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
