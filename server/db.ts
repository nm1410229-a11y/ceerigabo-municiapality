import fs from 'node:fs';
import path from 'node:path';
import type {
  AdminRole,
  ContactSubmission,
  Department,
  DevelopmentProject,
  GalleryItem,
  MayorProfile,
  MunicipalApplication,
  MunicipalService,
  NewsItem,
  SiteSettings,
} from '../src/types/municipality.ts';

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  passwordHash: string;
  salt: string;
  active: boolean;
  createdAt: string;
}

export interface DatabaseSchema {
  settings: SiteSettings;
  mayor: MayorProfile;
  departments: Department[];
  services: MunicipalService[];
  news: NewsItem[];
  projects: DevelopmentProject[];
  gallery: GalleryItem[];
  applications: MunicipalApplication[];
  contacts: ContactSubmission[];
  users: AdminUserRecord[];
  applicationCounter: number;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'municipality-db.json');

const OFFICIAL_LOGO = '/assets/ceerigaabo-official-logo.png';
const HERO_IMG = '/src/assets/images/ceerigaabo_aerial_hero_1797593657501.jpg';
const OLD_MAYOR_IMG = '/src/assets/images/mayor_official_portrait_1797593656226.jpg';
const MAYOR_IMG = '/assets/aistudio/WhatsApp_Image_2026-12-18_at_3.42.45_AM_061a34af.jpeg';
const OLD_OFFICIALS_IMG = '/src/assets/images/officials_flag_ceremony_1797593658203.jpg';
const OFFICIALS_IMG = '/assets/aistudio/WhatsApp_Image_2026-12-18_at_3.58.52_AM_175824ae.jpeg';
const OLD_MARKET_IMG = '/src/assets/images/ceerigaabo_local_market_1797593657777.jpg';
const MARKET_IMG = '/assets/aistudio/WhatsApp_Image_2026-12-18_at_3.45.15_AM__1__00c1321c.jpeg';
const ROAD_IMG = '/src/assets/images/road_construction_excavator_1797593659763.jpg';
const OLD_DAALLO_IMG = '/src/assets/images/daallo_highlands_gallery_1797593657458.jpg';
const DAALLO_IMG = '/assets/ceerigaabo-daallo-vision.jpg';

function createInitialData(): DatabaseSchema {
  return {
    settings: {
      officialNameSo: 'Dawladda Hoose ee Degmada Ceerigaabo',
      officialNameEn: 'Ceerigaabo Municipality',
      officialNameAr: 'بلدية عيرجابو',
      logoUrl: OFFICIAL_LOGO,
      heroBackgroundUrl: HERO_IMG,
      marketPhotoUrl: MARKET_IMG,
      officialsEventPhotoUrl: OFFICIALS_IMG,
      roadConstructionPhotoUrl: ROAD_IMG,
      phone: '+252 63 000 0000',
      email: 'info@ceerigaabo-municipality.so',
      address: {
        so: 'Xarunta Dawladda Hoose, Bartamaha Ceerigaabo, Gobolka Sanaag, Somaliland',
        en: 'Municipal Headquarters, Central Ceerigaabo, Sanaag Region, Somaliland',
        ar: 'مقر البلدية الرئيسي، وسط عيرجابو، إقليم سناج، أرض الصومال',
      },
      workingHours: {
        so: 'Sabti – Khamiis: 07:30 subaxnimo – 02:00 duhurnimo',
        en: 'Saturday – Thursday: 07:30 AM – 02:00 PM',
        ar: 'السبت – الخميس: 07:30 صباحاً – 02:00 ظهراً',
      },
      facebookUrl: 'https://facebook.com',
      twitterUrl: 'https://x.com',
      youtubeUrl: 'https://youtube.com',
      latitude: 10.6162,
      longitude: 47.3679,
    },
    mayor: {
      fullName: 'Ismaaciil Xaaji Nuur Faarax',
      title: {
        so: 'Maayarka Degmada Ceerigaabo, Gobolka Sanaag',
        en: 'Mayor of Ceerigaabo District, Sanaag Region',
        ar: 'عمدة مقاطعة عيرجابو، إقليم سناج',
      },
      portraitUrl: MAYOR_IMG,
      welcomeMessage: {
        so: 'Ku soo dhowaada bogga rasmiga ah ee Dawladda Hoose ee Degmada Ceerigaabo. Hadafkayagu waa inaan dhisno magaalo casri ah oo ku dhisan hufnaan, isla xisaabtan, iyo adeeg bulsho oo tayo leh.',
        en: 'Welcome to the official portal of Ceerigaabo Municipality. Our commitment is to build a transparent, responsive, and thriving highland city through accountable public services and community partnership.',
        ar: 'مرحباً بكم في البوابة الرسمية لبلدية عيرجابو. نلتزم ببناء مدينة مزدهرة قائمة على الشفافية والمساءلة وتقديم خدمات بلدية عالية الجودة لجميع المواطنين.',
      },
      vision: {
        so: 'In Ceerigaabo noqoto magaalo cagaaran, nadiif ah, ganacsi horumarsan leh, oo tusaale u ah maamul wanaagga Somaliland.',
        en: 'To establish Ceerigaabo as a clean, well-planned, and economically vibrant city serving as a benchmark for local governance in Somaliland.',
        ar: 'أن تصبح عيرجابو مدينة نظيفة ومخططة جيداً ومزدهرة اقتصادياً ونموذجاً للحكم المحلي الرشيد في أرض الصومال.',
      },
      mission: {
        so: 'Bixinta adeegyo dowladeed oo degdeg ah, horumarinta kaabayaasha dhaqaalaha, iyo xoojinta wadashaqeynta shacabka iyo maamulka.',
        en: 'Delivering accessible municipal services, expanding essential infrastructure, and strengthening collaboration between citizens and local government.',
        ar: 'تقديم خدمات بلدية ميسرة، وتطوير البنية التحتية الأساسية، وتعزيز الشراكة بين المواطنين والإدارة المحلية.',
      },
      priorities: [
        {
          so: 'Hufnaanta maamulka iyo adeegyada dhijitaalka ah ee muwaadiniinta',
          en: 'Transparent governance and accessible digital citizen services',
          ar: 'الحوكمة الشفافة والخدمات الرقمية الميسرة للمواطنين',
        },
        {
          so: 'Horumarinta waddooyinka, biyo-mareennada, iyo qorsheynta magaalada',
          en: 'Road infrastructure expansion, drainage, and sustainable urban planning',
          ar: 'توسيع البنية التحتية للطرق والتصريف والتخطيط الحضري المستدام',
        },
        {
          so: 'Nadaafadda guud, bilicda deegaanka, iyo ilaalinta dhulka danta guud',
          en: 'City sanitation, environmental preservation, and public land stewardship',
          ar: 'النظافة العامة والحفاظ على البيئة وحماية الأراضي العامة',
        },
        {
          so: 'Taageerada suuqyada maxalliga ah iyo ganacsatada yaryar',
          en: 'Supporting local markets, trade, and small business growth',
          ar: 'دعم الأسواق المحلية والتجارة ونمو الأعمال الصغيرة',
        },
      ],
      statements: [
        {
          id: 'stmt-1',
          date: '2026-12-10',
          title: {
            so: 'Baaqa Maayarka ee Hufnaanta Adeegyada Degmada',
            en: 'Mayoral Directive on Transparent Municipal Service Delivery',
            ar: 'توجيهات العمدة بشأن شفافية تقديم الخدمات البلدية',
          },
          summary: {
            so: 'Dhammaan codsiyada shatiyada ganacsiga, dhismaha, iyo cabashooyinka bulshada waxaa hadda si toos ah loogu gudbin karaa nidaamka rasmiga ah ee internetka.',
            en: 'All business licensing, building permit, and community service requests can now be submitted and tracked directly through the official municipal portal.',
            ar: 'يمكن الآن تقديم وتتبع جميع طلبات التراخيص التجارية وتصاريح البناء وشكاوى المجتمع مباشرة عبر البوابة الرسمية للبلدية.',
          },
        },
        {
          id: 'stmt-2',
          date: '2026-11-28',
          title: {
            so: 'Wargelin ku saabsan Bilicda iyo Nadaafadda Suuqa Ceerigaabo',
            en: 'Public Notice on Ceerigaabo Central Market Sanitation & Modernization',
            ar: 'إعلان عام حول نظافة وتحديث السوق المركزي في عيرجابو',
          },
          summary: {
            so: 'Dawladda Hoose waxay la shaqeynaysaa ganacsatada si loo hagaajiyo marinnada suuqa iyo qashin-qaadista maalinlaha ah.',
            en: 'The Municipality is working closely with market merchants to improve pedestrian walkways, stall organization, and daily waste collection schedules.',
            ar: 'تعمل البلدية بشكل وثيق مع تجار السوق لتحسين الممرات وتنظيم الأكشاك وجداول جمع النفايات اليومية.',
          },
        },
      ],
    },
    departments: [
      {
        id: 'dept-finance',
        name: {
          so: 'Waaxda Maaliyadda',
          en: 'Department of Finance',
          ar: 'إدارة المالية',
        },
        description: {
          so: 'Maamulka miisaaniyadda degmada, ururinta dakhliga sharciga ah, iyo xaqiijinta isla xisaabtanka maaliyadeed.',
          en: 'Manages municipal budgeting, lawful local revenue collection, financial reporting, and fiscal accountability.',
          ar: 'إدارة ميزانية البلدية وتحصيل الإيرادات المحلية القانونية والتقارير المالية والمساءلة.',
        },
        responsibilities: [
          { so: 'Diyaarinta miisaaniyadda sanadlaha ah ee degmada', en: 'Annual municipal budget preparation and oversight', ar: 'إعداد ومراقبة الميزانية السنوية للبلدية' },
          { so: 'Ururinta iyo diiwaangelinta cashuuraha degmada', en: 'Local municipal tax assessment and transparent receipting', ar: 'تقدير وتحصيل الضرائب البلدية بشفافية' },
        ],
        services: [
          { so: 'Bixinta rasiidhada rasmiga ah', en: 'Official municipal revenue clearance', ar: 'إصدار براءات الذمة المالية البلدية' },
          { so: 'Xisaab-celinta adeegyada dadweynaha', en: 'Public expenditure reporting', ar: 'تقارير الإنفاق العام' },
        ],
        phone: '+252 63 000 0001',
        email: 'finance@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:30 – 14:00', en: 'Sat – Thu, 07:30 – 14:00', ar: 'السبت – الخميس، 07:30 – 14:00' },
      },
      {
        id: 'dept-public-works',
        name: {
          so: 'Waaxda Hawlaha Guud',
          en: 'Department of Public Works',
          ar: 'إدارة الأشغال العامة',
        },
        description: {
          so: 'Dhismaha, dayactirka waddooyinka, buundooyinka, biyo-mareennada, iyo xarumaha adeegga bulshada.',
          en: 'Oversees road construction, street maintenance, stormwater drainage, and municipal public infrastructure.',
          ar: 'تشرف على بناء الطرق وصيانتها وتصريف مياه الأمطار والبنية التحتية العامة للبلدية.',
        },
        responsibilities: [
          { so: 'Dayactirka waddooyinka halbowlaha ah ee magaalada', en: 'Maintenance of urban arterial and feeder roads', ar: 'صيانة الطرق الرئيسية والفرعية في المدينة' },
          { so: 'Kormeerka mashaariicda dhismaha ee degmada', en: 'Engineering supervision of civic infrastructure works', ar: 'الإشراف الهندسي على مشاريع البنية التحتية' },
        ],
        services: [
          { so: 'Dayactirka jidadka xaafadaha', en: 'Neighborhood road grading & repair', ar: 'تسوية وإصلاح طرق الأحياء' },
          { so: 'Dayactirka nalalka iyo kaabayaasha', en: 'Public street lighting & civic facilities', ar: 'إنارة الشوارع والمرافق العامة' },
        ],
        phone: '+252 63 000 0002',
        email: 'publicworks@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:30 – 14:00', en: 'Sat – Thu, 07:30 – 14:00', ar: 'السبت – الخميس، 07:30 – 14:00' },
      },
      {
        id: 'dept-urban-planning',
        name: {
          so: 'Waaxda Qorsheynta Magaalada',
          en: 'Department of Urban Planning',
          ar: 'إدارة التخطيط الحضري',
        },
        description: {
          so: 'Naqshadeynta naqshadda guud ee magaalada, kormeerka dhismayaasha, iyo bixinta oggolaanshaha dhismaha.',
          en: 'Guides Ceerigaabo’s master zoning plan, architectural compliance, and issuance of building permits.',
          ar: 'توجيه المخطط الهيكلي لمدينة عيرجابو والالتزام المعماري وإصدار تصاريح البناء.',
        },
        responsibilities: [
          { so: 'Hirgelinta qorshaha horumarinta magaalada', en: 'Implementation of urban master plan and zoning', ar: 'تنفيذ المخطط الحضري وتنظيم المناطق' },
          { so: 'Hubinta naqshadaha dhismayaasha cusub', en: 'Reviewing structural and architectural building plans', ar: 'مراجعة المخططات الإنشائية والمعمارية للمباني الجديدة' },
        ],
        services: [
          { so: 'Oggolaanshaha dhismaha (Building Permits)', en: 'Building permit review & issuance', ar: 'مراجعة وإصدار تصاريح البناء' },
          { so: 'Cabirka iyo naqshadeynta jidadka cusub', en: 'New neighborhood street alignment', ar: 'تخطيط ورصف الشوارع الجديدة' },
        ],
        phone: '+252 63 000 0003',
        email: 'planning@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:30 – 14:00', en: 'Sat – Thu, 07:30 – 14:00', ar: 'السبت – الخميس، 07:30 – 14:00' },
      },
      {
        id: 'dept-sanitation',
        name: {
          so: 'Waaxda Nadaafadda',
          en: 'Department of Sanitation',
          ar: 'إدارة النظافة والصرف الصحي',
        },
        description: {
          so: 'Ilalinta nadaafadda magaalada, ururinta qashinka, dhiraynta, iyo badqabka caafimaadka deegaanka.',
          en: 'Maintains city cleanliness, solid waste collection, greening initiatives, and environmental hygiene.',
          ar: 'الحفاظ على نظافة المدينة وجمع النفايات الصلبة ومبادرات التشجير والصحة البيئية.',
        },
        responsibilities: [
          { so: 'Qaadista qashinka xaafadaha iyo suuqyada', en: 'Scheduled residential and market waste collection', ar: 'جمع النفايات المجدول من الأحياء والأسواق' },
          { so: 'Ololayaasha nadaafadda iyo bilicda degmada', en: 'Public sanitation campaigns and greening', ar: 'حملات النظافة العامة وتشجير المدينة' },
        ],
        services: [
          { so: 'Codsiga gaadiidka qashinka', en: 'Waste collection service requests', ar: 'طلبات خدمة جمع النفايات' },
          { so: 'Nadiifinta goobaha danta guud', en: 'Public spaces cleaning & maintenance', ar: 'تنظيف وصيانة الساحات العامة' },
        ],
        phone: '+252 63 000 0004',
        email: 'sanitation@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:00 – 14:30', en: 'Sat – Thu, 07:00 – 14:30', ar: 'السبت – الخميس، 07:00 – 14:30' },
      },
      {
        id: 'dept-land',
        name: {
          so: 'Waaxda Maamulka Dhulka',
          en: 'Department of Land Administration',
          ar: 'إدارة الأراضي',
        },
        description: {
          so: 'Diiwaangelinta lahaanshaha dhulka, cabbiraadda, xallinta khilaafaadka dhulka, iyo ilaalinta dhulka danta guud.',
          en: 'Handles land registry, surveying, property title verification, and protection of public municipal land.',
          ar: 'تتولى تسجيل الأراضي والمساحة والتحقق من سندات الملكية وحماية أراضي الدولة العامة.',
        },
        responsibilities: [
          { so: 'Diiwaangelinta iyo xaqiijinta dukumentiyada dhulka', en: 'Land title registration and ownership verification', ar: 'تسجيل سندات الأراضي والتحقق من الملكية' },
          { so: 'Cabbiraadda iyo calaamadeynta goobaha', en: 'Boundary surveying and parcel demarcation', ar: 'مسح الحدود وتحديد القسائم السكنية والتجارية' },
        ],
        services: [
          { so: 'Adeegyada dhulka iyo hantida', en: 'Land and property deed services', ar: 'خدمات تسجيل ونقل ملكية الأراضي' },
          { so: 'Hubinta dhulka danta guud', en: 'Public parcel clearance verification', ar: 'التحقق من خلو الأراضي من النزاعات' },
        ],
        phone: '+252 63 000 0005',
        email: 'land@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:30 – 14:00', en: 'Sat – Thu, 07:30 – 14:00', ar: 'السبت – الخميس، 07:30 – 14:00' },
      },
      {
        id: 'dept-licensing',
        name: {
          so: 'Waaxda Shatiyada Ganacsiga',
          en: 'Department of Business Licensing',
          ar: 'إدارة التراخيص التجارية',
        },
        description: {
          so: 'Diiwaangelinta ganacsiyada maxalliga ah, bixinta shatiyada ganacsiga, iyo horumarinta suuqyada degmada.',
          en: 'Registers local enterprises, issues commercial operating licenses, and supports regulated market trade.',
          ar: 'تسجيل المؤسسات المحلية وإصدار الرخص التجارية ودعم التبادل التجاري المنظم في الأسواق.',
        },
        responsibilities: [
          { so: 'Bixinta iyo cusboonaysiinta shatiyada ganacsiga', en: 'Issuing and renewing municipal business licenses', ar: 'إصدار وتجديد التراخيص التجارية البلدية' },
          { so: 'Maamulka iyo nidaaminta suuqyada degmada', en: 'Market stall allocation and commercial compliance', ar: 'تنظيم الأكشاك في الأسواق والامتثال التجاري' },
        ],
        services: [
          { so: 'Shatiga ganacsiga cusub', en: 'New business license issuance', ar: 'إصدار رخصة تجارية جديدة' },
          { so: 'Diiwaangelinta ganacsiyada yaryar', en: 'Small enterprise registration', ar: 'تسجيل المشاريع الصغيرة والمتوسطة' },
        ],
        phone: '+252 63 000 0006',
        email: 'licensing@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:30 – 14:00', en: 'Sat – Thu, 07:30 – 14:00', ar: 'السبت – الخميس، 07:30 – 14:00' },
      },
      {
        id: 'dept-pr',
        name: {
          so: 'Waaxda Xidhiidhka Dadweynaha',
          en: 'Department of Public Relations',
          ar: 'إدارة العلاقات العامة',
        },
        description: {
          so: 'Xidhiidhka bulshada iyo warbaahinta, baahinta wararka rasmiga ah, iyo qabashada talooyinka dadweynaha.',
          en: 'Connects citizens with municipal leadership, publishes official notices, and manages community dialogue.',
          ar: 'تربط المواطنين بالقيادة البلدية وتنشر الإعلانات الرسمية وتدير الحوار المجتمعي.',
        },
        responsibilities: [
          { so: 'Baahinta wararka iyo wargelinta degmada', en: 'Publishing official municipal announcements and news', ar: 'نشر الأخبار والإعلانات الرسمية للبلدية' },
          { so: 'Qabashada cabashooyinka iyo talooyinka', en: 'Citizen feedback intake and public consultations', ar: 'استقبال شكاوى ومقترحات المواطنين' },
        ],
        services: [
          { so: 'Xafiiska xogta iyo warbaahinta', en: 'Public information and press desk', ar: 'مكتب المعلومات والصحافة' },
          { so: 'Martigelinta kulamada bulshada', en: 'Community town hall coordination', ar: 'تنسيق اللقاءات المجتمعية' },
        ],
        phone: '+252 63 000 0007',
        email: 'media@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:30 – 14:00', en: 'Sat – Thu, 07:30 – 14:00', ar: 'السبت – الخميس، 07:30 – 14:00' },
      },
      {
        id: 'dept-social',
        name: {
          so: 'Waaxda Arrimaha Bulshada',
          en: 'Department of Social Affairs',
          ar: 'إدارة الشؤون الاجتماعية',
        },
        description: {
          so: 'Taageerada dhallinyarada, haweenka, waxbarashada aasaasiga ah, ciyaaraha, iyo barnaamijyada horumarinta bulshada.',
          en: 'Supports youth initiatives, women’s empowerment, community welfare, sports, and civic outreach programs.',
          ar: 'تدعم مبادرات الشباب وتمكين المرأة والرعاية المجتمعية والرياضة وبرامج التوعية المدنية.',
        },
        responsibilities: [
          { so: 'Iskuduwidda barnaamijyada bulshada iyo dhallinyarada', en: 'Coordinating youth, cultural, and community programs', ar: 'تنسيق البرامج الشبابية والثقافية والمجتمعية' },
          { so: 'Taageerada dadka nugul iyo adeegyada aasaasiga ah', en: 'Social welfare coordination with local partners', ar: 'تنسيق الرعاية الاجتماعية مع الشركاء المحليين' },
        ],
        services: [
          { so: 'Taageerada ururada bulshada', en: 'Community association registration support', ar: 'دعم تسجيل الجمعيات المجتمعية' },
          { so: 'Barnaamijyada wacyigelinta bulshada', en: 'Civic awareness and public welfare drives', ar: 'حملات التوعية المدنية والرعاية العامة' },
        ],
        phone: '+252 63 000 0008',
        email: 'social@ceerigaabo-municipality.so',
        officeHours: { so: 'Sabti – Khamiis, 07:30 – 14:00', en: 'Sat – Thu, 07:30 – 14:00', ar: 'السبت – الخميس، 07:30 – 14:00' },
      },
    ],
    services: [
      {
        id: 'srv-business-license',
        title: { so: 'Shatiyada Ganacsiga', en: 'Business Licensing', ar: 'تراخيص الأعمال التجارية' },
        description: {
          so: 'Helitaanka iyo cusboonaysiinta shatiga rasmiga ah ee ganacsiga ka shaqeeya gudaha degmada Ceerigaabo.',
          en: 'Apply for new municipal commercial operating licenses or renew existing business permits in Ceerigaabo.',
          ar: 'التقدم بطلب للحصول على رخصة عمل تجارية جديدة أو تجديد الرخص القائمة داخل بلدية عيرجابو.',
        },
        category: 'commerce',
        iconName: 'BadgeCheck',
        applicationCategory: 'business_license',
        requirements: [
          { so: 'Aqoonsiga muwaadinka ama baasaboorka', en: 'Valid National ID or Passport copy', ar: 'نسخة سارية من الهوية الوطنية أو جواز السفر' },
          { so: 'Goobta ganacsiga iyo heshiiska kirada', en: 'Business premises address or lease agreement', ar: 'عنوان مقر العمل أو عقد الإيجار' },
        ],
      },
      {
        id: 'srv-business-registration',
        title: { so: 'Diiwaangelinta Ganacsiga', en: 'Business Registration', ar: 'تسجيل الشركات والمشاريع' },
        description: {
          so: 'Diiwaangelinta magaca ganacsiga iyo shirkadaha cusub ee degmada si loogu daro diiwaanka rasmiga ah.',
          en: 'Register new enterprises, sole proprietorships, and market stalls in the Ceerigaabo municipal registry.',
          ar: 'تسجيل الشركات الجديدة والمؤسسات الفردية والأكشاك التجارية في السجل الرسمي للبلدية.',
        },
        category: 'commerce',
        iconName: 'Store',
        applicationCategory: 'business_registration',
        requirements: [
          { so: 'Foomka codsiga diiwaangelinta ganacsiga', en: 'Completed business registration details', ar: 'بيانات استمارة تسجيل النشاط التجاري' },
          { so: 'Nuqul ka mid ah aqoonsiga mulkiilaha', en: 'Owner identification document', ar: 'وثيقة إثبات هوية المالك' },
        ],
      },
      {
        id: 'srv-land-property',
        title: { so: 'Adeegyada Dhulka & Hantida', en: 'Land & Property Services', ar: 'خدمات الأراضي والعقارات' },
        description: {
          so: 'Diiwaangelinta dhulka, wareejinta lahaanshaha, cabbiraadda, iyo xaqiijinta dukumentiyada hantida.',
          en: 'Land title registration, ownership transfer verification, parcel surveying, and property clearance.',
          ar: 'تسجيل سندات الأراضي والتحقق من نقل الملكية ومسح القسائم وبراءة الذمة العقارية.',
        },
        category: 'land',
        iconName: 'MapPin',
        applicationCategory: 'land_property',
        requirements: [
          { so: 'Dukumentiga lahaanshaha dhulka (Sabarloogo)', en: 'Existing land deed or purchase agreement', ar: 'صك الملكية الحالي أو عقد الشراء' },
          { so: 'Aqoonsiga labada dhinac', en: 'Identification documents of concerned parties', ar: 'وثائق الهوية للأطراف المعنية' },
        ],
      },
      {
        id: 'srv-building-permit',
        title: { so: 'Oggolaanshaha Dhismaha', en: 'Building Permits', ar: 'تصاريح البناء' },
        description: {
          so: 'Codsiga ruqsadda dhismaha cusub, kordhinta guryaha, ama dayactirka dhismayaasha ganacsiga.',
          en: 'Submit architectural plans and apply for residential, commercial, or renovation construction permits.',
          ar: 'تقديم المخططات الهندسية والتقدم بطلب للحصول على تصاريح البناء السكنية أو التجارية أو الترميم.',
        },
        category: 'planning',
        iconName: 'Building2',
        applicationCategory: 'building_permit',
        requirements: [
          { so: 'Dukumentiga lahaanshaha dhulka la dhisayo', en: 'Verified land ownership deed', ar: 'سند ملكية الأرض المصدق' },
          { so: 'Naqshadda dhismaha (Floor plan)', en: 'Architectural site and floor plan', ar: 'المخطط المعماري ومخطط الموقع' },
        ],
      },
      {
        id: 'srv-waste-collection',
        title: { so: 'Ururinta Qashinka', en: 'Waste Collection', ar: 'خدمة جمع النفايات' },
        description: {
          so: 'Codsiga jadwalka qashin-qaadista xaafadaha, suuqyada, ama goobaha ganacsiga ee magaalada.',
          en: 'Request scheduled municipal waste pickup, neighborhood bin placement, or commercial sanitation service.',
          ar: 'طلب جدولة جمع النفايات البلدية أو توفير حاويات للأحياء والمنشآت التجارية.',
        },
        category: 'sanitation',
        iconName: 'Trash2',
        applicationCategory: 'waste_collection',
        requirements: [
          { so: 'Magaca xaafadda iyo tilmaamta goobta', en: 'Neighborhood name and exact location description', ar: 'اسم الحي والوصف الدقيق للموقع' },
        ],
      },
      {
        id: 'srv-city-cleaning',
        title: { so: 'Nadiifinta & Bilicda Magaalada', en: 'City Cleaning & Sanitation', ar: 'تنظيف المدينة والإصحاح البيئي' },
        description: {
          so: 'Adeegyada nadiifinta waddooyinka, biyo-mareennada, iyo ilaalinta caafimaadka deegaanka magaalada.',
          en: 'Street sweeping, drainage clearing, public square upkeep, and seasonal environmental sanitation operations.',
          ar: 'كنس الشوارع وتنظيف قنوات التصريف وصيانة الساحات العامة وحملات الإصحاح البيئي.',
        },
        category: 'sanitation',
        iconName: 'Sparkles',
        applicationCategory: 'waste_collection',
        requirements: [
          { so: 'Faahfaahinta goobta u baahan nadiifinta', en: 'Location details requiring municipal sanitation crew', ar: 'تفاصيل الموقع الذي يحتاج إلى تدخل فريق النظافة' },
        ],
      },
      {
        id: 'srv-road-maintenance',
        title: { so: 'Dayactirka Waddooyinka', en: 'Road Maintenance', ar: 'صيانة الطرق' },
        description: {
          so: 'Ka warbixinta iyo codsiga dayactirka jidadka burburay, godadka, ama biyo-xireennada xaafadaha.',
          en: 'Report damaged urban roads, request grading of feeder streets, or ask for stormwater culvert repairs.',
          ar: 'الإبلاغ عن الطرق المتضررة وطلب تسوية الشوارع الفرعية أو إصلاح عبارات تصريف السيول.',
        },
        category: 'infrastructure',
        iconName: 'Construction',
        applicationCategory: 'public_complaint',
        requirements: [
          { so: 'Magaca waddada iyo xaafadda ay ku taal', en: 'Street name, district, and condition notes', ar: 'اسم الشارع والحي ووصف حالة الطريق' },
        ],
      },
      {
        id: 'srv-public-infrastructure',
        title: { so: 'Kaabayaasha Danta Guud', en: 'Public Infrastructure', ar: 'البنية التحتية العامة' },
        description: {
          so: 'Codsiyada la xidhiidha nalalka waddooyinka, suuqyada degmada, iyo xarumaha adeegga dadweynaha.',
          en: 'Inquiries and civic requests regarding street lighting, public markets, bridges, and civic utilities.',
          ar: 'الطلبات والاستفسارات المتعلقة بإنارة الشوارع والأسواق العامة والجسور والمرافق المدنية.',
        },
        category: 'infrastructure',
        iconName: 'Landmark',
        applicationCategory: 'general_inquiry',
        requirements: [
          { so: 'Faahfaahinta kaabaha adeegga guud', en: 'Clear description of the public facility request', ar: 'وصف واضح للطلب المتعلق بالمرفق العام' },
        ],
      },
      {
        id: 'srv-community-complaints',
        title: { so: 'Cabashooyinka Bulshada', en: 'Community Complaints', ar: 'شكاوى المجتمع' },
        description: {
          so: 'Gudbinta cabashooyinka ku saabsan adeegyada degmada, xadgudubyada dhulka, ama nadaafadda.',
          en: 'Submit formal civic complaints regarding municipal services, land encroachment, noise, or sanitation.',
          ar: 'تقديم الشكاوى الرسمية حول الخدمات البلدية أو التعديات على الأراضي أو النظافة العامة.',
        },
        category: 'civic',
        iconName: 'MessageSquareWarning',
        applicationCategory: 'public_complaint',
        requirements: [
          { so: 'Faahfaahinta cabashada iyo caddayn haddii la hayo', en: 'Detailed complaint description and optional evidence', ar: 'وصف تفصيلي للشكوى مع إمكانية إرفاق مستندات داعمة' },
        ],
      },
      {
        id: 'srv-public-feedback',
        title: { so: 'Talooyinka & Jawaab-celinta', en: 'Public Feedback & Suggestions', ar: 'ملاحظات ومقترحات الجمهور' },
        description: {
          so: 'La wadaagista maamulka aragtidaada, talooyinka horumarinta, iyo sida loo tayeyn karo adeegyada.',
          en: 'Share constructive ideas, policy suggestions, and service improvement feedback directly with leadership.',
          ar: 'مشاركة الأفكار البناءة والمقترحات التطويرية وملاحظات تحسين الخدمات مباشرة مع القيادة البلدية.',
        },
        category: 'civic',
        iconName: 'MessageCircleHeart',
        applicationCategory: 'general_inquiry',
        requirements: [
          { so: 'Faahfaahinta taladaada ama soojeedinta', en: 'Summary of your suggestion or inquiry', ar: 'ملخص للمقترح أو الاستفسار' },
        ],
      },
    ],
    news: [
      {
        id: 'news-1',
        title: {
          so: 'Kulan Wadatashi ah oo ay Yeesheen Madaxda Dawladda Hoose ee Ceerigaabo',
          en: 'Ceerigaabo Municipal Leadership Convenes Civic Development & Governance Forum',
          ar: 'قيادة بلدية عيرجابو تعقد منتدى التطوير المدني والحوكمة المحلية',
        },
        summary: {
          so: 'Masuuliyiinta degmada Ceerigaabo ayaa kulan ballaadhan ku yeeshay xarunta dawladda hoose iyagoo ka arrinsaday adeegyada bulshada iyo qorshaha horumarinta.',
          en: 'Municipal council officials and community elders gathered at the Ceerigaabo Municipal Hall to coordinate public service priorities and neighborhood outreach.',
          ar: 'اجتمع مسؤولو المجلس البلدي ووجهاء المجتمع في مبنى بلدية عيرجابو لتنسيق أولويات الخدمات العامة والتواصل المجتمعي.',
        },
        content: {
          so: 'Madaxda Dawladda Hoose ee Degmada Ceerigaabo ayaa maanta xarunta degmada ku qabtay kulan muhiim ah oo lagaga hadlay xoojinta adeegyada aasaasiga ah, hufnaanta maaliyadda, iyo sidii bulshada loogu fududeyn lahaa helitaanka shatiyada ganacsiga iyo adeegyada dhulka.\n\nIntii uu kulanku socday, waxaa la adkeeyay muhiimadda ay leedahay wadashaqeynta joogtada ah ee ka dhaxaysa golaha deegaanka, odayaasha dhaqanka, ganacsatada, iyo dhallinyarada magaalada.',
          en: 'Officials of Ceerigaabo Municipality convened at the district headquarters to review public service delivery benchmarks, fiscal transparency, and streamlined citizen access to licensing and land administration.\n\nDuring the gathering, leadership emphasized ongoing collaboration with local elders, market associations, and youth networks to ensure municipal projects reflect neighborhood needs across every ward of Ceerigaabo.',
          ar: 'عقد مسؤولو بلدية عيرجابو اجتماعاً موسعاً في مقر البلدية لمراجعة معايير تقديم الخدمات العامة والشفافية المالية وتسهيل وصول المواطنين إلى التراخيص وإدارة الأراضي.\n\nوأكدت القيادة خلال اللقاء على أهمية التعاون المستمر مع وجهاء المجتمع والتجار والشباب لضمان تلبية المشاريع البلدية لاحتياجات جميع أحياء المدينة.',
        },
        category: 'event',
        publishedAt: '2026-12-14',
        imageUrl: OFFICIALS_IMG,
        isPinnedAnnouncement: true,
        author: 'Waaxda Xidhiidhka Dadweynaha',
      },
      {
        id: 'news-2',
        title: {
          so: 'Wargelin Rasmi ah: Hirgelinta Nidaamka Codsiyada Online-ka ah',
          en: 'Official Announcement: Launch of Online Citizen Applications & Tracking Portal',
          ar: 'إعلان رسمي: إطلاق نظام الطلبات الإلكترونية وتتبع المعاملات',
        },
        summary: {
          so: 'Muwaadiniinta iyo ganacsatada Ceerigaabo waxay hadda si toos ah u soo gudbin karaan codsiyadooda iyagoo la socon kara heerka uu marayo codsigu.',
          en: 'Residents and business owners in Ceerigaabo can now submit permit, license, and service requests online and track processing status via a unique reference number.',
          ar: 'يمكن للمواطنين وأصحاب الأعمال في عيرجابو الآن تقديم طلبات التصاريح والتراخيص والخدمات إلكترونياً وتتبع حالتها عبر رقم مرجعي خاص.',
        },
        content: {
          so: 'Dawladda Hoose ee Degmada Ceerigaabo waxay ku wargelinaysaa dhammaan bulshada degmada in la daah-furay adeegga codsiyada online-ka ah. Qof kasta oo codsi soo gudbiya wuxuu heli doonaa lambar tixraac oo u suurtogelinaya inuu dabagal ku sameeyo codsigiisa.',
          en: 'Ceerigaabo Municipality informs all citizens that the official online applications portal is now operational. Every submission generates a verifiable reference number (CRG-2026-XXXX) allowing applicants to check live review status.',
          ar: 'تعلن بلدية عيرجابو لجميع المواطنين عن بدء العمل ببوابة الطلبات الإلكترونية الرسمية. يحصل كل متقدم على رقم مرجعي يتيح له متابعة حالة طلبه بشكل مباشر.',
        },
        category: 'announcement',
        publishedAt: '2026-12-10',
        imageUrl: HERO_IMG,
        isPinnedAnnouncement: true,
        author: 'Xafiiska Maayarka',
      },
      {
        id: 'news-3',
        title: {
          so: 'Shaqada Dhismaha iyo Dayactirka Waddooyinka Halbowlaha ah ee Magaalada',
          en: 'Public Works Crews Advance Arterial Road Grading & Infrastructure Works',
          ar: 'فرق الأشغال العامة تواصل أعمال تسوية وتطوير الطرق الرئيسية في المدينة',
        },
        summary: {
          so: 'Waaxda Hawlaha Guud ayaa wadda balaadhinta iyo simidda waddooyinka muhiimka ah si loo fududeeyo isu-socodka gaadiidka iyo ganacsiga.',
          en: 'The Department of Public Works has deployed grading machinery along key urban corridors to improve transport access and stormwater drainage.',
          ar: 'تواصل إدارة الأشغال العامة تشغيل المعدات الهندسية لتسوية وتطوير المحاور المرورية الرئيسية وتحسين تصريف مياه الأمطار.',
        },
        content: {
          so: 'Hawlwadeennada Waaxda Hawlaha Guud ee Dawladda Hoose ayaa si xawli ah u wada shaqada hagaajinta waddooyinka gudaha magaalada Ceerigaabo. Mashruucan wuxuu qayb ka yahay qorshaha horumarinta kaabayaasha gaadiidka.',
          en: 'Engineering teams from the Department of Public Works are actively grading and compacting primary urban corridors in Ceerigaabo to enhance connectivity between residential neighborhoods and the central market.',
          ar: 'تعمل الفرق الهندسية في إدارة الأشغال العامة على تسوية وتمهيد المحاور الحضرية في عيرجابو لتعزيز الربط بين الأحياء السكنية والسوق المركزي.',
        },
        category: 'update',
        publishedAt: '2026-12-05',
        imageUrl: ROAD_IMG,
        isPinnedAnnouncement: false,
        author: 'Waaxda Hawlaha Guud',
      },
      {
        id: 'news-4',
        title: {
          so: 'Horumarinta Suuqa Dhexe ee Ceerigaabo iyo Taageerada Ganacsatada Yaryar',
          en: 'Municipal Market Improvement & Local Small Business Support Initiative',
          ar: 'مبادرة تطوير السوق المركزي ودعم المشاريع الصغيرة في عيرجابو',
        },
        summary: {
          so: 'Waxaa la xoojiyay adeegyada nadaafadda, habaynta meheradaha, iyo fududaynta diiwaangelinta ganacsiga ee suuqa Ceerigaabo.',
          en: 'Joint coordination between the Licensing and Sanitation departments aims to improve market cleanliness and simplify trade licensing for local vendors.',
          ar: 'تنسيق مشترك بين إدارتي التراخيص والنظافة لتحسين بيئة السوق وتبسيط إجراءات الترخيص للتجار المحليين.',
        },
        content: {
          so: 'Suuqa magaalada Ceerigaabo waa halbowlaha dhaqaalaha gobolka Sanaag. Dawladda Hoose waxay ku dadaalaysaa sidii ganacsatada yaryar iyo kuwa waaweynba u heli lahaayeen jawi ganacsi oo nadiif ah oo ammaan ah.',
          en: 'Ceerigaabo Central Market serves as the commercial heartbeat of the Sanaag region. The Municipality is working alongside local traders to maintain clean market lanes and accessible licensing procedures.',
          ar: 'يمثل سوق عيرجابو المركزي شريان الاقتصاد في إقليم سناج، وتعمل البلدية جنباً إلى جنب مع التجار لتوفير بيئة تجارية نظيفة ومنظمة.',
        },
        category: 'community',
        publishedAt: '2026-11-26',
        imageUrl: MARKET_IMG,
        isPinnedAnnouncement: false,
        author: 'Waaxda Shatiyada Ganacsiga',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        title: {
          so: 'Dhismaha iyo Simidda Waddooyinka Halbowlaha ah ee Ceerigaabo',
          en: 'Ceerigaabo Primary Urban Road Grading & Corridor Upgrade',
          ar: 'تطوير وتسوية الطرق الحضرية الرئيسية في عيرجابو',
        },
        description: {
          so: 'Mashruuca hagaajinta waddooyinka waaweyn ee magaalada iyadoo la adeegsanayo qalabka dhismaha degmada si loo wanaajiyo isu-socodka.',
          en: 'Municipal road grading, sub-base compaction, and roadside drainage channels connecting central districts.',
          ar: 'مشروع تسوية الطرق الرئيسية ودك التربة وإنشاء قنوات التصريف لربط الأحياء المركزية.',
        },
        category: 'road_construction',
        location: {
          so: 'Waddada Halbowlaha & Bartamaha Ceerigaabo',
          en: 'Main Municipal Corridor, Central Ceerigaabo',
          ar: 'المحور الرئيسي، وسط عيرجابو',
        },
        status: 'in_progress',
        startDate: '2026-10-01',
        completionDate: 'Editable in Admin Dashboard',
        photos: [ROAD_IMG],
      },
      {
        id: 'proj-2',
        title: {
          so: 'Casriyeynta iyo Nadaafadda Suuqa Dhexe ee Ceerigaabo',
          en: 'Ceerigaabo Central Market Organization & Sanitation Works',
          ar: 'تنظيم وتطوير مرافق النظافة في السوق المركزي',
        },
        description: {
          so: 'Hagaajinta marinnada suuqa, meelaha qashinka lagu ururiyo, iyo fududeynta dhaqdhaqaaqa ganacsatada iyo macaamiisha.',
          en: 'Improving market pedestrian pathways, designated waste collection stations, and vendor stall spacing.',
          ar: 'تحسين ممرات المشاة في السوق وتخصيص نقاط تجميع النفايات وتنظيم أماكن الباعة.',
        },
        category: 'market_improvements',
        location: {
          so: 'Suuqa Dhexe ee Ceerigaabo',
          en: 'Central Municipal Market, Ceerigaabo',
          ar: 'السوق المركزي، عيرجابو',
        },
        status: 'in_progress',
        startDate: '2026-11-05',
        completionDate: 'Editable in Admin Dashboard',
        photos: [MARKET_IMG],
      },
      {
        id: 'proj-3',
        title: {
          so: 'Qorsheynta Xaafadaha Cusub & Kaabayaasha Danta Guud',
          en: 'District Urban Expansion Zoning & Civic Infrastructure Plan',
          ar: 'مخطط التوسع الحضري والبنية التحتية للخدمات العامة',
        },
        description: {
          so: 'Calaamadeynta jidadka cusub, meelaha dugsiyada, xarumaha caafimaadka, iyo jardiinooyinka danta guud.',
          en: 'Surveying new urban blocks, reserving public utility corridors, and aligning neighborhood access roads.',
          ar: 'مسح المربعات العمرانية الجديدة وتخصيص مسارات المرافق العامة وتنظيم طرق الأحياء.',
        },
        category: 'urban_development',
        location: {
          so: 'Xaafadaha Bari iyo Waqooyi ee Ceerigaabo',
          en: 'Northern & Eastern Expansion Wards, Ceerigaabo',
          ar: 'الأحياء الشمالية والشرقية، عيرجابو',
        },
        status: 'planned',
        startDate: '2026-12-01',
        completionDate: 'Editable in Admin Dashboard',
        photos: [HERO_IMG],
      },
    ],
    gallery: [
      {
        id: 'gal-1',
        mediaType: 'photo',
        url: HERO_IMG,
        category: 'city',
        caption: {
          so: 'Muuqaalka guud ee magaalada Ceerigaabo oo laga soo qaaday hawada sare',
          en: 'Aerial view of Ceerigaabo city nestled beneath the Sanaag highland escarpment',
          ar: 'منظر جوي لمدينة عيرجابو على هضبة سناج',
        },
        date: '2026-12-01',
      },
      {
        id: 'gal-2',
        mediaType: 'photo',
        url: MAYOR_IMG,
        category: 'leadership',
        caption: {
          so: 'Sawirka rasmiga ah ee Xafiiska Maayarka Degmada Ceerigaabo',
          en: 'Official portrait — Office of the Mayor of Ceerigaabo Municipality',
          ar: 'الصورة الرسمية لمكتب عمدة بلدية عيرجابو',
        },
        date: '2026-12-01',
      },
      {
        id: 'gal-3',
        mediaType: 'photo',
        url: OFFICIALS_IMG,
        category: 'events',
        caption: {
          so: 'Madaxda Dawladda Hoose oo ka qaybgalaya munaasabad qaran iyagoo sita calanka Somaliland',
          en: 'Municipal council officials holding Somaliland flags during an official civic ceremony',
          ar: 'مسؤولو المجلس البلدي يحملون أعلام أرض الصومال في مناسبة رسمية',
        },
        date: '2026-12-14',
      },
      {
        id: 'gal-4',
        mediaType: 'photo',
        url: MARKET_IMG,
        category: 'markets',
        caption: {
          so: 'Dhaqdhaqaaqa ganacsiga ee suuqa maxalliga ah ee Ceerigaabo',
          en: 'Morning commercial activity at the Ceerigaabo municipal market',
          ar: 'الحركة التجارية الصباحية في السوق المحلي بمدينة عيرجابو',
        },
        date: '2026-11-26',
      },
      {
        id: 'gal-5',
        mediaType: 'photo',
        url: ROAD_IMG,
        category: 'projects',
        caption: {
          so: 'Qalabka dhismaha iyo shaqaalaha oo ku guda jira hagaajinta waddooyinka magaalada',
          en: 'Municipal excavator and civil crew grading an urban thoroughfare',
          ar: 'حفارة وطاقم الأشغال العامة خلال أعمال تسوية وتعبيد الطرق',
        },
        date: '2026-12-05',
      },
      {
        id: 'gal-6',
        mediaType: 'photo',
        url: DAALLO_IMG,
        category: 'community',
        caption: {
          so: 'Deegaanka dabiiciga ah iyo buuraha Daallo ee ku teedsan degmada Ceerigaabo',
          en: 'The scenic Daallo escarpment and highland ecosystem bordering Ceerigaabo district',
          ar: 'مرتفعات دالو الطبيعية المحيطة بمقاطعة عيرجابو',
        },
        date: '2026-11-15',
      },
    ],
    applications: [],
    contacts: [],
    users: [],
    applicationCounter: 0,
  };
}

let cachedDb: DatabaseSchema | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadDb(): DatabaseSchema {
  if (cachedDb) return cachedDb;
  ensureDirs();
  if (fs.existsSync(DB_PATH)) {
    try {
      const raw = fs.readFileSync(DB_PATH, 'utf8');
      cachedDb = JSON.parse(raw) as DatabaseSchema;
      let migrated = false;
      if (!cachedDb.settings.logoUrl) {
        cachedDb.settings.logoUrl = OFFICIAL_LOGO;
        migrated = true;
      }
      if (cachedDb.mayor.portraitUrl === OLD_MAYOR_IMG) {
        cachedDb.mayor.portraitUrl = MAYOR_IMG;
        migrated = true;
      }
      if (cachedDb.mayor.fullName === 'Maayarka Degmada Ceerigaabo (Editable in Admin)') {
        cachedDb.mayor.fullName = 'Ismaaciil Xaaji Nuur Faarax';
        migrated = true;
      }
      if (cachedDb.settings.marketPhotoUrl === OLD_MARKET_IMG) {
        cachedDb.settings.marketPhotoUrl = MARKET_IMG;
        migrated = true;
      }
      if (cachedDb.settings.officialsEventPhotoUrl === OLD_OFFICIALS_IMG) {
        cachedDb.settings.officialsEventPhotoUrl = OFFICIALS_IMG;
        migrated = true;
      }
      for (const item of cachedDb.news) {
        if (item.imageUrl === OLD_MARKET_IMG) {
          item.imageUrl = MARKET_IMG;
          migrated = true;
        }
        if (item.imageUrl === OLD_OFFICIALS_IMG) {
          item.imageUrl = OFFICIALS_IMG;
          migrated = true;
        }
      }
      for (const proj of cachedDb.projects) {
        proj.photos = proj.photos.map((p) => {
          if (p === OLD_MARKET_IMG) {
            migrated = true;
            return MARKET_IMG;
          }
          return p;
        });
      }
      for (const item of cachedDb.gallery) {
        if (item.url === OLD_MAYOR_IMG) {
          item.url = MAYOR_IMG;
          migrated = true;
        }
        if (item.url === OLD_MARKET_IMG) {
          item.url = MARKET_IMG;
          migrated = true;
        }
        if (item.url === OLD_OFFICIALS_IMG) {
          item.url = OFFICIALS_IMG;
          migrated = true;
        }
        if (item.url === OLD_DAALLO_IMG) {
          item.url = DAALLO_IMG;
          migrated = true;
        }
      }
      if (migrated) {
        saveDbSync(cachedDb);
      }
      return cachedDb;
    } catch {
      // Fall back to fresh initial state if corrupted
    }
  }
  cachedDb = createInitialData();
  saveDbSync(cachedDb);
  return cachedDb;
}

function saveDbSync(data: DatabaseSchema): void {
  ensureDirs();
  const tmpPath = `${DB_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
}

export function persistDb(mutator: (db: DatabaseSchema) => void): Promise<DatabaseSchema> {
  const db = loadDb();
  mutator(db);
  writeQueue = writeQueue.then(() => {
    saveDbSync(db);
  });
  return writeQueue.then(() => db);
}
