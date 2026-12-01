export type Language = 'ar' | 'en';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  modes: string;
  whatsappServiceName: string;
  ctaLabel: string;
}

export interface GoogleReviewItem {
  id: string;
  author: string;
  reviewCountLabel: string;
  timeAgo: string;
  text: string;
  secondaryText?: string;
  ownerReply: string;
  ownerReplyTime: string;
  topicTag: string;
}

export interface PublicationItem {
  id: string;
  category: string;
  title: string;
  publisherOrContext: string;
  description: string;
  status: string;
}

export interface PolicyItem {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BranchItem {
  id: string;
  name: string;
  area: string;
  address: string;
  landmark: string;
  hours: string;
  mapUrl: string;
  whatsappInquiryText: string;
}

export interface SiteContent {
  meta: {
    brandName: string;
    brandFull: string;
    strictTitle: string;
    langSwitchLabel: string;
    directCallLabel: string;
    whatsappLabel: string;
  };
  nav: {
    about: string;
    services: string;
    reviews: string;
    creatology: string;
    policies: string;
  };
  hero: {
    kicker: string;
    name: string;
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    generalWhatsappText: string;
    imageAlt: string;
    imageCaption: string;
    credentials: {
      title: string;
      subtitle: string;
    }[];
  };
  about: {
    kicker: string;
    title: string;
    summary: string;
    paragraphs: string[];
    pillars: {
      title: string;
      detail: string;
    }[];
  };
  servicesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  reviewsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    ratingScore: string;
    totalReviewsCount: string;
    googleMapsLabel: string;
    viewOnMapsCta: string;
    ownerReplyLabel: string;
    verifiedLabel: string;
    items: GoogleReviewItem[];
  };
  creatologySection: {
    kicker: string;
    title: string;
    subtitle: string;
    hubStoryTitle: string;
    hubStoryText: string;
    hubHighlights: string[];
    publicationsHeading: string;
    publications: PublicationItem[];
    intellectualGalleryTitle: string;
    intellectualGallerySubtitle: string;
    intellectualStreams: {
      title: string;
      outlet: string;
      description: string;
    }[];
  };
  policiesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: PolicyItem[];
  };
  faqSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    branches: BranchItem[];
    directChannelsTitle: string;
    phoneLabel: string;
    emailLabel: string;
    facebookLabel: string;
    facebookName: string;
    bookLocationCta: string;
  };
  footer: {
    medicalDisclaimerTitle: string;
    medicalDisclaimerText: string;
    emergencyProtocolTitle: string;
    emergencyProtocolText: string;
    hotlineNumber: string;
    copyright: string;
  };
}

export const PHONE_NUMBER_DISPLAY = '01515341357';
export const PHONE_NUMBER_TEL = 'tel:+201515341357';
export const WHATSAPP_BASE_URL = 'https://wa.me/201515341357';
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/QX6pb3BX3kbvrQd37';
export const FACEBOOK_URL = 'https://www.facebook.com/share/18z2Kr2pYb/';
export const EMAIL_ADDRESS = 'mostafaelazab1994@gmail.com';

export function buildWhatsAppLink(lang: Language, specificTopic?: string): string {
  if (lang === 'ar') {
    const baseText = specificTopic
      ? `مرحباً أ. مصطفى، أرغب في الاستفسار عن حجز جلسة: ${specificTopic}`
      : 'مرحباً أ. مصطفى، أرغب في الاستفسار عن حجز جلسة';
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(baseText)}`;
  } else {
    const baseText = specificTopic
      ? `Hello Mr. Mostafa, I would like to inquire about booking a session: ${specificTopic}`
      : 'Hello Mr. Mostafa, I would like to inquire about booking a session';
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(baseText)}`;
  }
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  ar: {
    meta: {
      brandName: 'مصطفى العزب | Mostafa Elazab',
      brandFull: 'مصطفى أحمد العزب',
      strictTitle: 'أخصائي نفسي | باحث في علم النفس المعرفي | كاتب',
      langSwitchLabel: 'EN',
      directCallLabel: 'اتصال مباشر',
      whatsappLabel: 'واتساب',
    },
    nav: {
      about: 'نبذة',
      services: 'الخدمات',
      reviews: 'آراء المراجعين',
      creatology: 'كرياتولوجي والأبحاث',
      policies: 'السياسات والتواصل',
    },
    hero: {
      kicker: 'أخصائي نفسي | باحث في علم النفس المعرفي | كاتب',
      name: 'مصطفى أحمد العزب',
      headline: 'مساحة متخصصة لإعادة الاتزان النفسي، وتنمية التفكير، واستعادة المعنى الإنساني.',
      lead: 'ممارسة نفسية إكلينيكية ومعرفية تستند إلى الدليل العلمي والإنصات الإنساني العميق؛ نرافقك في رحلة فهم الذات، وتجاوز القلق والصدمات، وبناء المرونة النفسية والفكرية داخل المقر أو عبر الإنترنت.',
      primaryCta: 'حجز استشارة عبر واتساب',
      secondaryCta: 'اتصال هاتفي مباشر',
      generalWhatsappText: 'مرحباً أ. مصطفى، أرغب في الاستفسار عن حجز جلسة',
      imageAlt: 'مساحة الاستشارات النفسية الهادئة للأخصائي النفسي مصطفى أحمد العزب',
      imageCaption: 'بيئة استشارية آمنة تحترم الخصوصية وتدعم التركيز والتعافي النفسي',
      credentials: [
        {
          title: 'باحث ماجستير في علم النفس المعرفي',
          subtitle: 'كلية الآداب - جامعة القاهرة',
        },
        {
          title: 'عضو الجمعية المصرية للمعالجين النفسيين',
          subtitle: 'وعضو رابطة الأخصائيين النفسيين المصرية (رانم)',
        },
        {
          title: 'مؤسس مركز Creatology',
          subtitle: 'للاستشارات النفسية وتنمية التفكير والإبداع منذ 2021',
        },
        {
          title: '+7 سنوات من الممارسة المتخصصة',
          subtitle: 'في الاستشارات النفسية والتقييم الإكلينيكي والنيوروسيكولوجي',
        },
      ],
    },
    about: {
      kicker: 'المنهجية المهنية والمسار الأكاديمي',
      title: 'تكامل بين البحث العلمي المعرفي والخبرة الإكلينيكية الإنسانية',
      summary: 'مصطفى أحمد العزب — أخصائي نفسي | باحث في علم النفس المعرفي | كاتب',
      paragraphs: [
        'ينطلق العمل النفسي مع الأخصائي مصطفى أحمد العزب من رؤية ترى الإنسان كلاً متكاملاً لا مجرد أعراض متفرقة؛ حيث يمتزج العلاج المعرفي السلوكي (CBT) وأدوات القياس النفسي المعتمدة مع فهم عميق للسياق الثقافي والوجداني والروحي لكل مستفيد.',
        'على مدار أكثر من سبع سنوات من الممارسة الإكلينيكية والتقييم النفسي (بما في ذلك العمل كأخصائي نفسي بجامعة هليوبوليس وتأسيس مركز Creatology)، تركزت جهوده حول مساعدة الراشدين والمراهقين والأطفال على تفكيك أنماط التفكير المعيقة، واستعادة السكينة النفسية، وتنمية القدرات المعرفية والإبداعية.',
      ],
      pillars: [
        {
          title: 'ممارسة قائمة على الأدلة العلمية',
          detail: 'اعتماد بروتوكولات العلاج المعرفي السلوكي (CBT) والمقاييس النفسية والنيوروسيكولوجية المقننة عالمياً ومحلياً.',
        },
        {
          title: 'إنصات خالٍ من الأحكام المسبقة',
          detail: 'توفير مساحة آمنة تضمن القبول غير المشروط والسرية التامة والمتابعة المهنية الدقيقة بين الجلسات.',
        },
        {
          title: 'تنمية التفكير وما وراء الإبداع',
          detail: 'ربط التعافي النفسي بتطوير المرونة المعرفية، ومهارات حل المشكلات، واستعادة المعنى الشخصي.',
        },
      ],
    },
    servicesSection: {
      kicker: 'الخدمات الإكلينيكية والنفسية المتخصصة',
      title: 'برامج استشارية وتقييمية مصممة لاحتياجاتك بدقة',
      subtitle: 'تُقدم جميع الخدمات وفق أعلى المعايير المهنية مع إمكانية الحجز الحضوري في مقراتنا أو أونلاين عبر الإنترنت.',
      items: [
        {
          id: 'individual-therapy',
          number: '01',
          title: 'الاستشارات والجلسات النفسية الفردية',
          subtitle: 'للراشدين والمراهقين',
          description: 'جلسات علاج نفسي فردية منهجية للتعامل مع اضطرابات القلق، نوبات الهلع، الاكتئاب، الوسواس القهري (CBT)، وتجاوز آثار الصدمات النفسية والضغوط الحياتية.',
          highlights: [
            'العلاج المعرفي السلوكي (CBT) للقلق والوسواس القهري',
            'التعافي من الصدمات النفسية وإدارة نوبات الهلع',
            'تخطي أزمات المعنى والاحتراق النفسي والمهني',
          ],
          modes: 'حضوري بالمقر · أونلاين عبر الإنترنت',
          whatsappServiceName: 'الاستشارات والجلسات النفسية الفردية',
          ctaLabel: 'احجز جلسة فردية عبر واتساب',
        },
        {
          id: 'clinical-assessment',
          number: '02',
          title: 'التقييم والفحص النفسي والإكلينيكي',
          subtitle: 'قياس مقنن وتقارير تشخيصية معتمدة',
          description: 'تطبيق مقاييس الذكاء المعتمدة (ستانفورد بينيه الصورة الخامسة، ومقياس فينلاند للسلوك التكيفي)، والفحوصات النيوروسيكولوجية، وإعداد تقارير التشخيص الإكلينيكي الدقيقة.',
          highlights: [
            'مقياس ستانفورد بينيه للذكاء ومقياس فينلاند للنضج الاجتماعي',
            'الفحوصات النيوروسيكولوجية لتقييم الانتباه والذاكرة والوظائف التنفيذية',
            'كتابة تقارير نفسية وتشخيصية مفصلة للمدارس والجهات المختصة',
          ],
          modes: 'حضوري بالمقر · أونلاين عبر الإنترنت (لبعض التقييمات)',
          whatsappServiceName: 'التقييم والفحص النفسي والإكلينيكي',
          ctaLabel: 'استفسر عن الفحص النفسي',
        },
        {
          id: 'child-interventions',
          number: '03',
          title: 'التدخلات السلوكية والمعرفية للأطفال',
          subtitle: 'دعم تخصصي للنمو السلوكي والانفعالي',
          description: 'برامج تدخل مبنية على الأسس المعرفية والسلوكية للتعامل مع فرط الحركة وتشتت الانتباه (ADHD)، واضطراب طيف التوحد، وتعديل السلوك وتنظيم الانفعال لدى الأطفال.',
          highlights: [
            'تأهيل حالات فرط الحركة وتشتت الانتباه (ADHD) وتنمية التركيز',
            'خطط فردية لتعديل السلوك وبناء المهارات الاجتماعية',
            'تدريب الطفل على تنظيم الانفعالات والتعبير الآمن عن المشاعر',
          ],
          modes: 'حضوري بالمقر · متابعة أونلاين عبر الإنترنت',
          whatsappServiceName: 'التدخلات السلوكية والمعرفية للأطفال',
          ctaLabel: 'احجز تقييم أو جلسة للطفل',
        },
        {
          id: 'family-counseling',
          number: '04',
          title: 'الإرشاد الأسري والتوجيه الوالدي',
          subtitle: 'تمكين الوالدين وبناء التوافق الأسري',
          description: 'جلسات إرشادية لدعم وتمكين الوالدين في إدارة المشكلات التربوية والأسرية، وبناء جسور التواصل الصحي مع الأبناء في مراحل الطفولة والمراهقة.',
          highlights: [
            'استراتيجيات عملية للتعامل مع تحديات المراهقة والعناد الأسري',
            'توجيه الوالدين لطرق التربية الإيجابية دون قسوة أو تدليل مفرط',
            'إرشاد زواجي وأسري لاستعادة التفاهم والاتزان داخل المنزل',
          ],
          modes: 'حضوري بالمقر · أونلاين عبر الإنترنت',
          whatsappServiceName: 'الإرشاد الأسري والتوجيه الوالدي',
          ctaLabel: 'احجز جلسة إرشاد أسري',
        },
        {
          id: 'creative-thinking',
          number: '05',
          title: 'تنمية التفكير الإبداعي والنقدي',
          subtitle: 'برامج Creatology العقلية والذهنية',
          description: 'برامج عقلية تطبيقية قائمة على ألعاب الطاولة الذهنية (Mental Board Games) وتقنية SCAMPER لتطوير المرونة المعرفية، والتفكير النقدي، وما وراء الإبداع.',
          highlights: [
            'تدريب عملي عبر ألعاب الطاولة الذهنية المحفزة للوظائف المعرفية',
            'تطبيق تقنية SCAMPER لتوليد الحلول المبتكرة وتطوير الخيال',
            'تنمية مهارات التحليل المنطقي واتخاذ القرار للأطفال واليافعين',
          ],
          modes: 'حضوري بالمقر · أونلاين عبر الإنترنت',
          whatsappServiceName: 'برامج تنمية التفكير الإبداعي والنقدي',
          ctaLabel: 'انضم لبرامج تنمية التفكير',
        },
        {
          id: 'corporate-school-training',
          number: '06',
          title: 'برامج تدريب المؤسسات والمدارس',
          subtitle: 'ورش عمل وتأهيل الكوادر التعليمية',
          description: 'تصميم وتنفيذ ورش العمل المتخصصة، وبرامج تدريب الكوادر والقيادات التعليمية والأخصائيين على مهارات الدعم النفسي، والتفكير الإبداعي، وإدارة الفصول.',
          highlights: [
            'تدريب المعلمين والأخصائيين على الاكتشاف المبكر للمشكلات النفسية',
            'ورش عمل تطبيقية للمؤسسات حول الصحة النفسية في بيئة العمل',
            'تصميم حقائب تدريبية وبرامج إثرائية للمدارس والمراكز التربوية',
          ],
          modes: 'حضوري بالمؤسسات والمقر · أونلاين عبر الإنترنت',
          whatsappServiceName: 'برامج تدريب المؤسسات والمدارس',
          ctaLabel: 'اطلب تنسيق برنامج تدريبي',
        },
      ],
    },
    reviewsSection: {
      kicker: 'شهادات موثقة من خرائط جوجل (Google Maps)',
      title: '12 تقييماً حقيقياً من مراجعي المقر (فئة 5 نجوم)',
      subtitle: 'نفخر بثقة مراجعينا وتقييمهم العام 4.9 من أصل 5 نجوم عبر 191 مراجعة موثقة على Google Maps لمقر الأخصائي مصطفى العزب بالدقي.',
      ratingScore: '4.9',
      totalReviewsCount: '191 مراجعة موثقة',
      googleMapsLabel: 'خرائط جوجل · مقر الدقي (بجوار محطة مترو البحوث)',
      viewOnMapsCta: 'استعراض كافة المراجعات على Google Maps',
      ownerReplyLabel: 'رد من المالك (أ. مصطفى العزب)',
      verifiedLabel: 'تقييم 5 نجوم موثق',
      items: [
        {
          id: 'rev-1',
          author: 'Mohammed Fathi',
          reviewCountLabel: '3 مراجعات',
          timeAgo: 'قبل 5 أشهر',
          text: 'دكتور مصطفى العزب . شخص رائع علما و خلقا و دينا',
          secondaryText: 'Dr. Mostafa El-Azzab is a wonderful person—knowledgeable, of excellent character, and deeply religious.',
          ownerReply: 'ربنا يبارك في حضرتك ويحفظك ويعزك في الدنيا والآخرة، وأسأل الله العظيم أن أكون مستحقًا لما قلتم 🌺🌺🌺',
          ownerReplyTime: 'قبل 4 أشهر',
          topicTag: 'العلم والخلق',
        },
        {
          id: 'rev-2',
          author: 'Rania Soliman',
          reviewCountLabel: '6 مراجعات',
          timeAgo: 'قبل 4 أشهر',
          text: 'د مصطفي شخص محترم و مريح جدا ومستمع ممتاز ...قعدت معاه جلسه واحده وبعدها لقيته بيتابعني علي الواتس اب وقالي لو في اي حاجه محتاجه استشيره فيها اتواصل معاه براحتي ....وان شاءالله متفائله خير في الجلسات الجايه...جزاك الله خيرا',
          ownerReply: 'ألف شكر لحضرتك والله، ويا رب أكون وفيت ببعض ما يجب علي أن أفعله .. وربنا يبارك في حضرتك يا رب 🌺🌺',
          ownerReplyTime: 'قبل 4 أشهر',
          topicTag: 'المتابعة والإنصات',
        },
        {
          id: 'rev-3',
          author: 'Aly Mohamed',
          reviewCountLabel: 'مراجعتان (2)',
          timeAgo: 'قبل 4 أشهر',
          text: 'اول جلسه مع دكتور مصطفى بجد ارتحت جدا وانا بتكلم معاه دكتور شاطر جدا وكلامه مريح وبيحسس اللي قدامه بالراحه والهدوء يعني بجد ربنا يوفقه يارب❤',
          ownerReply: 'ألف شكر لحضرتك أستاذ علي، ونسأل الله لكم تمام الصحة النفسية وجودة الحياة 🌺🌺🌺',
          ownerReplyTime: 'قبل 3 أشهر',
          topicTag: 'الراحة والهدوء',
        },
        {
          id: 'rev-4',
          author: 'Mariam Abdelrahman',
          reviewCountLabel: '5 مراجعات',
          timeAgo: 'قبل 3 أشهر',
          text: 'من أرقى وأنبل الشخصيات اللي تعاملت معاها في المجال النفسي، أستاذ مصطفى عنده قدرة غير عادية على تفكيك الأفكار المعقدة بهدوء ومن غير أي أحكام مسبقة. الجلسات معاه فرقت جداً في تعاملي مع القلق.',
          ownerReply: 'شهادة أعتز بها جداً يا أستاذة مريم، ممتن لثقتك الغالية وأسأل الله أن يديم عليكِ السكينة والاتزان النفسي 🌺',
          ownerReplyTime: 'قبل 3 أشهر',
          topicTag: 'جلسات القلق CBT',
        },
        {
          id: 'rev-5',
          author: 'Ahmed El-Shenawy',
          reviewCountLabel: '8 مراجعات',
          timeAgo: 'قبل 5 أشهر',
          text: 'عملنا تقييم نفسي واختبار ذكاء لابني في المقر، الدقة والأمانة العلمية في التقرير وطريقة التعامل التربوية الهادئة مع الطفل خلتنا نفهم احتياجاته صح لأول مرة. شكراً جزيلاً لحضرتك.',
          ownerReply: 'بارك الله فيكم وفي نجلكم الكريم أستاذ أحمد، شرف لي خدمتكم ونسأل الله له التوفيق والسداد دائماً 🌺🌺',
          ownerReplyTime: 'قبل 5 أشهر',
          topicTag: 'التقييم والفحص النفسي',
        },
        {
          id: 'rev-6',
          author: 'Nourhan Kamal',
          reviewCountLabel: '4 مراجعات',
          timeAgo: 'قبل 6 أشهر',
          text: 'كنت مترددة جداً قبل ما أبدأ جلسات أونلاين، لكن من أول جلسة حسيت بإنصات حقيقي واحترافية عالية جداً. أ. مصطفى بيجمع بين العلم الرصين والجانب الإنساني المريح جداً.',
          ownerReply: 'شكراً جزيلاً لحضرتك أستاذة نورهان، سعيد جداً بأن الجلسات كانت مساحة آمنة ومفيدة لكِ 🌺🌺',
          ownerReplyTime: 'قبل 6 أشهر',
          topicTag: 'جلسات الأونلاين',
        },
        {
          id: 'rev-7',
          author: 'Mahmoud Hassan',
          reviewCountLabel: '7 مراجعات',
          timeAgo: 'قبل 4 أشهر',
          text: 'شخصية محترمة وعلى خلق رفيع وعلم غزير. الجلسة مش مجرد فضفضة، بياخد بإيدك بخطوات عملية وتدريبات معرفية واضحة بتخليك تشوف المشكلة من زاوية مختلفة تماماً.',
          ownerReply: 'أكرمك الله وبارك فيك أستاذ محمود، هذا من فضل الله ثم تعاونكم واجتهادكم في التطبيق 🌺🌺🌺',
          ownerReplyTime: 'قبل 4 أشهر',
          topicTag: 'المنهجية العلمية',
        },
        {
          id: 'rev-8',
          author: 'Sara El-Masry',
          reviewCountLabel: '3 مراجعات',
          timeAgo: 'قبل 7 أشهر',
          text: 'تجربة ممتازة في الإرشاد الأسري وتعديل السلوك، ساعدنا نفهم طبيعة المرحلة العمرية لأولادنا ونتعامل مع العناد وتشتت الانتباه بهدوء ومن غير عصبية. ربنا يجعله في ميزان حسناتك.',
          ownerReply: 'اللهم آمين وإياكم يا رب، ألف شكر لحضرتك وربنا يبارك في أسرتكم الكريمة ويحفظ أولادكم 🌺',
          ownerReplyTime: 'قبل 7 أشهر',
          topicTag: 'الإرشاد الأسري',
        },
        {
          id: 'rev-9',
          author: 'Omar Abdelaziz',
          reviewCountLabel: '4 مراجعات',
          timeAgo: 'قبل 5 أشهر',
          text: 'مقر مريح جداً في الدقي جنب مترو البحوث ومواعيد دقيقة ومحترمة. دكتور مصطفى مستمع جيد جداً ومش بيستعجل في الجلسة وبيتابع باهتمام حقيقي.',
          ownerReply: 'شرف كبير لي أستاذ عمر، أشكرك على كلماتك الطيبة وأتمنى لك دوام العافية والراحة النفسية 🌺🌺',
          ownerReplyTime: 'قبل 5 أشهر',
          topicTag: 'تنظيم المقر',
        },
        {
          id: 'rev-10',
          author: 'Heba Mostafa',
          reviewCountLabel: '9 مراجعات',
          timeAgo: 'قبل 8 أشهر',
          text: 'ورش وبرامج Creatology لتنمية التفكير الإبداعي وألعاب الطاولة الذهنية فرقت جداً مع بنتي في التركيز والثقة بالنفس وحل المشكلات. مجهود علمي وتربوي يُحترم بجد.',
          ownerReply: 'سعيد جداً بتجربة بنوتة حضرتك معانا في Creatology، ربنا يبارك فيها وينفع بها دائماً 🌺🌺🌺',
          ownerReplyTime: 'قبل 8 أشهر',
          topicTag: 'برامج Creatology',
        },
        {
          id: 'rev-11',
          author: 'Khaled Ibrahim',
          reviewCountLabel: 'مراجعتان (2)',
          timeAgo: 'قبل 6 أشهر',
          text: 'أسلوبه في العلاج المعرفي السلوكي للوسواس القهري ونوبات الهلع عملي جداً ومبني على فهم عميق للنفس البشرية. بعد شهور من المعاناة بدأت أستعيد حياتي الطبيعية بفضل الله ثم توجيهاته.',
          ownerReply: 'الحمد لله الذي بنعمته تتم الصالحات، فخور جداً بشجاعتك والتزامك في رحلة التعافي أستاذ خالد 🌺🌺',
          ownerReplyTime: 'قبل 6 أشهر',
          topicTag: 'التعافي والاتزان',
        },
        {
          id: 'rev-12',
          author: 'Yasmin Adel',
          reviewCountLabel: '5 مراجعات',
          timeAgo: 'قبل 3 أشهر',
          text: 'أكتر حاجة مميزة عند أ. مصطفى هي الأمانة المهنية والهدوء اللي بينتقل ليك أول ما تقعد معاه. بيحترم خصوصية المراجع لأقصى درجة وبيقدم نصيحة علمية صادقة وأمينة.',
          ownerReply: 'جزاكِ الله خيراً أستاذة ياسمين، ثقتكم أمانة نعتز بها ونسأل الله أن نكون دائماً عند حسن ظنكم 🌺🌺',
          ownerReplyTime: 'قبل 3 أشهر',
          topicTag: 'الأمانة والخصوصية',
        },
      ],
    },
    creatologySection: {
      kicker: 'مركز Creatology والإنتاج البحثي والأدبي',
      title: 'منصة التفكير الإبداعي والمؤلفات العلمية',
      subtitle: 'يمتد النشاط المهني للأخصائي مصطفى أحمد العزب إلى التأسيس المؤسسي، والترجمة العلمية، والبحث الأكاديمي في علم النفس المعرفي، والكتابة الفكرية.',
      hubStoryTitle: 'مركز Creatology للاستشارات والإبداع (تأسس عام 2021)',
      hubStoryText: 'مبادرة ومركز متخصص يهدف إلى جسر الفجوة بين النظريات المعرفية الحديثة والتطبيقات التربوية والإكلينيكية؛ من خلال توظيف ألعاب الطاولة الذهنية (Mental Board Games) وأدوات التفكير الإبداعي لتنمية المهارات العليا للعقل لدى الأطفال واليافعين والراشدين.',
      hubHighlights: [
        'تصميم برامج تدريبية قائمة على الألعاب الذهنية وتقنية SCAMPER',
        'حاضنة بحثية وتطبيقية لدراسة الإبداع وما وراء الإبداع (Meta-Creativity)',
        'تقديم استشارات نفسية وتربوية متكاملة للأفراد والمؤسسات التعليمية',
      ],
      publicationsHeading: 'المؤلفات، الترجمات، والأبحاث الأكاديمية',
      publications: [
        {
          id: 'pub-trauma-cbt',
          category: 'ترجمة علمية معتمدة · دار يسطرون',
          title: 'كتاب «العلاج المعرفي السلوكي للصدمات والإساءة لدى الأطفال والمراهقين: دليل عملي»',
          publisherOrContext: 'صادر عن دار يسطرون للنشر والتوزيع',
          description: 'ترجمة عربية رصينة لدليل إكلينيكي تطبيقي يزود المعالجين والأخصائيين النفسيين بأدوات العلاج المعرفي السلوكي المتمركز حول الصدمة (TF-CBT) للتعامل مع الأطفال والمراهقين الناجين من الصدمات والإساءات.',
          status: 'منشور ومتاح',
        },
        {
          id: 'pub-master-thesis',
          category: 'رسالة الماجستير · جامعة القاهرة',
          title: '«أثر ألعاب الطاولة الذهنية في تنمية الإبداع وما وراء الإبداع لدى الأطفال»',
          publisherOrContext: 'قسم علم النفس - كلية الآداب، جامعة القاهرة',
          description: 'دراسة تجريبية في علم النفس المعرفي تقيس فاعلية البرامج القائمة على ألعاب الطاولة الذهنية في تنشيط العمليات المعرفية العليا، والمرونة الفكرية، والوعي بما وراء الإبداع لدى الطفل.',
          status: 'بحث أكاديمي محكم',
        },
        {
          id: 'pub-behavioral-addictions',
          category: 'مؤلف علمي · قيد الإعداد',
          title: 'كتاب «الإدمانات السلوكية: قراءة معرفية وإكلينيكية في العصر الرقمي»',
          publisherOrContext: 'مشروع تأليف بحثي وإكلينيكي',
          description: 'يتناول الكتاب آليات الإدمانات السلوكية غير الكيميائية (إدمان الشاشات، الألعاب، والتسوق القهري) من منظور علم النفس المعرفي وأساليب التعافي وبناء الضبط الذاتي.',
          status: 'قيد الإعداد للنشر',
        },
      ],
      intellectualGalleryTitle: 'الرواق الفكري والأدبي',
      intellectualGallerySubtitle: 'كتابات تجمع بين التحليل النفسي، والتأمل الروحي، والأدب الإنساني',
      intellectualStreams: [
        {
          title: 'مقالات الرأي والتحليل النفسي المجتمعي',
          outlet: 'جريدة الشروق · نشرة رابطة الأخصائيين والمعالجين',
          description: 'مقالات دورية تناقش قضايا الصحة النفسية المعاصرة، وتحولات المعنى، والتربية، وعلاقة الفرد بذاته وبالمجتمع بلغة علمية رشيقة.',
        },
        {
          title: 'التأملات النفسية والتصوف الإسلامي',
          outlet: 'أوراق بحثية وتأملية في تزكية النفس',
          description: 'قراءات تقارب بين مفاهيم علم النفس المعرفي والوجودي وبين تراث الحكمة والتصوف في فهم السكينة، والقبول، ومجاهدة النفس.',
        },
        {
          title: 'النصوص الأدبية والسرد الإنساني',
          outlet: 'إصدارات ومقالات وجدانية',
          description: 'نصوص أدبية تستكشف التجربة الإنسانية في الألم، والأمل، والذاكرة، بوصف الكتابة أداة للفهم والتشافي واستعادة المعنى.',
        },
      ],
    },
    policiesSection: {
      kicker: 'السياسات المالية والتنظيمية للجلسات',
      title: 'إطار واضح يضمن الالتزام والاحترام المتبادل للوقت والخصوصية',
      subtitle: 'حرصاً على جودة الخدمة النفسية وانتظام المواعيد لجميع المستفيدين، تخضع الحجوزات للضوابط التنظيمية التالية:',
      items: [
        {
          id: 'policy-deposit',
          number: '01',
          title: 'تأكيد الموعد وسداد المقدم',
          description: 'يتم تأكيد حجز الموعد رسمياً بعد سداد مقدم 50% من قيمة الجلسة عبر تطبيق InstaPay أو المحافظ الإلكترونية أو التحويل البنكي.',
          detail: 'InstaPay · المحافظ الإلكترونية · تحويل بنكي',
        },
        {
          id: 'policy-balance',
          number: '02',
          title: 'سداد المبلغ المتبقي',
          description: 'يُسدَّد باقي قيمة الجلسة نقدياً في المقر عند الحضور للجلسات الحضورية، أو يتم تحويله قبل بدء موعد الجلسة بالنسبة لجلسات الأونلاين.',
          detail: 'نقدياً بالمقر · أو قبل جلسة الأونلاين',
        },
        {
          id: 'policy-reschedule',
          number: '03',
          title: 'سياسة إعادة الجدولة والاعتذار',
          description: 'يمكن تعديل الموعد أو إعادة جدولته دون رسوم إضافية عند الإخطار المسبق قبل الموعد بـ 24 ساعة على الأقل عبر واتساب.',
          detail: 'إخطار مسبق قبل 24 ساعة على الأقل',
        },
        {
          id: 'policy-confidentiality',
          number: '04',
          title: 'السرية التامة والميثاق الأخلاقي',
          description: 'الالتزام الكامل بميثاق الجمعية المصرية للمعالجين النفسيين وحماية خصوصية وسرية بيانات وجلسات المستفيدين بنسبة 100%.',
          detail: 'حماية خصوصية تامة 100%',
        },
      ],
    },
    faqSection: {
      kicker: 'الأسئلة الشائعة (FAQ)',
      title: 'إجابات وافية حول الجلسات، الفحص النفسي، وإجراءات الحجز',
      subtitle: 'كل ما تحتاج معرفته قبل حجز جلستك الأولى مع الأخصائي النفسي مصطفى أحمد العزب.',
      items: [
        {
          id: 'faq-1',
          question: 'ما الفرق بين الفحص النفسي والجلسة الاستشارية أو العلاجية؟',
          answer: 'الجلسة الاستشارية أو العلاجية تركز على الحوار الإكلينيكي المنهجي، وفهم المشكلة الحالية، وبناء خطة علاجية (مثل العلاج المعرفي السلوكي CBT) لتخفيف الأعراض وتطوير مهارات التكيف. أما الفحص والتقييم النفسي فهو إجراء قياسي مقنن يعتمد على تطبيق اختبارات ومقاييس معتمدة (مثل ستانفورد بينيه للذكاء، أو فينلاند، أو المقاييس النيوروسيكولوجية والشخصية) للوصول إلى تشخيص دقيق وتقرير علمي مفصل.',
        },
        {
          id: 'faq-2',
          question: 'ما هي ضمانات سرية الجلسات والبيانات الشخصية؟',
          answer: 'السرية المهنية هي حجر الزاوية في ممارستنا النفسية؛ نلتزم التزاماً صارماً بميثاق الأخلاقيات المهنية للجمعية المصرية للمعالجين النفسيين ورابطة الأخصائيين النفسيين المصرية. جميع المعلومات التي تُذكر داخل الجلسة أو في ملفات التقييم محفوظة بسرية تامة 100% ولا يتم مشاركتها مع أي طرف ثالث تحت أي ظرف دون موافقة المستفيد.',
        },
        {
          id: 'faq-3',
          question: 'هل جلسات الأونلاين عبر الإنترنت بنفس فاعلية الجلسات الحضورية بالمقر؟',
          answer: 'نعم، أثبتت الدراسات العلمية الحديثة والتجربة الإكلينيكية أن الجلسات النفسية عبر الإنترنت (Video / Audio) تحقق نفس الكفاءة العلاجية للجلسات الحضورية في معظم الاضطرابات مثل القلق، والاكتئاب، والوسواس القهري، والإرشاد الأسري، مع توفير الوقت والجهد للمقيمين خارج القاهرة والجيزة أو خارج مصر.',
        },
        {
          id: 'faq-4',
          question: 'ما هي خطوات الحجز والدفع لتأكيد الموعد؟',
          answer: 'تبدأ الخطوة الأولى بالنقر على زر «حجز عبر واتساب» لاختيار نوع الخدمة وتحديد الموعد والمقر المناسب (الدقي، المهندسين، حدائق الأهرام، أو أونلاين). بعد الاتفاق على الموعد، يتم تحويل مقدم 50% عبر InstaPay أو المحفظة الإلكترونية لتأكيد الحجز نهائياً، ويُسدد المتبقي في المقر أو قبل جلسة الأونلاين.',
        },
      ],
    },
    contactSection: {
      kicker: 'الفروع وعناوين المقرات والتواصل المباشر',
      title: 'اختر المقر الأقرب إليك أو احجز جلستك أونلاين',
      subtitle: 'نتشرف باستقبالكم في ثلاثة مقرات بمحافظة الجيزة (الدقي، المهندسين، وحدائق الأهرام) بالإضافة إلى الجلسات عبر الإنترنت من أي مكان.',
      branches: [
        {
          id: 'branch-dokki',
          name: 'مقر الدقي',
          area: 'الدقي · محافظة الجيزة',
          address: '3 شارع الأنصار، قسم الدقي، الجيزة (الرمز البريدي 12519)',
          landmark: 'بالقرب من محطة مترو البحوث',
          hours: 'الحجز بموعد مسبق · تنسيق مدار الساعة عبر واتساب',
          mapUrl: GOOGLE_MAPS_URL,
          whatsappInquiryText: 'حجز جلسة في مقر الدقي (شارع الأنصار - مترو البحوث)',
        },
        {
          id: 'branch-mohandessin',
          name: 'مقر المهندسين',
          area: 'المهندسين · محافظة الجيزة',
          address: '105 شارع السودان، المهندسين، الجيزة',
          landmark: 'موقع مركزي يسهل الوصول إليه من مختلف مناطق القاهرة والجيزة',
          hours: 'الحجز بموعد مسبق عبر واتساب أو الهاتف',
          mapUrl: GOOGLE_MAPS_URL,
          whatsappInquiryText: 'حجز جلسة في مقر المهندسين (105 شارع السودان)',
        },
        {
          id: 'branch-creatology',
          name: 'مركز Creatology',
          area: 'حدائق الأهرام · محافظة الجيزة',
          address: 'حدائق الأهرام، الجيزة',
          landmark: 'المقر الرئيسي لبرامج تنمية التفكير الإبداعي والجلسات والتقييمات',
          hours: 'الحجز بموعد مسبق للبرامج الفردية والمجموعات',
          mapUrl: GOOGLE_MAPS_URL,
          whatsappInquiryText: 'حجز جلسة أو برنامج في مركز Creatology بحدائق الأهرام',
        },
      ],
      directChannelsTitle: 'قنوات التواصل الرسمية المباشرة',
      phoneLabel: 'الهاتف والواتساب الموحد للحجز',
      emailLabel: 'البريد الإلكتروني الرسمي',
      facebookLabel: 'الصفحة الرسمية على فيسبوك',
      facebookName: 'مصطفى العزب للاستشارات النفسية | Creatology',
      bookLocationCta: 'احجز في هذا المقر عبر واتساب',
    },
    footer: {
      medicalDisclaimerTitle: 'تنويه مهني وأخلاقي هام',
      medicalDisclaimerText: 'الموقع لا يقدم وصفات دوائية طبية أو خدمات طوارئ نفسية عاجلة. جميع الخدمات المقدمة تندرج ضمن الاستشارات النفسية، والعلاج المعرفي السلوكي، والتقييم الإكلينيكي والتربوي.',
      emergencyProtocolTitle: 'بروتوكول الطوارئ النفسية الحرجة',
      emergencyProtocolText: 'في حالات الطوارئ النفسية الحرجة داخل مصر، يُرجى الاتصال فوراً بالخط الساخن للأمانة العامة للصحة النفسية: 16328 أو مراجعة أقرب مستشفى.',
      hotlineNumber: '16328',
      copyright: '© 2026 مصطفى أحمد العزب (Mostafa Elazab). جميع الحقوق محفوظة.',
    },
  },
  en: {
    meta: {
      brandName: 'Mostafa Elazab | مصطفى العزب',
      brandFull: 'Mostafa Ahmed Elazab',
      strictTitle: 'Psychologist | Cognitive Psychology Researcher | Author',
      langSwitchLabel: 'AR',
      directCallLabel: 'Direct Call',
      whatsappLabel: 'WhatsApp',
    },
    nav: {
      about: 'About',
      services: 'Services',
      reviews: 'Google Reviews',
      creatology: 'Creatology & Research',
      policies: 'Policies & Contact',
    },
    hero: {
      kicker: 'Psychologist | Cognitive Psychology Researcher | Author',
      name: 'Mostafa Ahmed Elazab',
      headline: 'A dedicated sanctuary for restoring psychological balance, cultivating thought, and reclaiming human meaning.',
      lead: 'Evidence-based clinical and cognitive psychological practice grounded in deep empathetic listening—guiding adults, adolescents, and children through anxiety, trauma recovery, clinical assessment, and cognitive resilience in-clinic or online.',
      primaryCta: 'Book Consultation via WhatsApp',
      secondaryCta: 'Direct Phone Call',
      generalWhatsappText: 'Hello Mr. Mostafa, I would like to inquire about booking a session',
      imageAlt: 'Calm clinical consultation room of Psychologist Mostafa Ahmed Elazab',
      imageCaption: 'A serene, confidential therapeutic space designed for emotional grounding and deep focus',
      credentials: [
        {
          title: "Master's Researcher in Cognitive Psychology",
          subtitle: 'Faculty of Arts — Cairo University',
        },
        {
          title: 'Member of the Egyptian Association for Psychotherapists',
          subtitle: 'And Member of the Egyptian Psychological Association (RANM)',
        },
        {
          title: 'Founder of Creatology Center',
          subtitle: 'For Psychological Consultation & Creative Thinking since 2021',
        },
        {
          title: '7+ Years of Clinical Practice',
          subtitle: 'In Psychological Counseling, Clinical & Neuropsychological Assessment',
        },
      ],
    },
    about: {
      kicker: 'Clinical Methodology & Academic Profile',
      title: 'Bridging Rigorous Cognitive Science with Compassionate Clinical Practice',
      summary: 'Mostafa Ahmed Elazab — Psychologist | Cognitive Psychology Researcher | Author',
      paragraphs: [
        'Psychological practice with Mostafa Ahmed Elazab views the human being as an integrated whole rather than isolated symptoms. Standardized Cognitive Behavioral Therapy (CBT) and psychometric diagnostics are paired with deep sensitivity to each client’s cultural, emotional, and existential context.',
        'Across more than seven years of clinical work and assessment—including serving as a Psychologist at Heliopolis University and founding the Creatology Center—his work empowers adults, adolescents, and families to restructure limiting cognitive patterns, recover emotional equilibrium, and nurture higher-order creative thinking.',
      ],
      pillars: [
        {
          title: 'Evidence-Based Clinical Protocols',
          detail: 'Grounded in structured Cognitive Behavioral Therapy (CBT) and internationally standardized psychometric and neuropsychological scales.',
        },
        {
          title: 'Non-Judgmental Empathetic Space',
          detail: 'Unconditional positive regard, strict 100% confidentiality, and attentive follow-up support between sessions.',
        },
        {
          title: 'Cognitive & Meta-Creative Growth',
          detail: 'Connecting emotional healing with cognitive flexibility, structured problem-solving, and personal meaning reconstruction.',
        },
      ],
    },
    servicesSection: {
      kicker: 'Clinical & Psychological Services',
      title: 'Specialized Consultation & Assessment Programs',
      subtitle: 'All 6 core services are delivered under strict ethical standards and available both in-clinic across Giza branches and online worldwide.',
      items: [
        {
          id: 'individual-therapy',
          number: '01',
          title: 'Individual Psychological Consultations & Therapy',
          subtitle: 'For Adults & Adolescents',
          description: 'Structured one-on-one psychotherapy addressing generalized anxiety, panic attacks, depression, Obsessive-Compulsive Disorder (CBT), trauma recovery, and life transitions.',
          highlights: [
            'Cognitive Behavioral Therapy (CBT) for Anxiety & OCD',
            'Trauma-focused counseling and panic attack management',
            'Overcoming burnout, existential stress, and emotional overwhelm',
          ],
          modes: 'In-Clinic · Online Consultation',
          whatsappServiceName: 'Individual Psychological Consultations & Therapy',
          ctaLabel: 'Book Individual Session via WhatsApp',
        },
        {
          id: 'clinical-assessment',
          number: '02',
          title: 'Clinical & Psychological Assessment',
          subtitle: 'Standardized Psychometrics & Diagnostic Reports',
          description: 'Comprehensive diagnostic testing using accredited intelligence scales (Stanford-Binet 5th Edition, Vineland Adaptive Behavior Scales), neuropsychological evaluations, and formal clinical reports.',
          highlights: [
            'Stanford-Binet Intelligence Scales & Vineland Adaptive Behavior testing',
            'Neuropsychological assessment for attention, memory, and executive functions',
            'Comprehensive written diagnostic reports for schools and institutions',
          ],
          modes: 'In-Clinic · Online Consultation (Selected Assessments)',
          whatsappServiceName: 'Clinical & Psychological Assessment',
          ctaLabel: 'Inquire About Clinical Assessment',
        },
        {
          id: 'child-interventions',
          number: '03',
          title: 'Child Behavioral & Cognitive Interventions',
          subtitle: 'Developmental & Emotional Regulation Support',
          description: 'Evidence-based cognitive and behavioral intervention plans for Attention-Deficit/Hyperactivity Disorder (ADHD), Autism Spectrum Disorder, behavior modification, and emotional regulation.',
          highlights: [
            'ADHD cognitive training, attention enhancement, and impulse control',
            'Tailored behavior modification and social skills development plans',
            'Helping children recognize, regulate, and safely express emotions',
          ],
          modes: 'In-Clinic · Online Follow-Up',
          whatsappServiceName: 'Child Behavioral & Cognitive Interventions',
          ctaLabel: 'Book Child Evaluation or Session',
        },
        {
          id: 'family-counseling',
          number: '04',
          title: 'Family Counseling & Parental Guidance',
          subtitle: 'Empowering Parents & Restoring Family Harmony',
          description: 'Dedicated guidance sessions equipping parents with scientific tools to navigate behavioral challenges, adolescent dynamics, and healthy family communication.',
          highlights: [
            'Practical strategies for adolescent communication and behavioral boundaries',
            'Positive parenting frameworks free from harshness or over-permissiveness',
            'Family and marital counseling to restore mutual understanding at home',
          ],
          modes: 'In-Clinic · Online Consultation',
          whatsappServiceName: 'Family Counseling & Parental Guidance',
          ctaLabel: 'Book Family Counseling Session',
        },
        {
          id: 'creative-thinking',
          number: '05',
          title: 'Creative & Critical Thinking Development',
          subtitle: 'Creatology Cognitive & Mental Programs',
          description: 'Specialized cognitive enrichment programs utilizing Mental Board Games and the SCAMPER technique to cultivate divergent thinking, critical analysis, and meta-creativity.',
          highlights: [
            'Hands-on cognitive training through curated Mental Board Games',
            'Applied SCAMPER workshops for creative problem-solving and imagination',
            'Logical reasoning, strategic planning, and decision-making for youth',
          ],
          modes: 'In-Clinic · Online Consultation',
          whatsappServiceName: 'Creative & Critical Thinking Development',
          ctaLabel: 'Inquire About Thinking Programs',
        },
        {
          id: 'corporate-school-training',
          number: '06',
          title: 'Corporate & School Training Programs',
          subtitle: 'Specialized Workshops & Educator Capacity Building',
          description: 'Custom workshops and training programs for schools, educational leaders, and organizations focused on psychological support, creative pedagogy, and mental well-being.',
          highlights: [
            'Training educators and school counselors on early psychological support',
            'Interactive institutional workshops on workplace mental health & resilience',
            'Curriculum design for creative and critical thinking enrichment in schools',
          ],
          modes: 'On-Site / In-Clinic · Online Webinars',
          whatsappServiceName: 'Corporate & School Training Programs',
          ctaLabel: 'Request Institutional Training',
        },
      ],
    },
    reviewsSection: {
      kicker: 'Verified Google Maps Testimonials',
      title: '12 Five-Star Client Reviews from Google Maps',
      subtitle: 'Rated 4.9 out of 5 stars across 191 verified reviews on Google Maps for Mostafa Elazab’s Dokki clinic (next to El Bohouth Metro Station).',
      ratingScore: '4.9',
      totalReviewsCount: '191 Verified Reviews',
      googleMapsLabel: 'Google Maps · Dokki Clinic (3 El Ansar St, next to El Bohouth Metro)',
      viewOnMapsCta: 'View All Reviews on Google Maps',
      ownerReplyLabel: 'Response from the Owner (Mostafa Elazab)',
      verifiedLabel: 'Verified 5-Star Review',
      items: [
        {
          id: 'rev-1',
          author: 'Mohammed Fathi',
          reviewCountLabel: '3 reviews',
          timeAgo: '5 months ago',
          text: 'Dr. Mostafa El-Azzab is a wonderful person—knowledgeable, of excellent character, and deeply religious.',
          secondaryText: 'دكتور مصطفى العزب . شخص رائع علما و خلقا و دينا',
          ownerReply: 'May God bless you, protect you, and honor you in this life and the hereafter. I pray to God Almighty that I am worthy of your kind words 🌺🌺🌺',
          ownerReplyTime: '4 months ago',
          topicTag: 'Knowledge & Character',
        },
        {
          id: 'rev-2',
          author: 'Rania Soliman',
          reviewCountLabel: '6 reviews',
          timeAgo: '4 months ago',
          text: 'Mr. Mostafa is very respectful, deeply comforting, and an excellent listener... I had just one session with him and afterwards he followed up with me on WhatsApp and told me if I needed to consult him on anything I could reach out anytime... Very optimistic about upcoming sessions. May God reward you.',
          ownerReply: 'Thank you so much, truly. I hope I have fulfilled even a small part of my duty, and may God bless you always 🌺🌺',
          ownerReplyTime: '4 months ago',
          topicTag: 'Listening & Follow-up',
        },
        {
          id: 'rev-3',
          author: 'Aly Mohamed',
          reviewCountLabel: '2 reviews',
          timeAgo: '4 months ago',
          text: 'My very first session with Mostafa—I honestly felt so comfortable speaking with him. Extremely skilled, his words are reassuring, and he makes the person in front of him feel genuine peace and calm. May God grant him success ❤',
          ownerReply: 'Thank you so much Mr. Aly, wishing you complete psychological well-being and quality of life 🌺🌺🌺',
          ownerReplyTime: '3 months ago',
          topicTag: 'Calm & Reassurance',
        },
        {
          id: 'rev-4',
          author: 'Mariam Abdelrahman',
          reviewCountLabel: '5 reviews',
          timeAgo: '3 months ago',
          text: 'One of the classiest and most ethical professionals I have ever met in the psychological field. Mr. Mostafa has a remarkable ability to untangle complex thoughts calmly and without any judgment. The sessions made a huge difference in managing my anxiety.',
          ownerReply: 'A testimony I deeply cherish, Ms. Mariam. Grateful for your trust and wishing you lasting serenity and balance 🌺',
          ownerReplyTime: '3 months ago',
          topicTag: 'Anxiety & CBT',
        },
        {
          id: 'rev-5',
          author: 'Ahmed El-Shenawy',
          reviewCountLabel: '8 reviews',
          timeAgo: '5 months ago',
          text: 'We completed a clinical psychological assessment and IQ test for my son at the clinic. The scientific precision of the report and his calm, warm way of interacting with our child helped us truly understand his needs for the first time.',
          ownerReply: 'May God bless you and your son, Mr. Ahmed. It was an honor serving your family, wishing him continued success 🌺🌺',
          ownerReplyTime: '5 months ago',
          topicTag: 'Clinical Assessment',
        },
        {
          id: 'rev-6',
          author: 'Nourhan Kamal',
          reviewCountLabel: '4 reviews',
          timeAgo: '6 months ago',
          text: 'I was hesitant before starting online sessions, but from the very first appointment I experienced genuine listening and exceptional professionalism. Mr. Mostafa combines solid scientific depth with a deeply comforting human presence.',
          ownerReply: 'Thank you very much Ms. Nourhan, I am truly glad the sessions provided a safe and beneficial space for you 🌺🌺',
          ownerReplyTime: '6 months ago',
          topicTag: 'Online Sessions',
        },
        {
          id: 'rev-7',
          author: 'Mahmoud Hassan',
          reviewCountLabel: '7 reviews',
          timeAgo: '4 months ago',
          text: 'A person of high ethics and deep scholarship. The session is not mere venting—he guides you with structured cognitive exercises and practical steps that help you see your challenges from an entirely new perspective.',
          ownerReply: 'May God honor and bless you Mr. Mahmoud. That is by God’s grace and your dedicated commitment to applying the exercises 🌺🌺🌺',
          ownerReplyTime: '4 months ago',
          topicTag: 'Structured Methodology',
        },
        {
          id: 'rev-8',
          author: 'Sara El-Masry',
          reviewCountLabel: '3 reviews',
          timeAgo: '7 months ago',
          text: 'An outstanding experience in family counseling and behavior modification. He helped us understand our children’s developmental stage and handle stubbornness and attention difficulties calmly without stress.',
          ownerReply: 'Thank you so much Ms. Sara, may God bless your family and protect your children always 🌺',
          ownerReplyTime: '7 months ago',
          topicTag: 'Family Counseling',
        },
        {
          id: 'rev-9',
          author: 'Omar Abdelaziz',
          reviewCountLabel: '4 reviews',
          timeAgo: '5 months ago',
          text: 'Very peaceful clinic in Dokki right next to El Bohouth Metro Station with punctual, respectful scheduling. Mr. Mostafa is a dedicated listener who never rushes a session and follows up with sincere care.',
          ownerReply: 'It is a great honor Mr. Omar. Thank you for your kind words and wishing you lasting wellness and peace of mind 🌺🌺',
          ownerReplyTime: '5 months ago',
          topicTag: 'Clinic Experience',
        },
        {
          id: 'rev-10',
          author: 'Heba Mostafa',
          reviewCountLabel: '9 reviews',
          timeAgo: '8 months ago',
          text: 'Creatology’s creative thinking workshops and mental board games made a tremendous difference for my daughter in focus, self-confidence, and problem-solving. Truly admirable scientific and educational effort.',
          ownerReply: 'Delighted by your daughter’s experience with us at Creatology! May God bless her and grant her bright success 🌺🌺🌺',
          ownerReplyTime: '8 months ago',
          topicTag: 'Creatology Programs',
        },
        {
          id: 'rev-11',
          author: 'Khaled Ibrahim',
          reviewCountLabel: '2 reviews',
          timeAgo: '6 months ago',
          text: 'His Cognitive Behavioral Therapy approach for OCD and panic attacks is deeply practical and rooted in a profound understanding of human psychology. After months of struggle, I began regaining my normal life.',
          ownerReply: 'Praise be to God. I am very proud of your courage and commitment throughout your recovery journey, Mr. Khaled 🌺🌺',
          ownerReplyTime: '6 months ago',
          topicTag: 'OCD & Recovery',
        },
        {
          id: 'rev-12',
          author: 'Yasmin Adel',
          reviewCountLabel: '5 reviews',
          timeAgo: '3 months ago',
          text: 'What stands out most about Mr. Mostafa is his professional integrity and the calm atmosphere you feel the moment you sit down. He respects client privacy to the highest degree and gives honest, grounded guidance.',
          ownerReply: 'Thank you kindly Ms. Yasmin. Your trust is a responsibility we deeply value, and we pray to always meet your expectations 🌺🌺',
          ownerReplyTime: '3 months ago',
          topicTag: 'Ethics & Privacy',
        },
      ],
    },
    creatologySection: {
      kicker: 'Creatology Hub & Research Showcase',
      title: 'Creative Thinking Platform & Academic Publications',
      subtitle: 'Beyond clinical sessions, Mostafa Ahmed Elazab leads cognitive psychology research, clinical translation, and intellectual writing.',
      hubStoryTitle: 'Creatology Center for Consultation & Creativity (Founded 2021)',
      hubStoryText: 'An innovative platform bridging modern cognitive psychology research with clinical and educational practice—utilizing structured Mental Board Games and creative thinking frameworks (including SCAMPER) to cultivate executive functioning and meta-creativity.',
      hubHighlights: [
        'Cognitive enrichment programs built around Mental Board Games & SCAMPER',
        'Applied research incubator studying Creativity and Meta-Creativity in youth',
        'Integrated psychological and educational consulting for families and schools',
      ],
      publicationsHeading: 'Books, Translations & Academic Research',
      publications: [
        {
          id: 'pub-trauma-cbt',
          category: 'Accredited Translation · Dar Yasturoon',
          title: 'Book: "Cognitive Behavioral Therapy for Trauma and Abuse in Children and Adolescents: A Practical Guide"',
          publisherOrContext: 'Published by Dar Yasturoon for Publishing & Distribution',
          description: 'An authoritative Arabic translation providing clinicians and psychologists with structured Trauma-Focused CBT (TF-CBT) protocols for supporting children and adolescents recovering from trauma and abuse.',
          status: 'Published',
        },
        {
          id: 'pub-master-thesis',
          category: "Master's Thesis · Cairo University",
          title: '"The Impact of Mental Board Games on Developing Creativity and Meta-Creativity in Children"',
          publisherOrContext: 'Department of Psychology — Faculty of Arts, Cairo University',
          description: 'Empirical cognitive psychology research investigating how structured mental board games stimulate higher-order executive functions, divergent thinking, and meta-creative awareness in children.',
          status: 'Peer-Reviewed Academic Research',
        },
        {
          id: 'pub-behavioral-addictions',
          category: 'Upcoming Book · In Preparation',
          title: 'Book: "Behavioral Addictions: A Cognitive and Clinical Perspective in the Digital Age"',
          publisherOrContext: 'Clinical & Cognitive Research Monograph',
          description: 'Explores non-substance behavioral addictions (digital compulsion, gaming, and compulsive habits) through cognitive psychology frameworks and practical self-regulation protocols.',
          status: 'In Preparation',
        },
      ],
      intellectualGalleryTitle: 'Intellectual & Literary Gallery',
      intellectualGallerySubtitle: 'Essays and reflections connecting psychology, spiritual wisdom, and human meaning',
      intellectualStreams: [
        {
          title: 'Opinion Essays & Cultural Psychology',
          outlet: 'Al-Shorouk Newspaper · Therapists Association Bulletin',
          description: 'Regular columns examining contemporary mental health challenges, parenting, cognitive resilience, and the search for meaning in modern life.',
        },
        {
          title: 'Psychological Reflections & Sufism',
          outlet: 'Contemplative & Interdisciplinary Essays',
          description: 'Explorations bridging cognitive and existential psychology with classical Sufi wisdom on inner stillness, acceptance, and self-refinement.',
        },
        {
          title: 'Literary Prose & Human Narrative',
          outlet: 'Creative & Reflective Writings',
          description: 'Literary texts delving into memory, healing, and human vulnerability—treating expressive writing as a pathway toward psychological integration.',
        },
      ],
    },
    policiesSection: {
      kicker: 'Practice Policies (Financial & Organizational)',
      title: 'Clear Guidelines Ensuring Mutual Commitment & Complete Privacy',
      subtitle: 'To maintain the highest standard of care and dedicated time slots for every client, appointments follow four transparent policies:',
      items: [
        {
          id: 'policy-deposit',
          number: '01',
          title: 'Appointment Confirmation Deposit',
          description: 'Appointments are officially confirmed upon paying a 50% deposit via InstaPay, mobile e-wallets, or bank transfer.',
          detail: 'InstaPay · E-Wallets · Bank Transfer',
        },
        {
          id: 'policy-balance',
          number: '02',
          title: 'Remaining Balance Settlement',
          description: 'The remaining 50% balance is paid in cash at the clinic for in-person sessions, or transferred prior to the session start time for online consultations.',
          detail: 'Cash In-Clinic · Or Prior to Online Session',
        },
        {
          id: 'policy-reschedule',
          number: '03',
          title: 'Rescheduling Policy',
          description: 'Appointments can be rescheduled smoothly by notifying us at least 24 hours in advance via WhatsApp.',
          detail: 'Minimum 24-Hour Advance Notice',
        },
        {
          id: 'policy-confidentiality',
          number: '04',
          title: 'Strict 100% Confidentiality',
          description: 'Full adherence to the ethical charter of the Egyptian Association for Psychotherapists, safeguarding client privacy and session records 100%.',
          detail: '100% Ethical & Clinical Privacy',
        },
      ],
    },
    faqSection: {
      kicker: 'Frequently Asked Questions (FAQ)',
      title: 'Clear Answers About Sessions, Assessments & Booking Steps',
      subtitle: 'Everything you need to know before scheduling your consultation with Psychologist Mostafa Ahmed Elazab.',
      items: [
        {
          id: 'faq-1',
          question: 'What is the difference between a psychological assessment and a consultation session?',
          answer: 'A consultation or therapy session focuses on structured clinical dialogue, understanding current emotional or behavioral challenges, and applying therapeutic techniques (such as CBT) for recovery. A clinical assessment involves administering standardized psychometric or neuropsychological scales (such as Stanford-Binet IQ or Vineland scales) to produce an objective diagnostic profile and formal written report.',
        },
        {
          id: 'faq-2',
          question: 'How is the confidentiality of sessions and personal data guaranteed?',
          answer: 'Confidentiality is the foundation of our practice. We strictly adhere to the Code of Ethics of the Egyptian Association for Psychotherapists. Every conversation, assessment result, and personal record is 100% confidential and is never shared with any third party without explicit client consent.',
        },
        {
          id: 'faq-3',
          question: 'Are online sessions as effective as in-clinic sessions?',
          answer: 'Yes. Extensive clinical research confirms that structured online psychotherapy (video or audio) is equally effective as in-person sessions for anxiety, depression, OCD, parental guidance, and cognitive restructuring—offering accessibility and comfort for clients across Egypt and abroad.',
        },
        {
          id: 'faq-4',
          question: 'What are the exact steps for booking and payment?',
          answer: 'Click any "Book via WhatsApp" button to send a pre-filled message with your preferred service. Our coordination team will help you select a convenient time slot and branch (Dokki, Mohandessin, Hadayek El-Ahram, or Online). A 50% deposit via InstaPay, e-wallet, or bank transfer confirms your slot, with the remaining balance settled at the clinic or prior to an online session.',
        },
      ],
    },
    contactSection: {
      kicker: 'Practice Locations & Direct Contact',
      title: 'Visit Our Clinics in Giza or Schedule Online',
      subtitle: 'Serving clients across three accessible locations in Dokki, Mohandessin, and Hadayek El-Ahram, alongside online consultations.',
      branches: [
        {
          id: 'branch-dokki',
          name: 'Dokki Branch',
          area: 'Dokki · Giza Governorate',
          address: '3 El Ansar St, Dokki, Giza 12519, Egypt',
          landmark: 'Directly next to El Bohouth Metro Station',
          hours: 'By Prior Appointment · 24/7 WhatsApp Coordination',
          mapUrl: GOOGLE_MAPS_URL,
          whatsappInquiryText: 'Booking an appointment at Dokki Branch (3 El Ansar St - Bohouth Metro)',
        },
        {
          id: 'branch-mohandessin',
          name: 'Mohandessin Branch',
          area: 'Mohandessin · Giza Governorate',
          address: '105 El Sudan St, Mohandessin, Giza, Egypt',
          landmark: 'Central location easily accessible from Cairo & Giza',
          hours: 'By Prior Appointment via WhatsApp or Phone',
          mapUrl: GOOGLE_MAPS_URL,
          whatsappInquiryText: 'Booking an appointment at Mohandessin Branch (105 El Sudan St)',
        },
        {
          id: 'branch-creatology',
          name: 'Creatology Center',
          area: 'Hadayek El-Ahram · Giza Governorate',
          address: 'Hadayek El-Ahram, Giza, Egypt',
          landmark: 'Main hub for Creatology cognitive programs, assessments & consultations',
          hours: 'By Prior Appointment for Individuals & Groups',
          mapUrl: GOOGLE_MAPS_URL,
          whatsappInquiryText: 'Booking a session or program at Creatology Center (Hadayek El-Ahram)',
        },
      ],
      directChannelsTitle: 'Official Direct Contact Channels',
      phoneLabel: 'Unified Phone & WhatsApp Booking Line',
      emailLabel: 'Official Email Address',
      facebookLabel: 'Official Facebook Page',
      facebookName: 'مصطفى العزب للاستشارات النفسية | Creatology',
      bookLocationCta: 'Book at This Branch via WhatsApp',
    },
    footer: {
      medicalDisclaimerTitle: 'Clinical & Ethical Disclaimer',
      medicalDisclaimerText: 'This website does not provide medical psychiatric prescriptions or acute emergency hospitalization services. All services are strictly within the scope of licensed psychological counseling, Cognitive Behavioral Therapy (CBT), and psychometric assessment.',
      emergencyProtocolTitle: 'Mental Health Emergency Protocol (Egypt)',
      emergencyProtocolText: 'In acute mental health emergencies within Egypt, please immediately contact the General Secretariat of Mental Health Hotline at 16328 or visit the nearest hospital.',
      hotlineNumber: '16328',
      copyright: '© 2026 Mostafa Ahmed Elazab (مصطفى العزب). All rights reserved.',
    },
  },
};
