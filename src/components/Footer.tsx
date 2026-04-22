
"use client";

import React from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export const Footer = () => {
  const { content } = useLanguage();

  return (
    <footer className="bg-background py-16 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                TrackMaroc <span className="text-secondary">GPS</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Votre partenaire de confiance pour la géolocalisation et la gestion de flotte au Maroc. Performance, sécurité et innovation.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Lien rapides</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><a href="#features" className="hover:text-primary transition-colors">{content.nav.features}</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">{content.nav.pricing}</a></li>
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">{content.nav.howItWorks}</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">{content.nav.contact}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="https://www.instagram.com/aboulka_gps/" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>{content.footer.rights}</p>
          <p>{content.footer.address}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Mentions légales</a>
            <a href="#" className="hover:underline">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
