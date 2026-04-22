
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
          cta: "Nous contacter",
        },
        {
          name: "Premium",
          price: "89",
          period: "MAD / mois",
          features: ["Tout du Standard", "Historique 12 mois", "Coupure Moteur", "Alertes WhatsApp", "Support Prioritaire"],
          cta: "Nous contacter",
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
        {
          q: "Comment fonctionne le boîtier GPS ?",
          a: "Le module combine les fonctions GPS et modem. Le GPS géolocalise le véhicule, tandis que le modem transmet les données via le réseau cellulaire ou par satellite vers un serveur sécurisé, puis sur votre application ou plateforme web."
        },
        {
          q: "Combien de temps dure l'installation ?",
          a: "Des versions portables existent et ne nécessitent aucune installation. Pour une version fixe, il faut généralement entre 1 et 2 heures selon le type de véhicule et les options choisies."
        },
        {
          q: "Peut-on transférer le boîtier d'un véhicule à un autre ?",
          a: "Oui, le transfert est simple et n'affecte pas le véhicule. En cas de dysfonctionnement, notre équipe prend en charge la réparation ou le remplacement."
        },
        {
          q: "Le système est-il facile à utiliser ?",
          a: "Oui. Via une interface web intuitive, vous suivez et gérez vos véhicules sans installer aucun logiciel. Tous les rapports sont générés en moins de trois clics, avec possibilité de programmer des rapports automatiques."
        },
        {
          q: "Peut-on exporter les rapports ?",
          a: "Oui, tous les rapports peuvent être exportés aux formats PDF, Excel ou HTML."
        },
        {
          q: "Quels types d'alertes sont disponibles ?",
          a: "Le système envoie des alertes en temps réel par SMS ou e-mail pour : excès de vitesse, déplacements anormaux, sorties de zone géographique, arrêts prolongés, et utilisation hors horaires configurés."
        },
        {
          q: "Peut-on surveiller la consommation de carburant ?",
          a: "Oui. Le système surveille la consommation en temps réel, détecte les cas de vol ou de consommation excessive, et génère des rapports détaillés par véhicule."
        },
        {
          q: "Peut-on surveiller la température des véhicules frigorifiques ?",
          a: "Oui. La température est surveillée en permanence. En cas d'anomalie, une alerte est immédiatement envoyée par SMS ou e-mail."
        },
        {
          q: "Le système est-il conforme à la législation marocaine ?",
          a: "Oui. Nous respectons strictement toutes les lois et réglementations marocaines en vigueur concernant les solutions de géolocalisation."
        },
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
      rights: "© 2024 Aboulka GPS. Tous droits réservés.",
      address: "َAgadir, Maroc",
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
        {
          q: "كيف يعمل جهاز GPS ؟",
          a: "الجهاز يجمع بين وظيفتين: تحديد الموقع عبر GPS، ونقل البيانات عبر مودم. يتم إرسال المعلومات عبر شبكة الجيل الرابع أو الأقمار الاصطناعية إلى خادم آمن، ثم تظهر مباشرة على تطبيق الهاتف أو منصة الويب."
        },
        {
          q: "كم يستغرق تركيب الجهاز ؟",
          a: "تتوفر نسخ محمولة لا تحتاج إلى تركيب. أما النسخة الثابتة فتستغرق عادةً بين ساعة وساعتين حسب نوع المركبة والخيارات المختارة."
        },
        {
          q: "هل يمكن نقل الجهاز من مركبة إلى أخرى ؟",
          a: "نعم، يمكن نقل الجهاز بسهولة من مركبة إلى أخرى دون أي تأثير على المركبة. في حالة العطل، يتكفل فريقنا بالإصلاح أو الاستبدال."
        },
        {
          q: "هل النظام سهل الاستخدام ؟",
          a: "نعم، يمكنك متابعة وإدارة مركباتك عبر واجهة إنترنت بسيطة دون الحاجة لتثبيت أي برنامج. جميع التقارير تُنجز بأقل من ثلاث نقرات، مع إمكانية جدولة تقارير تلقائية."
        },
        {
          q: "هل يمكن تصدير التقارير ؟",
          a: "نعم، يمكن تصدير جميع التقارير بصيغ PDF أو Excel أو HTML."
        },
        {
          q: "ما أنواع التنبيهات المتاحة ؟",
          a: "يرسل النظام تنبيهات فورية عبر SMS أو البريد الإلكتروني عند: تجاوز السرعة، التحركات غير الطبيعية، الخروج من المنطقة المحددة، التوقف المطول، والاستخدام خارج أوقات العمل."
        },
        {
          q: "هل يمكن مراقبة استهلاك الوقود ؟",
          a: "نعم، يتيح النظام مراقبة استهلاك الوقود في الوقت الفعلي، وكشف حالات السرقة أو الاستهلاك المفرط، مع تقارير تفصيلية لكل مركبة."
        },
        {
          q: "هل يمكن مراقبة حرارة مركبات التبريد ؟",
          a: "نعم، يمكن مراقبة درجة الحرارة داخل مركبات التبريد بشكل مستمر. في حالة أي شذوذ، يصلك تنبيه فوري."
        },
        {
          q: "هل النظام متوافق مع القوانين المغربية ؟",
          a: "نعم، نلتزم التزاماً صارماً بجميع القوانين والتشريعات المغربية المتعلقة بحلول تحديد المواقع والمراقبة."
        },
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
      rights: "© 2026 Aboulka GPS. جميع الحقوق محفوظة.",
      address: "اكادير'، المغرب",
    },
  },
};
