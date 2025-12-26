import { Translations } from './types';

/** Fix: Simplify the TRANSLATIONS type to just Translations now that the interface is complete */
export const TRANSLATIONS: Record<'en' | 'ar', Translations> = {
  en: {
    companyName: 'Sadeem.',
    nav: {
      services: 'Expertise',
      portfolio: 'Lab',
      process: 'Process',
      contact: 'Consult',
    },
    hero: {
      badge: 'Riyadh R&D Studio',
      title: 'Architecting the Unseen Digital Future',
      subtitle: 'Premium software engineering for the Vision 2030 landscape. We build non-linear solutions for linear problems.',
      ctaPrimary: 'Begin Sequence',
      ctaSecondary: 'System Archives',
    },
    services: {
      title: 'Core Modalities',
      items: [
        { title: 'Neural Systems', description: 'Deep-logic LLM integrations for Saudi enterprises.', icon: 'Cpu' },
        { title: 'Sovereign Cloud', description: 'Zero-trust architecture within local jurisdictions.', icon: 'Shield' },
        { title: 'Spatial Interfaces', description: 'AR/VR software for monumental real estate.', icon: 'Eye' },
        { title: 'Distributed Ledgers', description: 'Immutable logistics tracking for supply chains.', icon: 'Lock' },
        { title: 'Cyber Shield', description: 'National Security Agency (NCA) compliance auditing.', icon: 'Shield' },
        { title: 'IoT Networks', description: 'Smart city connectivity for metropolitan hubs.', icon: 'Zap' },
        { title: 'E-com Pro', description: 'High-velocity commerce for regional retail.', icon: 'Shopping' },
        { title: 'Legacy Port', description: 'Modernizing government infrastructure with ease.', icon: 'Refresh' },
      ],
    },
    process: {
      title: 'The Sadeem Sequence',
      steps: [
        { title: 'Discovery', desc: 'Analyzing latent digital needs and regional compliance.' },
        { title: 'Architecture', desc: 'Blueprint generation for scalable, zero-trust infrastructure.' },
        { title: 'Engineering', desc: 'High-velocity development using localized tech nodes.' },
        { title: 'Deployment', desc: 'Seamless migration to sovereign cloud clusters.' }
      ]
    },
    tech: ['Rust', 'Golang', 'Kubernetes', 'TensorFlow', 'React Native', 'Hyperledger', 'PostgreSQL', 'Docker'],
    portfolio: {
      title: 'Active Protocols',
      items: [
        { 
          id: 'khamsin',
          title: 'Project Khamsin', 
          category: 'Atmospheric AI', 
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
          description: 'A predictive atmospheric engine for desert renewable grids.',
          techStack: ['Python', 'TensorFlow', 'Kubernetes', 'AWS SA-East'],
          challenge: 'Predicting extreme sandstorm impact on solar arrays with 99.8% accuracy.',
          solution: 'Proprietary temporal neural networks integrated with satellite telemetry.'
        },
        { 
          id: 'mirage',
          title: 'Mirage OS', 
          category: 'Spatial Reality', 
          image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200',
          description: 'A spatial computing layer for historical preservation.',
          techStack: ['C++', 'Unreal Engine 5', 'LiDAR', 'Swift'],
          challenge: 'Rendering billions of voxels in real-time for archaeological sites.',
          solution: 'Occlusion-culling algorithms optimized for mobile-spatial hardware.'
        },
        { 
          id: 'oasis',
          title: 'Oasis Nexus', 
          category: 'Resource Logic', 
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
          description: 'Autonomous water-cycle management for future cities.',
          techStack: ['Go', 'Rust', 'Hyperledger', 'Grafana'],
          challenge: 'Managing national-scale desalination distribution with zero downtime.',
          solution: 'Fault-tolerant microservices mesh with automated recovery protocols.'
        },
        { 
          id: 'aether',
          title: 'Aether Grid', 
          category: 'Energy Web', 
          image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1200',
          description: 'Decentralized energy trading for Neom districts.',
          techStack: ['Solidity', 'React', 'Node.js', 'Docker'],
          challenge: 'Enabling peer-to-peer solar trading across 50,000 nodes.',
          solution: 'Optimistic rollup L2 solution with sub-second finality.'
        },
      ],
    },
    footer: {
      tagline: 'Obsidian Grade Software',
      hq: 'Riyadh HQ / Vision 2030',
      social: 'Network',
      legal: 'Legal',
    },
    reviews: [
      { name: 'Dr. Faisal Al-Saud', role: 'Chief of Innovation', text: 'Sadeem provides a level of technical depth that is rare even in global hubs. Their architecture is future-proof.', avatar: 'https://i.pravatar.cc/150?u=faisal' },
      { name: 'Noura Al-Qasim', role: 'VP, Digital Transformation', text: 'The liquid glass UI they developed for our control centers became the industry standard overnight.', avatar: 'https://i.pravatar.cc/150?u=noura' },
      { name: 'Eng. Omar Bakri', role: 'Head of NEOM Software', text: 'Engineering precision combined with an elite aesthetic sense. They are the architects of the new horizon.', avatar: 'https://i.pravatar.cc/150?u=omar' }
    ],
    /** Fix: Add AI assistant translations for English */
    ai: {
      button: 'Voice AI Consultant',
      heading: 'Sadeem Neural Assistant',
      instruction: 'You are a technical consultant for Sadeem, a premium software engineering R&D studio in Riyadh. Help clients understand our expertise in Vision 2030 tech. We specialize in AI, Cloud, Spatial interfaces, Blockchain, Cyber security, IoT, and E-commerce.',
      statusActive: 'Listening for sequence...',
      statusConnecting: 'Establishing secure link...',
      idleText: 'Speak to initiate the AI sequence.'
    },
  },
  ar: {
    companyName: 'سديم.',
    nav: {
      services: 'الخبرات',
      portfolio: 'المختبر',
      process: 'العملية',
      contact: 'استشارة',
    },
    hero: {
      badge: 'استوديو الرياض للأبحاث والتطوير',
      title: 'نصيغ المستقبل الرقمي غير المرئي',
      subtitle: 'هندسة برمجيات متميزة لمشهد رؤية 2030. نبني حلولاً غير خطية للمشكلات المعقدة.',
      ctaPrimary: 'بدء التسلسل',
      ctaSecondary: 'أرشيف النظام',
    },
    services: {
      title: 'الأنماط الجوهرية',
      items: [
        { title: 'الأنظمة العصبية', description: 'تكاملات النماذج اللغوية العميقة للشركات السعودية.', icon: 'Cpu' },
        { title: 'السحابة السيادية', description: 'معمارية ثقة صفرية داخل الحدود المحلية.', icon: 'Shield' },
        { title: 'واجهات مكانية', description: 'برمجيات AR/VR للعقارات الكبرى.', icon: 'Eye' },
        { title: 'سجلات موزعة', description: 'تتبع لوجستي غير قابل للتغيير لسلاسل التوريد.', icon: 'Lock' },
        { title: 'درع الأمن', description: 'تدقيق الامتثال لهيئة الأمن السيبراني (NCA).', icon: 'Shield' },
        { title: 'شبكات IoT', description: 'اتصال المدن الذكية للمراكز الحضرية.', icon: 'Zap' },
        { title: 'تجارة احترافية', description: 'تجارة عالية السرعة لقطاع التجزئة الإقليمي.', icon: 'Shopping' },
        { title: 'تحديث الأنظمة', description: 'عصرنة البنية التحتية الحكومية بكل سهولة.', icon: 'Refresh' },
      ],
    },
    process: {
      title: 'تسلسل سديم',
      steps: [
        { title: 'الاستكشاف', desc: 'تحليل الاحتياجات الرقمية الكامنة والامتثال الإقليمي.' },
        { title: 'المعمارية', desc: 'إنشاء مخططات لبنية تحتية قابلة للتوسع وثقة صفرية.' },
        { title: 'الهندسة', desc: 'تطوير عالي السرعة باستخدام عقد تقنية محلية.' },
        { title: 'النشر', desc: 'انتقال سلس إلى مجموعات السحابة السيادية.' }
      ]
    },
    tech: ['رست', 'غو لانغ', 'كوبرنيتس', 'تينسور فلو', 'رياكت نيتف', 'هايبر ليدجر', 'بوستغريس', 'دوكر'],
    portfolio: {
      title: 'بروتوكولات نشطة',
      items: [
        { 
          id: 'khamsin',
          title: 'مشروع الخمسين', 
          category: 'ذكاء غلافي', 
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
          description: 'محرك تنبؤ جوي لشبكات الطاقة المتجددة في الصحراء.',
          techStack: ['بايثون', 'تينسور فلو', 'كوبرنيتس'],
          challenge: 'التنبؤ بتأثير العواصف الرملية الشديدة على مصفوفات الطاقة الشمسية بدقة 99.8٪.',
          solution: 'شبكات عصبية زمنية مملوكة مدمجة مع القياس عن بعد بالأقمار الصناعية.'
        },
        { 
          id: 'mirage',
          title: 'نظام سراب', 
          category: 'واقع مكاني', 
          image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200',
          description: 'طبقة حوسبة مكانية للحفاظ على التراث التاريخي.',
          techStack: ['C++', 'أنريل إنجن 5', 'ليدار', 'سويفت'],
          challenge: 'عرض مليارات الفوكسل في الوقت الفعلي للمواقع الأثرية.',
          solution: 'خوارزميات استبعاد الانسداد المحسنة للأجهزة المكانية المحمولة.'
        },
        { 
          id: 'oasis',
          title: 'رابط الواحة', 
          category: 'منطق الموارد', 
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
          description: 'إدارة دورة المياه المستقلة لمدن المستقبل.',
          techStack: ['غو', 'رست', 'هايبر ليدجر'],
          challenge: 'إدارة توزيع تحلية المياه على مستوى وطني دون توقف.',
          solution: 'شبكة خدمات مصغرة تتحمل الأخطاء مع بروتوكولات استعادة آلية.'
        },
        { 
          id: 'aether',
          title: 'شبكة الأثير', 
          category: 'ويب الطاقة', 
          image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1200',
          description: 'تجارة طاقة لامملوكة لأحياء نيوم.',
          techStack: ['سوليديتي', 'رياكت', 'نود جي إس'],
          challenge: 'تمكين تداول الطاقة الشمسية بين الأقران عبر 50,000 عقدة.',
          solution: 'حل L2 تجميعي متفائل مع نهائية في أقل من ثانية.'
        },
      ],
    },
    footer: {
      tagline: 'برمجيات من فئة الأوبسيديان',
      hq: 'المقر الرئيسي بالرياض / رؤية 2030',
      social: 'الشبكة',
      legal: 'قانوني',
    },
    reviews: [
      { name: 'د. فيصل السعود', role: 'رئيس الابتكار', text: 'تقدم سديم مستوى من العمق التقني نادر الوجود حتى في المراكز العالمية. معماريتهم مجهزة للمستقبل.', avatar: 'https://i.pravatar.cc/150?u=faisal' },
      { name: 'نورة القاسم', role: 'نائب الرئيس، التحول الرقمي', text: 'واجهة "الزجاج السائل" التي طوروها لمراكز التحكم لدينا أصبحت المعيار الصناعي الجديد.', avatar: 'https://i.pravatar.cc/150?u=noura' },
      { name: 'م. عمر بكري', role: 'رئيس برمجيات نيوم', text: 'دقة هندسية ممزوجة بحس جمالي نخبوي. إنهم مهندسو الأفق الجديد.', avatar: 'https://i.pravatar.cc/150?u=omar' }
    ],
    /** Fix: Add AI assistant translations for Arabic */
    ai: {
      button: 'مستشار الذكاء الاصطناعي',
      heading: 'مساعد سديم العصبي',
      instruction: 'أنت مستشار تقني لشركة سديم، استوديو أبحاث وتطوير برمجيات متميز في الرياض. ساعد العملاء في فهم خبرتنا في تقنيات رؤية 2030. نحن متخصصون في الذكاء الاصطناعي، الحوسبة السحابية، الواجهات المكانية، البلوكشين، الأمن السيبراني، إنترنت الأشياء، والتجارة الإلكترونية.',
      statusActive: 'جاري الاستماع للتسلسل...',
      statusConnecting: 'إنشاء ارتباط آمن...',
      idleText: 'تحدث لبدء تسلسل الذكاء الاصطناعي.'
    },
  },
};