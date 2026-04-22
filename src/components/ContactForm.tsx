
"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const ContactForm = () => {
  const { content } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
              {content.contact.title}
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              {content.contact.subtitle}
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Email</h4>
                  <p className="text-muted-foreground">contact@aboulka.ma</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-4 bg-secondary/10 rounded-2xl">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Téléphone</h4>
                  <p className="text-muted-foreground">+212 6 61 72 59 71</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-2xl">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Bureau</h4>
                  <p className="text-muted-foreground">BLOC C N°176 1ER ETAGE HAY EL MASSIRA AIT MELLOUL</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-3xl border border-white/5 shadow-xl">
            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-secondary mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">{content.contact.success}</h3>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="mt-4 border-white/10 text-white"
                >
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">{content.contact.name}</label>
                  <Input 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="bg-background border-white/10 h-12 rounded-xl focus:ring-primary"
                    placeholder="Younes Outazgui"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">{content.contact.email}</label>
                  <Input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="bg-background border-white/10 h-12 rounded-xl focus:ring-primary"
                    placeholder="Younes@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">{content.contact.message}</label>
                  <Textarea 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-background border-white/10 min-h-[150px] rounded-xl focus:ring-primary"
                    placeholder="..."
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 h-14 rounded-xl font-bold text-white flex gap-2"
                >
                  <Send className="w-4 h-4" />
                  {content.contact.send}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
