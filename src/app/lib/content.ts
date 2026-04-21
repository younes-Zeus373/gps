
export type ContentType = {
  nav: {
    features: string;
    howItWorks: string;
    pricing: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  stats: {
    vehicles: string;
    clients: string;
    uptime: string;
    support: string;
  };
  features: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
      icon: string;
    }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    plans: {
      name: string;
      price: string;
      period: string;
      features: string[];
      cta: string;
      popular?: boolean;
    }[];
  };
  faq: {
    title: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    success: string;
  };
  footer: {
    rights: string;
    address: string;
  };
};

export const translations: Record<'fr' | 'ar', ContentType> = {
  fr: {
    nav: {
      features: "Fonctionnalités",
      howItWorks: "Comment ça marche",
      pricing: "Tarifs",
      contact: "Contact",
      cta: "Commencer",
    },
    hero: {
      badge: "Leader du Tracking au Maroc",
      title: "Suivez Vos Véhicules Partout au Maroc en Temps Réel",
      description: "Solution complète de géolocalisation par GPS pour entreprises et particuliers. Sécurisez vos actifs et optimisez vos flottes.",
      ctaPrimary: "Découvrir nos offres",
      ctaSecondary: "Voir la démo",
    },
    stats: {
      vehicles: "Véhicules Connectés",
      clients: "Clients Satisfaits",
      uptime: "Disponibilité Serveur",
      support: "Support 24/7",
    },
    features: {
      title: "Pourquoi nous choisir ?",
      subtitle: "Des outils puissants pour une gestion simplifiée",
      items: [
        { title: "Suivi en Temps Réel", description: "Localisez vos véhicules avec une précision métrique 24h/24.", icon: "📍" },
        { title: "Historique de Trajets", description: "Accédez à l'historique complet des déplacements sur 12 mois.", icon: "🕒" },
        { title: "Alertes Instantanées", description: "Recevez des notifications en cas de vol, excès de vitesse ou sortie de zone.", icon: "🔔" },
        { title: "Coupure Moteur", description: "Immobilisez votre véhicule à distance en un clic via l'application.", icon: "🛑" },
      ],
    },
    pricing: {
      title: "Nos Plans",
      subtitle: "Choisissez l'abonnement qui vous convient",
      plans: [
        {
          name: "Standard",
          price: "49",
          period: "MAD / mois",
          features: ["Suivi Temps Réel", "Historique 3 mois", "App Mobile", "Support Email"],
          cta: "Choisir",
        },
        {
          name: "Premium",
          price: "89",
          period: "MAD / mois",
          features: ["Tout du Standard", "Historique 12 mois", "Coupure Moteur", "Alertes WhatsApp", "Support Prioritaire"],
          cta: "Choisir",
          popular: true,
        },
        {
          name: "Business",
          price: "Sur Devis",
          period: "",
          features: ["Gestion de Flotte", "API Integration", "Rapports Avancés", "Compte Entreprise"],
          cta: "Nous contacter",
        },
      ],
    },
    faq: {
      title: "Questions Fréquentes",
      items: [
        { q: "L'installation est-elle compliquée ?", a: "Non, nos techniciens se déplacent partout au Maroc pour une installation en moins de 30 minutes." },
        { q: "Puis-je suivre mon véhicule à l'étranger ?", a: "Oui, nos balises fonctionnent en roaming international sur demande." },
        { q: "L'application est-elle gratuite ?", a: "L'application est gratuite, vous ne payez que l'abonnement annuel pour les données et le service." },
      ],
    },
    contact: {
      title: "Contactez-nous",
      subtitle: "Une question ? Notre équipe vous répond rapidement.",
      name: "Nom complet",
      email: "Email",
      message: "Votre message",
      send: "Envoyer le message",
      success: "Merci ! Votre message a été envoyé.",
    },
    footer: {
      rights: "© 2024 TrackMaroc GPS. Tous droits réservés.",
      address: "Casablanca, Maroc",
    },
  },
  ar: {
    nav: {
      features: "المميزات",
      howItWorks: "كيف يعمل",
      pricing: "الأسعار",
      contact: "اتصل بنا",
      cta: "ابدأ الآن",
    },
    hero: {
      badge: "الرائد في تتبع السيارات بالمغرب",
      title: "تتبع سياراتك في كل مكان بالمغرب في الوقت الحقيقي",
      description: "حل شامل لتحديد المواقع عبر نظام GPS للشركات والأفراد. قم بتأمين ممتلكاتك وتحسين أداء أسطولك.",
      ctaPrimary: "اكتشف عروضنا",
      ctaSecondary: "شاهد العرض المباشر",
    },
    stats: {
      vehicles: "سيارة متصلة",
      clients: "عميل راضٍ",
      uptime: "توافر الخادم",
      support: "دعم 24/7",
    },
    features: {
      title: "لماذا تختارنا؟",
      subtitle: "أدوات قوية لإدارة مبسطة",
      items: [
        { title: "تتبع مباشر", description: "حدد موقع سياراتك بدقة متناهية على مدار الساعة.", icon: "📍" },
        { title: "سجل الرحلات", description: "الوصول إلى سجل كامل للتحركات لمدة 12 شهرًا.", icon: "🕒" },
        { title: "تنبيهات فورية", description: "تلقي إشعارات في حالة السرقة أو تجاوز السرعة.", icon: "🔔" },
        { title: "قطع المحرك", description: "قم بإيقاف سيارتك عن بعد بضغطة زر عبر التطبيق.", icon: "🛑" },
      ],
    },
    pricing: {
      title: "خططنا",
      subtitle: "اختر الاشتراك الذي يناسبك",
      plans: [
        {
          name: "أساسي",
          price: "49",
          period: "درهم / شهر",
          features: ["تتبع مباشر", "سجل 3 أشهر", "تطبيق الهاتف", "دعم عبر الإيميل"],
          cta: "اختر",
        },
        {
          name: "مميز",
          price: "89",
          period: "درهم / شهر",
          features: ["كل مميزات الأساسي", "سجل 12 شهرًا", "قطع المحرك", "تنبيهات واتساب", "دعم أولوية"],
          cta: "اختر",
          popular: true,
        },
        {
          name: "أعمال",
          price: "عند الطلب",
          period: "",
          features: ["إدارة الأسطول", "ربط API", "تقارير متقدمة", "حساب شركات"],
          cta: "اتصل بنا",
        },
      ],
    },
    faq: {
      title: "الأسئلة الشائعة",
      items: [
        { q: "هل التركيب معقد؟", a: "لا، الفنيون لدينا يتنقلون في جميع أنحاء المغرب للتركيب في أقل من 30 دقيقة." },
        { q: "هل يمكنني تتبع سيارتي في الخارج؟", a: "نعم، أجهزتنا تدعم التجوال الدولي عند الطلب." },
        { q: "هل التطبيق مجاني؟", a: "التطبيق مجاني، تدفع فقط الاشتراك السنوي للبيانات والخدمة." },
      ],
    },
    contact: {
      title: "اتصل بنا",
      subtitle: "لديك سؤال؟ فريقنا يجيبك بسرعة.",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      message: "رسالتك",
      send: "إرسال الرسالة",
      success: "شكراً! تم إرسال رسالتك بنجاح.",
    },
    footer: {
      rights: "© 2024 TrackMaroc GPS. جميع الحقوق محفوظة.",
      address: "الدار البيضاء، المغرب",
    },
  },
};
