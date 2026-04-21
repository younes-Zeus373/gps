
"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useLanguage } from '@/app/context/LanguageContext';

const CountUp = ({ end, suffix = "", duration = 2000 }: { end: number, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const update = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(update);
      }
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animationFrame = requestAnimationFrame(update);
      }
    }, { threshold: 0.1 });

    if (countRef.current) observer.observe(countRef.current);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [end, duration]);

  return <span ref={countRef}>{count}{suffix}</span>;
};

export const Stats = () => {
  const { content } = useLanguage();

  return (
    <section className="py-20 border-y border-white/5 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-bold text-white mb-2">
              <CountUp end={5000} suffix="+" />
            </div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">{content.stats.vehicles}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-bold text-secondary mb-2">
              <CountUp end={1200} suffix="+" />
            </div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">{content.stats.clients}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-bold text-white mb-2">
              <CountUp end={99} suffix=".9%" />
            </div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">{content.stats.uptime}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-bold text-primary mb-2">
              <CountUp end={24} suffix="/7" />
            </div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">{content.stats.support}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
