/**
 * Centralized bilingual translations and contact details
 * for Yousef Al-Nubani Photography Portfolio.
 */

export const CONTACT_CONFIG = {
  email: 'yousefnubani752@gmail.com',
  phoneDisplay: '+962 79 296 3088',
  whatsappNumber: '962792963088',
  instagramUrl: 'https://www.instagram.com/nobani_photo/',
  instagramHandle: '@nobani_photo',
  linkedinUrl: 'https://www.linkedin.com/in/yousef-nubani-6497172b6/',
  linkedinLabel: 'linkedin.com/in/yousef-nubani',
  /**
   * Form submission endpoint (Formcarry / Formspree).
   */
  formEndpoint: 'https://formcarry.com/s/uhrvS7Oy9PM',
};

export const TRANSLATIONS = {
  en: {
    meta: {
      title: 'Yousef Al-Nubani | Photography Portfolio',
    },
    brand: {
      name: 'Yousef Al-Nubani',
      subtitle: 'Photography',
    },
    nav: {
      home: 'Home',
      about: 'About me',
      whyMe: 'Why me',
      projects: 'Projects',
      contact: 'Contact',
      langToggleAria: 'Switch language to Arabic',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      displayTitle: 'PHOTOGRAPHY',
      authorLine: '— Yousef Al-Nubani',
      quote: '“Visual stories of flavor, soul & place — crafted in natural light from Amman, Jordan.”',
      folderRoles: 'Food  |  People  |  Places',
      folderTitle: 'Portfolio',
      folderYear: '2026',
      viewPortfolio: 'View Projects',
      getInTouch: 'Get in Touch',
    },
    about: {
      title: 'About Me',
      bio1: 'Based in Amman, Jordan, I am a freelance photographer capturing honest, unhurried imagery across food and bakeries, expressive human portraits, and street & architectural scenes.',
      bio2: 'Working primarily with my Canon EOS 750D, I focus on natural light, quiet composition, and authentic texture — collaborating with local cafés, restaurants, bakeries, individuals, and brands looking for a timeless visual presence.',
      toolsTitle: 'Tools & Focus',
      tools: [
        { id: 'camera', short: '750D', label: 'Canon EOS 750D' },
        { id: 'food', short: 'Food', label: 'Food & Bakery' },
        { id: 'people', short: 'Port', label: 'Portraits' },
        { id: 'places', short: 'Arch', label: 'Street & Places' },
        { id: 'light', short: 'Edit', label: 'Color & Light' },
      ],
      toolsNote:
        'Every session combines careful natural lighting, thoughtful framing, and clean post-processing.',
    },
    whyMe: {
      title: 'Why Me',
      blocks: [
        {
          title: 'Visual Storytelling',
          description:
            'Every frame is built around mood, texture, and honest emotion — turning everyday dishes, portraits, and city corners into memorable stories.',
        },
        {
          title: 'Natural Light & Composition',
          description:
            'Rather than over-staged setups, I work with authentic light and clean editorial framing so your brand or portrait feels timeless and real.',
        },
        {
          title: 'Attention to Detail',
          description:
            'From styling food angles to capturing unposed expressions and architectural lines, every project is delivered with consistency and care.',
        },
      ],
    },
    gallery: {
      title: 'Projects',
      subtitle: 'Selected works across Food, People, and Places.',
      filters: {
        all: 'All',
        food: 'Food',
        people: 'People',
        places: 'Places',
      },
      viewEditorial: 'Editorial',
      viewSheet: 'Contact Sheet',
      categoryMetaLabel: 'CATEGORY',
      viewImage: 'Open full preview',
      emptyState: 'No photographs found in this category yet.',
    },
    lightbox: {
      close: 'Close preview',
      previous: 'Previous photo',
      next: 'Next photo',
      swipeHint: 'Swipe or use arrow keys to navigate',
    },
    contact: {
      headlineLine1: "Let's Create",
      headlineLine2: 'Something.',
      intro1:
        'Need a photographer for a café menu, bakery shoot, portrait session, or architectural story in Amman?',
      intro2:
        'Reach out directly via email, WhatsApp, or social media — or send your project details using the form below.',
      locationValue: 'Amman, Jordan',
      form: {
        title: 'Book a Session',
        nameLabel: 'Full Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        shootTypeLabel: 'Shoot Type',
        shootTypePlaceholder: 'Select shoot type...',
        shootTypes: {
          food: 'Food & Bakery',
          people: 'People & Portraits',
          places: 'Places & Architecture',
          other: 'Other',
        },
        messageLabel: 'Project Details',
        messagePlaceholder: 'Tell me about your shoot, location, and preferred dates...',
        submit: 'Send Inquiry',
        submitting: 'Sending...',
        successTitle: 'Message Received',
        successText:
          'Thank you for reaching out! I will review your details and get back to you soon.',
        sendAnother: 'Send another message',
        errors: {
          name: 'Please enter your name.',
          email: 'Please enter a valid email address.',
          shootType: 'Please select a shoot type.',
          message: 'Please share a few details about your shoot (at least 10 characters).',
          submit: 'Could not send right now. Please reach out directly via WhatsApp or email.',
        },
      },
    },
    footer: {
      copyright: '© 2026 Yousef Al-Nubani. All rights reserved.',
      tagline: 'Food · People · Places — Amman, Jordan',
    },
  },

  ar: {
    meta: {
      title: 'يوسف النوباني | معرض التصوير الفوتوغرافي',
    },
    brand: {
      name: 'يوسف النوباني',
      subtitle: 'تصوير فوتوغرافي',
    },
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      whyMe: 'لماذا أنا',
      projects: 'الأعمال',
      contact: 'تواصل',
      langToggleAria: 'التبديل إلى اللغة الإنجليزية',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      displayTitle: 'التصوير الفوتوغرافي',
      authorLine: '— يوسف النوباني',
      quote: '«حكايات بصرية للطعام، الإنسان والمكان — مصاغة بالضوء الطبيعي من عمّان، الأردن.»',
      folderRoles: 'طعام  |  أشخاص  |  أماكن',
      folderTitle: 'معرض الأعمال',
      folderYear: '2026',
      viewPortfolio: 'شاهد الأعمال',
      getInTouch: 'تواصل معي',
    },
    about: {
      title: 'عني',
      bio1: 'مصور فوتوغرافي مستقل مقيم في عمّان، الأردن، أعمل على توثيق صور صادقة وهادئة تشمل تصوير الطعام والمخبوزات، البورتريه الشخصي، وتفاصيل الشوارع والعمارة.',
      bio2: 'أعمل بشكل أساسي بكاميرتي Canon EOS 750D مع التركيز على الضوء الطبيعي والتكوين البسيط والملمس الحقيقي، للتعاون مع المقاهي والمخابز والمطاعم والأفراد والعلامات التجارية الباحثة عن هوية بصرية مميزة.',
      toolsTitle: 'الأدوات والتخصصات',
      tools: [
        { id: 'camera', short: '750D', label: 'Canon EOS 750D' },
        { id: 'food', short: 'طعام', label: 'طعام ومخبوزات' },
        { id: 'people', short: 'بورتريه', label: 'أشخاص وبورتريه' },
        { id: 'places', short: 'أماكن', label: 'شوارع وعمارة' },
        { id: 'light', short: 'معالجة', label: 'إضاءة وألوان' },
      ],
      toolsNote:
        'كل جلسة تصوير تجمع بين الإضاءة الطبيعية المدروسة، التكوين الهادئ، والمعالجة اللونية النظيفة.',
    },
    whyMe: {
      title: 'لماذا أنا',
      blocks: [
        {
          title: 'سرد بصري صادق',
          description:
            'كل لقطة تُبنى حول الإحساس والملمس واللحظة الحقيقية، لتحويل الأطباق والملامح وزوايا المدينة إلى حكايات تبقى في الذاكرة.',
        },
        {
          title: 'إضاءة طبيعية وتكوين هادئ',
          description:
            'بعيداً عن التكلّف، أعتمد على الضوء الطبيعي والتكوين التحريري النظيف لتظهر صور علامتك أو بورتريهك بأسلوب دافئ وواقعي.',
        },
        {
          title: 'اهتمام بأدق التفاصيل',
          description:
            'من زوايا تصوير الطعام إلى التعابير العفوية والخطوط المعمارية، يتم تنفيذ وتسليم كل مشروع بعناية وجودة ثابتة.',
        },
      ],
    },
    gallery: {
      title: 'الأعمال',
      subtitle: 'مختارات من تصوير الطعام، الأشخاص، والأماكن.',
      filters: {
        all: 'الكل',
        food: 'طعام',
        people: 'أشخاص',
        places: 'أماكن',
      },
      viewEditorial: 'عرض تحريري',
      viewSheet: 'شبكة مصغّرة',
      categoryMetaLabel: 'التصنيف',
      viewImage: 'عرض الصورة بالحجم الكامل',
      emptyState: 'لا توجد صور في هذا التصنيف حالياً.',
    },
    lightbox: {
      close: 'إغلاق العرض',
      previous: 'الصورة السابقة',
      next: 'الصورة التالية',
      swipeHint: 'اسحب أو استخدم الأسهم للتنقل بين الصور',
    },
    contact: {
      headlineLine1: 'لنصنع عملاً',
      headlineLine2: 'مميزاً معاً.',
      intro1:
        'هل تبحث عن مصور لقائمة مقهى، مخبز، جلسة بورتريه، أو توثيق معماري في عمّان؟',
      intro2:
        'تواصل معي مباشرة عبر البريد الإلكتروني أو واتساب أو إنستغرام — أو أرسل تفاصيل مشروعك عبر النموذج أدناه.',
      locationValue: 'عمّان، الأردن',
      form: {
        title: 'احجز جلسة تصوير',
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'اكتب اسمك',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        shootTypeLabel: 'نوع التصوير',
        shootTypePlaceholder: 'اختر نوع التصوير...',
        shootTypes: {
          food: 'طعام ومخبوزات',
          people: 'أشخاص وبورتريه',
          places: 'أماكن وعمارة',
          other: 'أخرى',
        },
        messageLabel: 'تفاصيل المشروع',
        messagePlaceholder: 'شاركني فكرة الجلسة، الموقع، والوقت المناسب...',
        submit: 'إرسال الطلب',
        submitting: 'جارٍ الإرسال...',
        successTitle: 'تم استلام رسالتك بنجاح',
        successText: 'شكراً لتواصلك معي! سأراجع تفاصيل طلبك وأرد عليك قريباً.',
        sendAnother: 'إرسال رسالة أخرى',
        errors: {
          name: 'يرجى إدخال اسمك الكامل.',
          email: 'يرجى إدخال بريد إلكتروني صحيح.',
          shootType: 'يرجى اختيار نوع التصوير.',
          message: 'يرجى كتابة نبذة قصيرة عن الجلسة (10 أحرف على الأقل).',
          submit: 'تعذّر الإرسال حالياً. يرجى التواصل مباشرة عبر واتساب أو البريد الإلكتروني.',
        },
      },
    },
    footer: {
      copyright: '© 2026 يوسف النوباني. جميع الحقوق محفوظة.',
      tagline: 'طعام · أشخاص · أماكن — عمّان، الأردن',
    },
  },
};
