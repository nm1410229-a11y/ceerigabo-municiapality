import type { ApplicationCategory, ApplicationStatus, Language, LocalizedText, NewsCategory, ProjectCategory, ProjectStatus } from '../types/municipality';

export function pickText(text: LocalizedText | undefined, lang: Language): string {
  if (!text) return '';
  return text[lang] || text.en || text.so || '';
}

export const UI_STRINGS: Record<Language, {
  brandTitle: string;
  brandSubtitle: string;
  locationLabel: string;
  nav: {
    home: string;
    municipality: string;
    services: string;
    projects: string;
    news: string;
    about: string;
    contact: string;
    admin: string;
  };
  hero: {
    welcomeSmall: string;
    mainHeading: string;
    subtitle: string;
    somaliLine: string;
    primaryCta: string;
    secondaryCta: string;
    pillars: [string, string, string, string];
  };
  search: {
    placeholder: string;
    button: string;
    noResults: string;
    resultsTitle: string;
  };
  mayor: {
    sectionTitle: string;
    visionLabel: string;
    missionLabel: string;
    prioritiesLabel: string;
    statementsLabel: string;
    viewAllDepartments: string;
  };
  departments: {
    sectionTitle: string;
    sectionSubtitle: string;
    responsibilities: string;
    servicesOffered: string;
    officeHours: string;
  };
  services: {
    sectionTitle: string;
    sectionSubtitle: string;
    requirements: string;
    applyBtn: string;
    allCategories: string;
  };
  applications: {
    formTitle: string;
    formSubtitle: string;
    applicantName: string;
    phone: string;
    email: string;
    category: string;
    description: string;
    document: string;
    uploadHint: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successSubtitle: string;
    referenceLabel: string;
    trackTitle: string;
    trackSubtitle: string;
    trackPlaceholder: string;
    trackBtn: string;
    submittedAt: string;
    updatedAt: string;
    statusLabel: string;
    officialNotes: string;
    notFound: string;
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    location: string;
    startDate: string;
    completionDate: string;
    status: string;
    allProjects: string;
    marketTitle: string;
    marketSubtitle: string;
    marketBody: string;
    marketPoints: [string, string, string, string];
    marketCta: string;
  };
  news: {
    sectionTitle: string;
    sectionSubtitle: string;
    pinnedLabel: string;
    readMore: string;
    backToNews: string;
    allNews: string;
    publishedOn: string;
    byAuthor: string;
  };
  gallery: {
    sectionTitle: string;
    sectionSubtitle: string;
    allMedia: string;
    categories: {
      city: string;
      leadership: string;
      events: string;
      markets: string;
      projects: string;
      community: string;
    };
  };
  about: {
    sectionTitle: string;
    sectionSubtitle: string;
    historyTitle: string;
    historyBody: string;
    geographyTitle: string;
    geographyBody: string;
    developmentTitle: string;
    developmentBody: string;
    adminTitle: string;
    adminBody: string;
    communitiesTitle: string;
    communitiesBody: string;
    economyTitle: string;
    economyBody: string;
    visionTitle: string;
    visionBody: string;
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    socialLabel: string;
    formTitle: string;
    nameLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendBtn: string;
    sentSuccess: string;
    mapTitle: string;
    directionsBtn: string;
    directionsNote: string;
  };
  footer: {
    quickLinks: string;
    municipalServices: string;
    contactInfo: string;
    privacyPolicy: string;
    terms: string;
    copyright: string;
    description: string;
  };
  admin: {
    title: string;
    signOut: string;
    overview: string;
    applications: string;
    news: string;
    projects: string;
    gallery: string;
    settings: string;
    messages: string;
    users: string;
  };
  categories: Record<ApplicationCategory, string>;
  appStatuses: Record<ApplicationStatus, string>;
  newsCategories: Record<NewsCategory, string>;
  projectCategories: Record<ProjectCategory, string>;
  projectStatuses: Record<ProjectStatus, string>;
}> = {
  so: {
    brandTitle: 'CEERIGAABO MUNICIPALITY',
    brandSubtitle: 'Dawladda Hoose ee Degmada Ceerigaabo',
    locationLabel: 'Ceerigaabo, Somaliland',
    nav: {
      home: 'Bogga Hore',
      municipality: 'Degmada',
      services: 'Adeegyada',
      projects: 'Mashaariicda',
      news: 'Wararka',
      about: 'Ku Saabsan',
      contact: 'La Xidhiidh',
      admin: 'Maamulka',
    },
    hero: {
      welcomeSmall: 'Ku soo dhowaada',
      mainHeading: 'Ceerigaabo Municipality',
      subtitle: 'Dhismaha Mustaqbal Wanaagsan iyada oo loo marayo Adeegyada Dadweynaha iyo Horumarinta Bulshada.',
      somaliLine: 'Ku soo dhowaada Dawladda Hoose ee Degmada Ceerigaabo.',
      primaryCta: 'Sahami Adeegyada →',
      secondaryCta: 'Baro Degmada',
      pillars: [
        'Maamul Wanaag & Hufnaan',
        'Horumarinta Bulshada',
        'Adeegyo Tayo Leh oo Loo Siman Yahay',
        'Ceerigaabo oo Barwaaqo ah',
      ],
    },
    search: {
      placeholder: 'Raadi adeegyo, warar, mashaariic, ama waaxo...',
      button: 'Raadi',
      noResults: 'Wax natiijo ah lagama helin raadintaada.',
      resultsTitle: 'Natiijooyinka Raadinta',
    },
    mayor: {
      sectionTitle: 'Xafiiska Maayarka Degmada Ceerigaabo',
      visionLabel: 'Hiigsiga (Vision)',
      missionLabel: 'Hadafka (Mission)',
      prioritiesLabel: 'Mudnaanta Hoggaaminta',
      statementsLabel: 'Hadallada Rasmiga ah & Wargelinta',
      viewAllDepartments: 'Eeg Dhammaan Waaxyaha Degmada',
    },
    departments: {
      sectionTitle: 'Waaxyaha Dawladda Hoose',
      sectionSubtitle: 'Qaab-dhismeedka fulinta adeegyada, qorsheynta, iyo horumarinta degmada Ceerigaabo.',
      responsibilities: 'Waajibaadka Shaqo',
      servicesOffered: 'Adeegyada ay Bixiso',
      officeHours: 'Saacadaha Shaqada',
    },
    services: {
      sectionTitle: 'Adeegyada Dawladda Hoose',
      sectionSubtitle: 'Adeegyo dhijitaal ah iyo kuwo xafiis oo loogu talagalay muwaadiniinta iyo ganacsatada Ceerigaabo.',
      requirements: 'Shuruudaha Looga Baahan Yahay',
      applyBtn: 'Codso Online →',
      allCategories: 'Dhammaan Adeegyada',
    },
    applications: {
      formTitle: 'Nidaamka Codsiyada Online-ka ah',
      formSubtitle: 'Buuxi foomka hoose si aad u gudbiso codsi rasmi ah ama cabasho.',
      applicantName: 'Magaca Buuxa ee Codsatada',
      phone: 'Lambarka Telefoonka',
      email: 'Cinwaanka Email-ka',
      category: 'Nooca Codsiga',
      description: 'Faahfaahinta Codsiga',
      document: 'Ku lifaaq Dukumenti Taageero ah (PDF, JPG, PNG)',
      uploadHint: 'Dooro fayl (ugu badnaan 5MB)',
      submitBtn: 'Dir Codsiga',
      submitting: 'Waa la dirayaa...',
      successTitle: 'Codsigaaga waa la gudbiyay!',
      successSubtitle: 'Kaydi lambarkaaga tixraaca si aad ula socoto heerka codsigaaga.',
      referenceLabel: 'Lambarka Tixraaca',
      trackTitle: 'La Soco Heerka Codsigaaga',
      trackSubtitle: 'Geli lambarka tixraaca (tusaale CRG-2026-0001) si aad u aragto xaaladda codsiga.',
      trackPlaceholder: 'Geli lambarka tixraaca (CRG-2026-...)',
      trackBtn: 'Hubi Xaaladda',
      submittedAt: 'La gudbiyay',
      updatedAt: 'Cusboonaysiintii u dambaysay',
      statusLabel: 'Xaaladda Codsiga',
      officialNotes: 'Jawaabta / Faahfaahinta Maamulka',
      notFound: 'Lama helin codsi wata lambarkaas tixraac.',
    },
    projects: {
      sectionTitle: 'Mashaariicda Horumarinta Degmada',
      sectionSubtitle: 'Kaabayaasha dhaqaalaha, waddooyinka, qorsheynta magaalada, iyo nadaafadda Ceerigaabo.',
      location: 'Goobta',
      startDate: 'Taariikhda Bilowga',
      completionDate: 'Taariikhda Dhammaadka',
      status: 'Xaaladda',
      allProjects: 'Dhammaan Mashaariicda',
      marketTitle: 'Suuqa Degmada & Dhaqaalaha Maxalliga ah',
      marketSubtitle: 'Halbowlaha ganacsiga, wax-soo-saarka, iyo shaqo-abuurka gobolka Sanaag.',
      marketBody: 'Suuqa Dhexe ee Ceerigaabo iyo suuqyada xaafaduhu waxay udub-dhexaad u yihiin nolosha dhaqaale ee bulshada. Dawladda Hoose waxay ka shaqaysaa fududaynta shatiyada ganacsiga, nadiifinta marinnada suuqa, iyo taageerada ganacsatada yaryar.',
      marketPoints: [
        'Suuqyada maxalliga ah iyo xoolaha nool',
        'Ganacsiyada yaryar iyo kuwa dhexdhexaadka ah',
        'Shatiyada ganacsiga iyo diiwaangelinta degdegga ah',
        'Kobcinta dhaqaalaha iyo bilicda goobaha ganacsiga',
      ],
      marketCta: 'Codso Shatiga Ganacsiga →',
    },
    news: {
      sectionTitle: 'Wararka & Wargelinta Rasmiga ah',
      sectionSubtitle: 'Wararkii u dambeeyay, ogeysiisyada dadweynaha, iyo munaasabadaha Dawladda Hoose.',
      pinnedLabel: 'Ogeysiis Muhiim ah',
      readMore: 'Akhri Faahfaahinta →',
      backToNews: '← Ku laabo Wararka',
      allNews: 'Dhammaan',
      publishedOn: 'La daabacay',
      byAuthor: 'Waxaa qoray',
    },
    gallery: {
      sectionTitle: 'Kaydka Sawirrada & Muuqaallada',
      sectionSubtitle: 'Muuqaallada magaalada Ceerigaabo, hoggaanka, munaasabadaha, suuqyada, iyo mashaariicda.',
      allMedia: 'Dhammaan',
      categories: {
        city: 'Magaalada Ceerigaabo',
        leadership: 'Hoggaanka Degmada',
        events: 'Munaasabadaha Rasmiga ah',
        markets: 'Suuqyada Maxalliga ah',
        projects: 'Mashaariicda Horumarinta',
        community: 'Hawlaha Bulshada',
      },
    },
    about: {
      sectionTitle: 'Ku Saabsan Magaalada Ceerigaabo',
      sectionSubtitle: 'Taariikhda, juqraafiga, maamulka, iyo hiigsiga horumarineed ee xarunta gobolka Sanaag.',
      historyTitle: 'Taariikhda Ceerigaabo',
      historyBody: 'Ceerigaabo waa xarunta taariikhiga ah ee gobolka Sanaag ee Jamhuuriyadda Somaliland. Waxay caan ku tahay ilbaxnimo fac weyn, ganacsiga xoolaha, fooxa, iyo beeraha buuraleyda ah ee qarniyo soo jiray.',
      geographyTitle: 'Juqraafiga & Cimilada',
      geographyBody: 'Magaaladu waxay ku taallaa dhul sare oo jooggiisu ka sarreeyo 1,750 mitir badda korkeeda, una dhow buuraleyda cagaaran ee Daallo iyo Surad. Tani waxay siisaa cimilo qabow oo saxar la’aan ah sannadka oo dhan.',
      developmentTitle: 'Horumarinta Magaalada',
      developmentBody: 'Sanadihii u dambeeyay, Ceerigaabo waxay ku tallaabsatay koboc ballaadhan oo dhanka dhismaha, waddooyinka, xarumaha waxbarashada, adeegyada caafimaadka, iyo ballaadhinta xaafadaha cusub.',
      adminTitle: 'Maamulka Dawladda Hoose',
      adminBody: 'Dawladda Hoose ee Degmada Ceerigaabo waxay ka kooban tahay Golaha Deegaanka ee la soo doortay, Xafiiska Maayarka, iyo siddeed waaxood oo u adeega bulshada iyagoo ku shaqeynaya hufnaan iyo nidaam sharci.',
      communitiesTitle: 'Bulshada Maxalliga ah',
      communitiesBody: 'Bulshada Ceerigaabo waxaa lagu yaqaannaa nabad-jacayl, iskaashi bulsho, marti-soor, iyo ka qaybgalka firfircoon ee mashaariicda danta guud.',
      economyTitle: 'Dhaqaalaha & Suuqyada Maxalliga ah',
      economyBody: 'Dhaqaalaha degmadu wuxuu ku tiirsan yahay xoolaha nool, ganacsiga tafaariiqda, wax-soo-saarka beeraha, fooxa iyo maydiga, iyo ganacsiga yaryar ee Suuqa Dhexe ee Ceerigaabo.',
      visionTitle: 'Hiigsiga Horumarinta',
      visionBody: 'Hadafka mustaqbalku waa in Ceerigaabo noqoto magaalo casri ah oo leh waddooyin laami ah, adeegyo dhijitaal ah, suuqyo nidaamsan, iyo dalxiis deegaan oo waara.',
    },
    contact: {
      sectionTitle: 'La Xidhiidh Dawladda Hoose',
      sectionSubtitle: 'Nala soo xidhiidh wixii su’aalo, codsiyo, ama booqasho xafiis ah.',
      addressLabel: 'Cinwaanka Xafiiska',
      phoneLabel: 'Telefoonka Rasmiga ah',
      emailLabel: 'Email-ka Rasmiga ah',
      hoursLabel: 'Saacadaha Shaqada',
      socialLabel: 'Baraha Bulshada',
      formTitle: 'Noo Soo Dir Farriin',
      nameLabel: 'Magacaaga',
      subjectLabel: 'Mawduuca',
      messageLabel: 'Farriintaada',
      sendBtn: 'Dir Farriinta',
      sentSuccess: 'Waad ku mahadsan tahay! Farriintaada waa la helay waxaana dib kuula soo xidhiidhi doona xafiiska ku habboon.',
      mapTitle: 'Goobta Xarunta Dawladda Hoose ee Ceerigaabo',
      directionsBtn: 'Ka fur Google Maps (Directions) ↗',
      directionsNote: 'Xarunta Dawladda Hoose waxay ku taal bartamaha magaalada Ceerigaabo, u dhow Suuqa Dhexe iyo jidka weyn ee Sanaag.',
    },
    footer: {
      quickLinks: 'Xiriirinta Degdegga ah',
      municipalServices: 'Adeegyada Degmada',
      contactInfo: 'Xogta Xidhiidhka',
      privacyPolicy: 'Siyaasadda Asturnaanta',
      terms: 'Shuruudaha Isticmaalka',
      copyright: '© 2026 Dawladda Hoose ee Degmada Ceerigaabo — Somaliland. Xuquuqda oo dhan way dhowran tahay.',
      description: 'Barta rasmiga ah ee Dawladda Hoose ee Degmada Ceerigaabo ee Gobolka Sanaag, Somaliland.',
    },
    admin: {
      title: 'Guddiga Maamulka (Admin Dashboard)',
      signOut: 'Ka Bax',
      overview: 'Guudmar',
      applications: 'Codsiyada',
      news: 'Wararka',
      projects: 'Mashaariicda',
      gallery: 'Sawirrada',
      settings: 'Dejinta & Maayarka',
      messages: 'Farriimaha',
      users: 'Isticmaalayaasha',
    },
    categories: {
      business_license: 'Shatiga Ganacsiga',
      business_registration: 'Diiwaangelinta Ganacsiga',
      building_permit: 'Oggolaanshaha Dhismaha',
      land_property: 'Adeegyada Dhulka & Hantida',
      waste_collection: 'Ururinta Qashinka',
      public_complaint: 'Cabashada Dadweynaha',
      general_inquiry: 'Su’aal Guud / Talo',
    },
    appStatuses: {
      pending: 'La Gudbiyay (Sugaya)',
      under_review: 'Dib-u-eegis ayuu ku Jiraa',
      approved: 'La Ansixiyay',
      rejected: 'La Diiday',
    },
    newsCategories: {
      news: 'Warar',
      announcement: 'Ogeysiis Rasmi ah',
      notice: 'Wargelin Dadweyne',
      event: 'Munaasabad',
      community: 'Bulsho',
      update: 'Cusboonaysiin',
    },
    projectCategories: {
      road_construction: 'Dhismaha Waddooyinka',
      road_maintenance: 'Dayactirka Waddooyinka',
      public_infrastructure: 'Kaabayaasha Guud',
      urban_development: 'Horumarinta Magaalada',
      market_improvements: 'Horumarinta Suuqa',
      sanitation_projects: 'Mashaariicda Nadaafadda',
    },
    projectStatuses: {
      planned: 'Qorshaysan',
      in_progress: 'Socda',
      under_review: 'Dib-u-eegis',
      completed: 'Dhammaaday',
    },
  },
  en: {
    brandTitle: 'CEERIGAABO MUNICIPALITY',
    brandSubtitle: 'Dawladda Hoose ee Degmada Ceerigaabo',
    locationLabel: 'Ceerigaabo, Somaliland',
    nav: {
      home: 'Home',
      municipality: 'Municipality',
      services: 'Services',
      projects: 'Projects',
      news: 'News',
      about: 'About Us',
      contact: 'Contact',
      admin: 'Admin',
    },
    hero: {
      welcomeSmall: 'Welcome to',
      mainHeading: 'Ceerigaabo Municipality',
      subtitle: 'Building a Better Future Through Public Services and Community Development.',
      somaliLine: 'Ku soo dhowaada Dawladda Hoose ee Degmada Ceerigaabo.',
      primaryCta: 'Explore Services →',
      secondaryCta: 'Learn About Us',
      pillars: [
        'Good Governance & Transparency',
        'Community Development',
        'Better Services for All',
        'A Prosperous Ceerigaabo',
      ],
    },
    search: {
      placeholder: 'Search municipal services, news, projects, or departments...',
      button: 'Search',
      noResults: 'No matching records found for your query.',
      resultsTitle: 'Search Results',
    },
    mayor: {
      sectionTitle: 'Office of the Mayor',
      visionLabel: 'Municipal Vision',
      missionLabel: 'Municipal Mission',
      prioritiesLabel: 'Leadership Priorities',
      statementsLabel: 'Official Statements & Public Announcements',
      viewAllDepartments: 'Explore Municipal Departments',
    },
    departments: {
      sectionTitle: 'Municipal Departments',
      sectionSubtitle: 'Dedicated administrative divisions delivering essential civic operations across Ceerigaabo.',
      responsibilities: 'Core Responsibilities',
      servicesOffered: 'Department Services',
      officeHours: 'Office Hours',
    },
    services: {
      sectionTitle: 'Municipal Services',
      sectionSubtitle: 'Citizen-first licensing, permitting, sanitation, and infrastructure services for Ceerigaabo.',
      requirements: 'Required Information',
      applyBtn: 'Apply Online →',
      allCategories: 'All Services',
    },
    applications: {
      formTitle: 'Online Application & Request Portal',
      formSubtitle: 'Complete the official form below to submit a permit, license, service request, or complaint.',
      applicantName: 'Full Name of Applicant',
      phone: 'Telephone Number',
      email: 'Email Address',
      category: 'Application Category',
      description: 'Detailed Description',
      document: 'Supporting Document Upload (PDF, JPG, PNG)',
      uploadHint: 'Choose file (max 5MB)',
      submitBtn: 'Submit Application',
      submitting: 'Submitting...',
      successTitle: 'Application Submitted Successfully',
      successSubtitle: 'Please retain your official reference number to track processing updates.',
      referenceLabel: 'Reference Number',
      trackTitle: 'Track Application Status',
      trackSubtitle: 'Enter your reference number (e.g. CRG-2026-0001) to view real-time municipal review status.',
      trackPlaceholder: 'Enter reference number (CRG-2026-...)',
      trackBtn: 'Check Status',
      submittedAt: 'Submitted',
      updatedAt: 'Last Updated',
      statusLabel: 'Current Status',
      officialNotes: 'Municipal Review Notes',
      notFound: 'No application found with that reference number.',
    },
    projects: {
      sectionTitle: 'Development Projects',
      sectionSubtitle: 'Urban roads, infrastructure, market upgrades, and city planning initiatives across Ceerigaabo.',
      location: 'Location',
      startDate: 'Start Date',
      completionDate: 'Target Completion',
      status: 'Status',
      allProjects: 'All Projects',
      marketTitle: 'Municipal Market & Local Economy',
      marketSubtitle: 'Supporting local traders, small businesses, and sustainable commerce in Sanaag.',
      marketBody: 'Ceerigaabo’s municipal markets serve as the economic center of the district. The Municipality partners with merchants and small enterprises to streamline business licensing, improve market sanitation, and foster fair commercial growth.',
      marketPoints: [
        'Central & neighborhood local markets',
        'Small & medium enterprise support',
        'Streamlined commercial business licensing',
        'Inclusive local economic development',
      ],
      marketCta: 'Apply for Business License →',
    },
    news: {
      sectionTitle: 'News & Official Announcements',
      sectionSubtitle: 'Public notices, civic ceremonies, municipal updates, and community activities in Ceerigaabo.',
      pinnedLabel: 'Official Notice',
      readMore: 'Read Full Article →',
      backToNews: '← Back to News Portal',
      allNews: 'All Updates',
      publishedOn: 'Published',
      byAuthor: 'Issued by',
    },
    gallery: {
      sectionTitle: 'Photo & Video Gallery',
      sectionSubtitle: 'Visual documentation of Ceerigaabo’s landscape, leadership, civic events, markets, and projects.',
      allMedia: 'All Media',
      categories: {
        city: 'Ceerigaabo City',
        leadership: 'Municipal Leadership',
        events: 'Official Events',
        markets: 'Local Markets',
        projects: 'Development Projects',
        community: 'Community Activities',
      },
    },
    about: {
      sectionTitle: 'About Ceerigaabo',
      sectionSubtitle: 'History, highland geography, civic governance, and development vision of Sanaag’s capital.',
      historyTitle: 'History of Ceerigaabo',
      historyBody: 'Ceerigaabo stands as the historic administrative and commercial capital of the Sanaag region in Somaliland, renowned for centuries of pastoral trade, frankincense commerce, and civic resilience.',
      geographyTitle: 'Geography & Highland Climate',
      geographyBody: 'Positioned on an elevated plateau above 1,750 meters and bordered by the forested Daallo Escarpment and Surad mountains, Ceerigaabo enjoys one of the coolest and most scenic climates in the Horn of Africa.',
      developmentTitle: 'City Development',
      developmentBody: 'Ceerigaabo is experiencing steady urban growth with expanding residential neighborhoods, graded corridors, educational institutions, and upgraded municipal market zones.',
      adminTitle: 'Municipal Administration',
      adminBody: 'Ceerigaabo Municipality operates under an elected District Council led by the Mayor’s Office and eight specialized departments dedicated to transparent public service delivery.',
      communitiesTitle: 'Local Communities',
      communitiesBody: 'The people of Ceerigaabo are distinguished by strong civic unity, hospitality, active youth organizations, and community-led neighborhood stewardship.',
      economyTitle: 'Economic Activities & Local Markets',
      economyBody: 'Local livelihoods center on livestock trade, frankincense and natural resins, highland agriculture, retail commerce, and vibrant daily exchange across Ceerigaabo Central Market.',
      visionTitle: 'Development Vision',
      visionBody: 'Our shared vision is an orderly, clean, and prosperous highland city featuring resilient roads, accessible digital municipal services, and thriving local enterprise.',
    },
    contact: {
      sectionTitle: 'Contact Us & Location',
      sectionSubtitle: 'Reach the Ceerigaabo Municipal Headquarters for inquiries, services, and civic appointments.',
      addressLabel: 'Municipal Office Address',
      phoneLabel: 'Official Telephone',
      emailLabel: 'Official Email',
      hoursLabel: 'Working Hours',
      socialLabel: 'Official Social Channels',
      formTitle: 'Send a Direct Message',
      nameLabel: 'Your Full Name',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      sendBtn: 'Send Message',
      sentSuccess: 'Thank you. Your message has been recorded and forwarded to the relevant municipal desk.',
      mapTitle: 'Ceerigaabo Municipal Headquarters Location',
      directionsBtn: 'Open Directions in Google Maps ↗',
      directionsNote: 'Located in central Ceerigaabo near the main commercial market and Sanaag administrative boulevard.',
    },
    footer: {
      quickLinks: 'Quick Links',
      municipalServices: 'Municipal Services',
      contactInfo: 'Contact Information',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms and Conditions',
      copyright: '© 2026 Ceerigaabo Municipal Government — Somaliland. All rights reserved.',
      description: 'Official Municipal Portal of Dawladda Hoose ee Degmada Ceerigaabo, Sanaag Region, Somaliland.',
    },
    admin: {
      title: 'Administration Dashboard',
      signOut: 'Sign Out',
      overview: 'Overview',
      applications: 'Applications',
      news: 'News & Notices',
      projects: 'Projects',
      gallery: 'Gallery',
      settings: 'Site & Mayor',
      messages: 'Messages',
      users: 'Staff & Roles',
    },
    categories: {
      business_license: 'Business License',
      business_registration: 'Business Registration',
      building_permit: 'Building Permit',
      land_property: 'Land & Property Request',
      waste_collection: 'Waste Collection Request',
      public_complaint: 'Public Complaint',
      general_inquiry: 'General Inquiry',
    },
    appStatuses: {
      pending: 'Pending Review',
      under_review: 'Under Review',
      approved: 'Approved',
      rejected: 'Rejected',
    },
    newsCategories: {
      news: 'News',
      announcement: 'Official Announcement',
      notice: 'Public Notice',
      event: 'Government Event',
      community: 'Community Activity',
      update: 'Municipal Update',
    },
    projectCategories: {
      road_construction: 'Road Construction',
      road_maintenance: 'Road Maintenance',
      public_infrastructure: 'Public Infrastructure',
      urban_development: 'Urban Development',
      market_improvements: 'Market Improvements',
      sanitation_projects: 'Sanitation Projects',
    },
    projectStatuses: {
      planned: 'Planned',
      in_progress: 'In Progress',
      under_review: 'Under Review',
      completed: 'Completed',
    },
  },
  ar: {
    brandTitle: 'بلدية عيرجابو',
    brandSubtitle: 'Dawladda Hoose ee Degmada Ceerigaabo',
    locationLabel: 'عيرجابو، أرض الصومال',
    nav: {
      home: 'الرئيسية',
      municipality: 'البلدية',
      services: 'الخدمات',
      projects: 'المشاريع',
      news: 'الأخبار',
      about: 'عن عيرجابو',
      contact: 'اتصل بنا',
      admin: 'الإدارة',
    },
    hero: {
      welcomeSmall: 'مرحباً بكم في',
      mainHeading: 'بلدية عيرجابو',
      subtitle: 'بناء مستقبل أفضل من خلال الخدمات العامة والتنمية المجتمعية.',
      somaliLine: 'Ku soo dhowaada Dawladda Hoose ee Degmada Ceerigaabo.',
      primaryCta: 'استكشف الخدمات ←',
      secondaryCta: 'تعرف علينا',
      pillars: [
        'الحوكمة الرشيدة والشفافية',
        'تنمية المجتمع المحلي',
        'خدمات أفضل للجميع',
        'عيرجابو مزدهرة',
      ],
    },
    search: {
      placeholder: 'ابحث عن الخدمات، الأخبار، المشاريع، أو الإدارات...',
      button: 'بحث',
      noResults: 'لم يتم العثور على نتائج مطابقة لبحثك.',
      resultsTitle: 'نتائج البحث',
    },
    mayor: {
      sectionTitle: 'مكتب عمدة بلدية عيرجابو',
      visionLabel: 'الرؤية البلدية',
      missionLabel: 'الرسالة البلدية',
      prioritiesLabel: 'أولويات القيادة',
      statementsLabel: 'البيانات الرسمية والإعلانات العامة',
      viewAllDepartments: 'استعراض الإدارات البلدية',
    },
    departments: {
      sectionTitle: 'الإدارات البلدية',
      sectionSubtitle: 'أقسام متخصصة لتقديم الخدمات الأساسية وتنفيذ خطط التنمية في عيرجابو.',
      responsibilities: 'المسؤوليات الرئيسية',
      servicesOffered: 'الخدمات المقدمة',
      officeHours: 'ساعات العمل',
    },
    services: {
      sectionTitle: 'الخدمات البلدية',
      sectionSubtitle: 'خدمات التراخيص والتصاريح والنظافة والبنية التحتية لمواطني وتجار عيرجابو.',
      requirements: 'المتطلبات الأساسية',
      applyBtn: 'تقدم بالطلب إلكترونياً ←',
      allCategories: 'جميع الخدمات',
    },
    applications: {
      formTitle: 'نظام الطلبات الإلكترونية',
      formSubtitle: 'املأ النموذج الرسمي أدناه لتقديم طلب رخصة أو تصريح أو خدمة بلدية أو شكوى.',
      applicantName: 'الاسم الكامل لمقدم الطلب',
      phone: 'رقم الهاتف',
      email: 'البريد الإلكتروني',
      category: 'فئة الطلب',
      description: 'وصف الطلب بالتفصيل',
      document: 'إرفاق مستند داعم (PDF, JPG, PNG)',
      uploadHint: 'اختر ملفاً (الحد الأقصى 5 ميجابايت)',
      submitBtn: 'إرسال الطلب',
      submitting: 'جاري الإرسال...',
      successTitle: 'تم إرسال الطلب بنجاح',
      successSubtitle: 'يرجى الاحتفاظ بالرقم المرجعي لمتابعة حالة طلبك.',
      referenceLabel: 'الرقم المرجعي',
      trackTitle: 'تتبع حالة الطلب',
      trackSubtitle: 'أدخل الرقم المرجعي (مثال: CRG-2026-0001) لمعرفة حالة المراجعة.',
      trackPlaceholder: 'أدخل الرقم المرجعي (CRG-2026-...)',
      trackBtn: 'تحقق من الحالة',
      submittedAt: 'تاريخ التقديم',
      updatedAt: 'آخر تحديث',
      statusLabel: 'الحالة الحالية',
      officialNotes: 'ملاحظات المراجعة الرسمية',
      notFound: 'لم يتم العثور على طلب بهذا الرقم المرجعي.',
    },
    projects: {
      sectionTitle: 'مشاريع التنمية البلدية',
      sectionSubtitle: 'تطوير الطرق والبنية التحتية العامة وتحسين الأسواق والتخطيط الحضري في عيرجابو.',
      location: 'الموقع',
      startDate: 'تاريخ البدء',
      completionDate: 'تاريخ الانتهاء المتوقع',
      status: 'الحالة',
      allProjects: 'جميع المشاريع',
      marketTitle: 'السوق البلدي والاقتصاد المحلي',
      marketSubtitle: 'دعم التجار المحليين والمشاريع الصغيرة والنشاط التجاري في إقليم سناج.',
      marketBody: 'يمثل السوق المركزي في عيرجابو عصب الحياة التجارية في المنطقة. تعمل البلدية مع التجار على تسهيل التراخيص التجارية وتحسين نظافة الأسواق ودعم النمو الاقتصادي.',
      marketPoints: [
        'الأسواق المركزية وأسواق الأحياء',
        'دعم المشاريع الصغيرة والمتوسطة',
        'تسهيل إجراءات التراخيص التجارية',
        'تعزيز التنمية الاقتصادية المحلية',
      ],
      marketCta: 'طلب رخصة تجارية ←',
    },
    news: {
      sectionTitle: 'الأخبار والإعلانات الرسمية',
      sectionSubtitle: 'آخر الأخبار والبيانات الرسمية والفعاليات الحكومية وأنشطة المجتمع.',
      pinnedLabel: 'إعلان هام',
      readMore: 'اقرأ التفاصيل ←',
      backToNews: '→ العودة إلى بوابة الأخبار',
      allNews: 'الكل',
      publishedOn: 'نُشر في',
      byAuthor: 'صادر عن',
    },
    gallery: {
      sectionTitle: 'معرض الصور والفيديو',
      sectionSubtitle: 'توثيق مرئي لمدينة عيرجابو والقيادة البلدية والفعاليات والأسواق والمشاريع.',
      allMedia: 'الكل',
      categories: {
        city: 'مدينة عيرجابو',
        leadership: 'القيادة البلدية',
        events: 'الفعاليات الرسمية',
        markets: 'الأسواق المحلية',
        projects: 'مشاريع التنمية',
        community: 'الأنشطة المجتمعية',
      },
    },
    about: {
      sectionTitle: 'عن مدينة عيرجابو',
      sectionSubtitle: 'التاريخ والجغرافيا والإدارة البلدية والرؤية التنموية لعاصمة إقليم سناج.',
      historyTitle: 'تاريخ عيرجابو',
      historyBody: 'تعد عيرجابو العاصمة التاريخية والإدارية لإقليم سناج في أرض الصومال، واشتهرت عبر القرون بتجارة المواشي واللبان والزراعة الجبلية.',
      geographyTitle: 'الجغرافيا والمناخ',
      geographyBody: 'تقع المدينة على هضبة مرتفعة تزيد عن 1,750 متراً فوق سطح البحر بالقرب من مرتفعات دالو الخضراء، مما يمنحها مناخاً معتدلاً ولطيفاً طوال العام.',
      developmentTitle: 'التنمية العمرانية',
      developmentBody: 'تشهد عيرجابو نمواً متواصلاً في البناء وشق الطرق وتوسيع المؤسسات التعليمية والصحية وتطوير الأحياء السكنية.',
      adminTitle: 'الإدارة البلدية',
      adminBody: 'تدار بلدية عيرجابو عبر مجلس محلي منتخب ومكتب العمدة وثماني إدارات متخصصة تعمل بشفافية لخدمة المواطنين.',
      communitiesTitle: 'المجتمع المحلي',
      communitiesBody: 'يتميز مجتمع عيرجابو بالتكافل الاجتماعي وحب السلم والمبادرات الشبابية الفاعلة في خدمة الصالح العام.',
      economyTitle: 'الأنشطة الاقتصادية والأسواق',
      economyBody: 'يعتمد الاقتصاد المحلي على الثروة الحيوانية والتجارة والزراعة وإنتاج اللبان والأنشطة الحيوية في السوق المركزي.',
      visionTitle: 'رؤية التنمية',
      visionBody: 'نتطلع إلى مدينة حديثة ومنظمة تتمتع بطرق معبدة وخدمات رقمية ميسرة وبيئة اقتصادية مزدهرة.',
    },
    contact: {
      sectionTitle: 'اتصل بنا والموقع',
      sectionSubtitle: 'تواصل مع مقر بلدية عيرجابو للاستفسارات والخدمات والمواعيد الرسمية.',
      addressLabel: 'عنوان مقر البلدية',
      phoneLabel: 'الهاتف الرسمي',
      emailLabel: 'البريد الإلكتروني الرسمي',
      hoursLabel: 'ساعات العمل',
      socialLabel: 'الحسابات الرسمية',
      formTitle: 'أرسل رسالة مباشرة',
      nameLabel: 'الاسم الكامل',
      subjectLabel: 'الموضوع',
      messageLabel: 'الرسالة',
      sendBtn: 'إرسال الرسالة',
      sentSuccess: 'شكراً لتواصلكم. تم استلام رسالتكم وإحالتها إلى الإدارة المختصة.',
      mapTitle: 'موقع مقر بلدية عيرجابو',
      directionsBtn: 'فتح الاتجاهات في خرائط جوجل ↗',
      directionsNote: 'يقع مقر البلدية في وسط مدينة عيرجابو بالقرب من السوق المركزي والشارع الإداري الرئيسي.',
    },
    footer: {
      quickLinks: 'روابط سريعة',
      municipalServices: 'الخدمات البلدية',
      contactInfo: 'معلومات الاتصال',
      privacyPolicy: 'سياسة الخصوصية',
      terms: 'الشروط والأحكام',
      copyright: '© 2026 بلدية عيرجابو — أرض الصومال. جميع الحقوق محفوظة.',
      description: 'البوابة الرسمية لبلدية عيرجابو، إقليم سناج، أرض الصومال.',
    },
    admin: {
      title: 'لوحة تحكم الإدارة',
      signOut: 'تسجيل الخروج',
      overview: 'نظرة عامة',
      applications: 'الطلبات',
      news: 'الأخبار',
      projects: 'المشاريع',
      gallery: 'المعرض',
      settings: 'الإعدادات والعمدة',
      messages: 'الرسائل',
      users: 'المستخدمون والأدوار',
    },
    categories: {
      business_license: 'رخصة عمل تجارية',
      business_registration: 'تسجيل نشاط تجاري',
      building_permit: 'تصريح بناء',
      land_property: 'طلب أراضي وعقارات',
      waste_collection: 'طلب جمع النفايات',
      public_complaint: 'شكوى عامة',
      general_inquiry: 'استفسار عام',
    },
    appStatuses: {
      pending: 'قيد الانتظار',
      under_review: 'قيد المراجعة',
      approved: 'تمت الموافقة',
      rejected: 'مرفوض',
    },
    newsCategories: {
      news: 'أخبار',
      announcement: 'إعلان رسمي',
      notice: 'إشعار عام',
      event: 'فعالية حكومية',
      community: 'نشاط مجتمعي',
      update: 'تحديث بلدي',
    },
    projectCategories: {
      road_construction: 'بناء الطرق',
      road_maintenance: 'صيانة الطرق',
      public_infrastructure: 'البنية التحتية العامة',
      urban_development: 'التطوير الحضري',
      market_improvements: 'تحسين الأسواق',
      sanitation_projects: 'مشاريع النظافة',
    },
    projectStatuses: {
      planned: 'مخطط له',
      in_progress: 'قيد التنفيذ',
      under_review: 'قيد المراجعة',
      completed: 'مكتمل',
    },
  },
};
