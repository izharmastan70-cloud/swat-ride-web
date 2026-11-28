import { ServiceItem } from '@/types';

export const SWAT_SERVICES: ServiceItem[] = [
  {
    id: 'ride',
    slug: 'ride',
    title: {
      en: 'Normal Ride',
      ur: 'نارمل رائیڈ',
      ps: 'عادي سفر',
    },
    shortDescription: {
      en: 'Explore local ride options in Mingora, Saidu Sharif, and selected Swat routes; check current availability and fare estimates in the app.',
      ur: 'مینگورہ، سیدو شریف اور منتخب سواتی راستوں کے لیے مقامی رائیڈ کے اختیارات دیکھیں۔ دستیابی اور کرائے کا اندازہ ایپ میں چیک کریں۔',
      ps: 'په مینګوره، سیدو شریف او د سوات په ټاکلو لارو کې د سفر اختیارونه وګورئ. شتون او د کرایې اټکل په اپ کې وګورئ.',
    },
    fullDescription: {
      en: 'SWAT RIDE Normal Ride is designed to help passengers request local journeys. Review fare estimates, available driver and vehicle details, payment options, and any trip or safety tools shown in your app before confirming.',
      ur: 'سوات رائیڈ نارمل رائیڈ مقامی سفر کی درخواست کے لیے بنایا گیا ہے۔ بکنگ سے پہلے ایپ میں دکھایا گیا کرایہ، دستیاب ڈرائیور اور گاڑی کی تفصیلات، ادائیگی اور حفاظتی اختیارات دیکھیں۔',
      ps: 'د سوات رایډ عادي سفر د ځايي سفر غوښتنې لپاره جوړ شوی. د بکینګ مخکې په اپ کې ښودل شوې کرایه، د چلوونکي او موټر معلومات، د پیسو ورکولو او خوندیتوب اختیارونه وګورئ.',
    },
    iconName: 'Car',
    badge: {
      en: 'Most Popular',
      ur: 'سب سے مقبول',
      ps: 'ترټولو مشهور',
    },
    themeColor: '#10B981', // Emerald
    features: [
      {
        en: 'Upfront Fare Estimate before booking',
        ur: 'بکنگ سے پہلے شفاف کرایہ کا اندازہ',
        ps: 'د بکینګ څخه مخکې د کرایې اټکل',
      },
      {
        en: 'Driver and vehicle details shown before confirmation, where available',
        ur: 'بکنگ سے پہلے دستیاب ڈرائیور اور گاڑی کی تفصیلات دیکھیں',
        ps: 'له تایید مخکې د شته چلوونکي او موټر معلومات وګورئ',
      },
      {
        en: 'Trip status and sharing tools where available in the app',
        ur: 'ایپ میں دستیاب سفر کی صورتحال اور شیئرنگ کے اختیارات',
        ps: 'په اپ کې د سفر حالت او د شریکولو شته اختیارونه',
      },
      {
        en: 'In-app safety options where available',
        ur: 'ایپ میں دستیاب حفاظتی اختیارات',
        ps: 'په اپ کې د خوندیتوب شته اختیارونه',
      },
    ],
    howItWorks: [
      {
        stepNumber: 1,
        title: { en: 'Set Pickup & Destination', ur: 'پک اپ اور منزل منتخب کریں', ps: 'د پورته کولو او د منزل ځای وټاکئ' },
        description: { en: 'Enter your pickup and destination to view a fare estimate when the app makes one available.', ur: 'اپنا پک اپ اور منزل درج کریں؛ اگر دستیاب ہو تو ایپ میں کرائے کا اندازہ دیکھیں۔', ps: 'د پورته کولو او منزل ځایونه دننه کړئ؛ که موجود وي په اپ کې د کرایې اټکل وګورئ.' },
      },
      {
        stepNumber: 2,
        title: { en: 'Check Driver & Vehicle Availability', ur: 'ڈرائیور اور گاڑی کی دستیابی دیکھیں', ps: 'د چلوونکي او موټر شتون وګورئ' },
        description: { en: 'Review the available driver and vehicle details in the app before confirming your request.', ur: 'درخواست کی تصدیق سے پہلے ایپ میں دستیاب ڈرائیور اور گاڑی کی تفصیلات دیکھیں۔', ps: 'د غوښتنې له تایید مخکې په اپ کې د شته چلوونکي او موټر معلومات وګورئ.' },
      },
      {
        stepNumber: 3,
        title: { en: 'Track & Ride Comfortably', ur: 'ٹریک کریں اور آرام سے سفر کریں', ps: 'تعقیب کړئ او په آرامۍ سره سفر وکړئ' },
        description: { en: 'Share your trip status with family and arrive safely at your destination.', ur: 'اپنے خاندان کے ساتھ سفر کی معلومات شیئر کریں اور خیریت سے منزل پر پہنچیں۔', ps: 'خپل سفر له کورنۍ سره شریک کړئ او په خوندیتوب ورسیږئ.' },
      },
    ],
    ctaText: { en: 'Book a Ride in App', ur: 'ایپ میں رائیڈ بک کریں', ps: 'په ایپ کې سفر بک کړئ' },
    ctaLink: '/download',
    secondaryCtaText: { en: 'Become a Driver', ur: 'ڈرائیور بنیں', ps: 'چلوونکی شئ' },
    secondaryCtaLink: '/driver',
    safetyNote: {
      en: 'Trip-sharing and safety tools depend on app version, device permissions, network connectivity, and availability.',
      ur: 'سفر شیئرنگ اور حفاظتی سہولیات ایپ کے ورژن، اجازتوں، نیٹ ورک اور دستیابی پر منحصر ہیں۔',
      ps: 'د سفر شریکول او د خوندیتوب وسایل د اپ نسخې، اجازو، شبکې او شتون پورې اړه لري.',
    },
  },
  {
    id: 'food',
    slug: 'food',
    title: {
      en: 'Food Delivery',
      ur: 'فوڈ ڈیلیوری',
      ps: 'خواړه رسول',
    },
    shortDescription: {
      en: 'Explore menus from participating local restaurants where available. Order and delivery options depend on the restaurant and service area.',
      ur: 'سوات کے بہترین مقامی پکوان اور مشہور ریسٹورانٹ سے گرم اور لذیذ کھانے کی تیز ترین ڈیلیوری۔',
      ps: 'د سوات غوره محلي خواړه او مشهور رستورانتونو څخه د تودو او خوندورو خوړو ګړندی رسول.',
    },
    fullDescription: {
      en: 'Browse food options in your area. Menus, order status, delivery partners, and payment methods depend on participating restaurants and the features available in your app.',
      ur: 'مینگورہ، سیدو شریف اور فضاگٹ کے بہترین ریسٹورانٹ سے سواتی پکوان، ٹراؤٹ مچھلی، کباب اور دیگر لذیذ کھانوں کی ڈیلیوری کا تجربہ کریں۔',
      ps: 'د مینګورې، سیدو شریف او فضا ګاټ له غوره رستورانتونو څخه د سواتي خوړو، کباب او نورو خوندورو خوړو رسول تجربه کړئ.',
    },
    iconName: 'Utensils',
    badge: {
      en: 'Fresh & Fast',
      ur: 'تازہ اور تیز',
      ps: 'تازه او ګړندی',
    },
    themeColor: '#F59E0B', // Amber Gold
    features: [
      {
        en: 'Menus from participating restaurant partners where available',
        ur: 'سوات کے تصدیق شدہ ریسٹورانٹ پارٹنرز کا بہترین مینیو',
        ps: 'د سوات د تایید شویو رستورانتونو غوره مینیو',
      },
      {
        en: 'Order status and delivery updates when available',
        ur: 'کچن میں تیاری اور رائیڈر کا لائیو ٹریکنگ نظام',
        ps: 'د پخلنځي چمتووالي او رایډر ژوندۍ څارنه',
      },
      {
        en: 'Delivery and handling details shown by the restaurant or rider',
        ur: 'گرم کھانوں کے لیے خصوصی تھرمل انسلٹڈ ڈیلیوری بیگز',
        ps: 'د تودو خوړو لپاره ځانګړي حرارتي کڅوړې',
      },
      {
        en: 'Payment options displayed at checkout',
        ur: 'کیش آن ڈیلیوری اور والٹ ادائیگی کے آسان اختیارات',
        ps: 'د تحویل پر مهال د پیسو ورکولو او والټ اختیارونه',
      },
    ],
    howItWorks: [
      {
        stepNumber: 1,
        title: { en: 'Browse Restaurants', ur: 'ریسٹورانٹ منتخب کریں', ps: 'رستورانتونه وپلټئ' },
        description: { en: 'Explore authentic Swat eateries and filter by cuisine or location.', ur: 'سوات کے بہترین ریسٹورانٹ دیکھیں اور اپنی پسند کا کھانا چنیں۔', ps: 'د سوات غوره رستورانتونه وګورئ او خواړه وټاکئ.' },
      },
      {
        stepNumber: 2,
        title: { en: 'Restaurant Prepares Order', ur: 'ریسٹورانٹ کی تیاری', ps: 'رستورانت خواړه چمتو کوي' },
        description: { en: 'Your meal is freshly cooked and packed hygienically.', ur: 'آپ کا کھانا تازہ تیار کیا جاتا ہے اور صفائی سے پیک ہوتا ہے۔', ps: 'ستاسو خواړه تازه پخیږي او په پاکوالي بسته کیږي.' },
      },
      {
        stepNumber: 3,
        title: { en: 'Fast Rider Delivery', ur: 'رائیڈر کے ذریعے تیز ڈیلیوری', ps: 'د رایډر لخوا ګړندی رسول' },
        description: { en: 'Follow the order status and delivery information shown in your app.', ur: 'اپنے رائیڈر کو میپ پر ٹریک کریں جو سیدھا آپ کے دروازے پر پہنچے گا۔', ps: 'خپل رایډر په نقشه کې تعقیب کړئ چې مستقیم ستاسو دروازې ته راځي.' },
      },
    ],
    ctaText: { en: 'Order Food in App', ur: 'ایپ سے کھانا منگوائیں', ps: 'په ایپ کې خواړه وپلورئ' },
    ctaLink: '/download',
    secondaryCtaText: { en: 'Partner Your Restaurant', ur: 'ریسٹورانٹ رجسٹر کریں', ps: 'خپل رستورانت ثبت کړئ' },
    secondaryCtaLink: '/restaurant-partner',
  },
  {
    id: 'cargo',
    slug: 'cargo',
    title: {
      en: 'Cargo & Logistics',
      ur: 'کارگو اور لاجسٹکس',
      ps: 'کارګو او لوژستیک',
    },
    shortDescription: {
      en: 'Dependable goods transport, parcel delivery, and commercial load movement across Swat with vehicle tier options.',
      ur: 'سوات بھر میں سامان کی ترسیل، پارسل ڈیلیوری اور تجارتی لوڈ کے لیے قابل اعتماد کارگو سروس۔',
      ps: 'په ټول سوات کې د توکو لیږد، پارسل رسولو او سوداګریز بار لپاره د باور وړ کارګو خدمت.',
    },
    fullDescription: {
      en: 'From documents and retail parcels to heavy commercial equipment, SWAT RIDE Cargo offers specialized vehicle tiers (Express, Economy, Heavy, Documents, Fragile, and Buy-For-Me concierge where available) with secure chain-of-custody tracking.',
      ur: 'اہم دستاویزات سے لے کر تجارتی سامان تک، سوات رائیڈ کارگو مختلف گاڑیوں کے اختیارات اور محفوظ ٹریکنگ کے ساتھ سامان کی ترسیل فراہم کرتا ہے۔',
      ps: 'له مهمو اسنادو څخه تر سوداګریزو توکو پورې، سوات رایډ کارګو د مختلفو موټرو او خوندي تعقیب سره د توکو لیږد چمتو کوي.',
    },
    iconName: 'Truck',
    badge: {
      en: 'Express & Heavy Tiered',
      ur: 'ایکسپریس اور ہیوی لوڈ',
      ps: 'ایکسپریس او دروند بار',
    },
    themeColor: '#38BDF8', // Sky Blue
    features: [
      {
        en: 'Multiple vehicle tiers: Express, Economy & Heavy Cargo',
        ur: 'مختلف گاڑیوں کی کیٹگریز: ایکسپریس، اکانومی، اور ہیوی کارگو',
        ps: 'د موټرو مختلف کټګورۍ: ایکسپریس، اکانومي، او دروند کارګو',
      },
      {
        en: 'Specialized handling for fragile & commercial goods',
        ur: 'نازک اور تجارتی سامان کی حفاظت کے ساتھ ترسیل',
        ps: 'د نازکو او سوداګریزو توکو د خوندیتوب سره لیږد',
      },
      {
        en: 'Transparent weight and distance pricing',
        ur: 'وزن اور فاصلے کے حساب سے شفاف نرخ',
        ps: 'د وزن او واټن له مخې شفاف نرخونه',
      },
      {
        en: 'Digital pickup & delivery proof verification',
        ur: 'سامان اٹھانے اور ڈیلیور کرنے کی ڈیجیٹل تصدیق',
        ps: 'د توکو پورته کولو او رسولو ډیجیټل تصدیق',
      },
    ],
    howItWorks: [
      {
        stepNumber: 1,
        title: { en: 'Select Cargo Category', ur: 'کارگو کی قسم چنیں', ps: 'د کارګو ډول وټاکئ' },
        description: { en: 'Choose between Express parcel, Fragile, or Heavy commercial transport.', ur: 'ایکسپریس پارسل، نازک سامان یا ہیوی کارگو کا انتخاب کریں۔', ps: 'ایکسپریس پارسل، نازک توکي یا دروند کارګو وټاکئ.' },
      },
      {
        stepNumber: 2,
        title: { en: 'Driver Assignment & Loading', ur: 'ڈرائیور کا تعین اور لوڈنگ', ps: 'د چلوونکي ټاکنه او بارول' },
        description: { en: 'An appropriate cargo vehicle arrives to inspect and safely load your goods.', ur: 'موزوں کارگو گاڑی آپ کا سامان محفوظ طریقے سے لوڈ کرنے پہنچتی ہے۔', ps: 'مناسب کارګو موټر ستاسو توکي په خوندي ډول بارولو لپاره راځي.' },
      },
      {
        stepNumber: 3,
        title: { en: 'Delivery Confirmation', ur: 'ڈیلیوری کی تصدیق', ps: 'د سپارلو تایید' },
        description: { en: 'Recipient confirms delivery via OTP or authorized signature.', ur: 'وصول کنندہ OTP یا دستخط کے ذریعے سامان کی تصدیق کرتا ہے۔', ps: 'ترلاسه کونکی د OTP یا لاسلیک له لارې د توکو تصدیق کوي.' },
      },
    ],
    ctaText: { en: 'Book Cargo in App', ur: 'ایپ سے کارگو بک کریں', ps: 'په ایپ کې کارګو بک کړئ' },
    ctaLink: '/download',
    secondaryCtaText: { en: 'Become a Cargo Driver', ur: 'کارگو ڈرائیور بنیں', ps: 'د کارګو چلوونکی شئ' },
    secondaryCtaLink: '/cargo-driver',
  },
  {
    id: 'student-ride',
    slug: 'student-ride',
    title: {
      en: 'Student Ride & School Transport',
      ur: 'اسٹوڈنٹ رائیڈ اور اسکول ٹرانسپورٹ',
      ps: 'د زده کونکو سفر او د ښوونځي ټرانسپورټ',
    },
    shortDescription: {
      en: 'Student transport information to help families plan routes, schedules, provider details, and guardian handovers. Confirm arrangements before service begins.',
      ur: 'طلبہ کی ماہانہ ٹرانسپورٹ کے لیے راستے، اوقات، فراہم کنندہ اور سرپرست کے حوالے کرنے کے انتظامات پہلے سے طے کریں۔',
      ps: 'د زده کوونکو د میاشتني ترانسپورت لپاره لاره، وختونه، خدمت وړاندې کوونکی او د سرپرست د سپارلو چارې مخکې تایید کړئ.',
    },
    fullDescription: {
      en: 'SWAT RIDE Student Ride information helps families compare recurring transport options. Confirm the assigned provider, driver and vehicle details, schedule, fees, guardian handover process, and any available app updates before starting.',
      ur: 'سوات رائیڈ اسٹوڈنٹ رائیڈ والدین کو ماہانہ ٹرانسپورٹ کے اختیارات سمجھنے میں مدد دیتا ہے۔ سروس شروع کرنے سے پہلے ڈرائیور، گاڑی، اوقات، فیس اور سرپرست کے حوالے کرنے کا طریقہ طے کریں۔',
      ps: 'د سوات رایډ د زده کوونکو سفر کورنیو سره د میاشتني ترانسپورت د انتخابونو په ارزولو کې مرسته کوي. د خدمت له پیل مخکې د چلوونکي، موټر، مهالویش، فیس او سپارلو چارې تایید کړئ.',
    },
    iconName: 'GraduationCap',
    badge: {
      en: 'Family Planning',
      ur: 'خاندانی منصوبہ بندی',
      ps: 'د کورنۍ پلان جوړونه',
    },
    themeColor: '#059669', // Deep Emerald
    features: [
      {
        en: 'Monthly transport options with provider and schedule details confirmed in advance',
        ur: 'ماہانہ ٹرانسپورٹ کے اختیارات؛ فراہم کنندہ اور اوقات پہلے طے کریں',
        ps: 'د میاشتني ترانسپورت اختیارونه؛ وړاندې کوونکی او وختونه مخکې تایید کړئ',
      },
      {
        en: 'Guardian handover arrangements agreed with the provider',
        ur: 'صرف مجاز سرپرست کے حوالے کرنے کا سخت حفاظتی اصول',
        ps: 'یوازې مجاز سرپرست ته د تحویلولو سخت امنیتي اصول',
      },
      {
        en: 'Trip updates or notifications where available in the app',
        ur: 'ایپ میں دستیاب ہونے پر سفر کی صورتحال یا اطلاعات',
        ps: 'که په اپ کې موجود وي د سفر حالت یا خبرتیاوې',
      },
      {
        en: 'Emergency contact planning and any safety options available in the app',
        ur: 'ہنگامی رابطوں کی منصوبہ بندی اور ایپ میں دستیاب حفاظتی اختیارات',
        ps: 'د بیړنیو اړیکو پلان او په اپ کې د خوندیتوب شته اختیارونه',
      },
    ],
    howItWorks: [
      {
        stepNumber: 1,
        title: { en: 'Register Child & Guardians', ur: 'بچے اور سرپرست کو رجسٹر کریں', ps: 'ماشوم او سرپرست ثبت کړئ' },
        description: { en: 'Add school timings, home address, and authorized guardian photos.', ur: 'اسکول کے اوقات، گھر کا پتہ، اور مجاز سرپرستوں کی معلومات درج کریں۔', ps: 'د ښوونځي وختونه، د کور پته، او د مجاز سرپرستانو معلومات دننه کړئ.' },
      },
      {
        stepNumber: 2,
        title: { en: 'Confirm Driver & Vehicle Details', ur: 'ڈرائیور اور گاڑی کی تفصیلات کی تصدیق', ps: 'د چلوونکي او موټر معلومات تایید کړئ' },
        description: { en: 'Review the assigned provider, driver, vehicle, route, and schedule before the first trip.', ur: 'پہلے سفر سے پہلے فراہم کنندہ، ڈرائیور، گاڑی، راستے اور اوقات کی تفصیلات دیکھیں۔', ps: 'د لومړي سفر مخکې د خدمت وړاندې کوونکي، چلوونکي، موټر، لارې او مهالویش معلومات وګورئ.' },
      },
      {
        stepNumber: 3,
        title: { en: 'Daily Safe Transit & Alerts', ur: 'روزانہ محفوظ سفر اور الرٹس', ps: 'ورځنی خوندي سفر او خبرتیاوې' },
        description: { en: 'Use trip updates or notifications if they are available and enabled for your service.', ur: 'بچے کے سوار ہونے، اسکول پہنچنے اور خیریت سے گھر واپسی پر فوری الرٹس حاصل کریں۔', ps: 'د ماشوم سواری، ښوونځي ته رسیدو او په خوندیتوب د راستنیدو فوری خبرتیاوې ترلاسه کړئ.' },
      },
    ],
    ctaText: { en: 'Enroll Student in App', ur: 'ایپ میں اندراج کریں', ps: 'په ایپ کې ثبت شئ' },
    ctaLink: '/download',
    secondaryCtaText: { en: 'Parent / Guardian Guide', ur: 'والدین اور سرپرست گائیڈ', ps: 'د میندو او پلرونو لارښود' },
    secondaryCtaLink: '/parents',
    safetyNote: {
      en: 'Confirm the provider’s screening process, driver details, and agreed handover arrangements before enrolling.',
      ur: 'داخلے سے پہلے فراہم کنندہ کی جانچ، ڈرائیور کی تفصیلات اور طے شدہ ہینڈ اوور انتظامات معلوم کریں۔',
      ps: 'د نوم لیکنې مخکې د وړاندې کوونکي د ارزونې، د چلوونکي معلومات او د سپارلو ترتیبات تایید کړئ.',
    },
  },
  {
    id: 'hotels',
    slug: 'hotels',
    title: {
      en: 'Swat Hotels & Stays',
      ur: 'سوات ہوٹلز اور قیام',
      ps: 'د سوات هوټلونه او د پاتې کیدو ځایونه',
    },
    shortDescription: {
      en: 'Explore accommodation information in Mingora, Malam Jabba, Bahrain, and Kalam. Listings and booking availability must be confirmed.',
      ur: 'مینگورہ، مالم جبہ، بحرین اور کالام میں رہائش کے اختیارات دیکھیں۔ فہرست اور بکنگ کی دستیابی کی تصدیق ضروری ہے۔',
      ps: 'په مینګوره، مالم جبه، بحرین او کالام کې د استوګنې اختیارونه وګورئ. د لېست او بکینګ شتون باید تایید شي.',
    },
    fullDescription: {
      en: 'SWAT RIDE Hotels is designed to present accommodation information as partner details become available. Review property, room, price, and cancellation conditions before confirming a reservation.',
      ur: 'سوات رائیڈ ہوٹلز کا مقصد شراکت داروں کی معلومات دستیاب ہونے پر رہائش کے اختیارات دکھانا ہے۔ بکنگ سے پہلے پراپرٹی، کمرے، قیمت اور منسوخی کی شرائط دیکھیں۔',
      ps: 'د سوات رایډ هوټلونه موخه دا ده چې د شریکانو معلومات د شتون پر مهال ښکاره کړي. د بکینګ مخکې د ملکیت، خونې، بیې او لغوه کولو شرطونه وګورئ.',
    },
    iconName: 'Hotel',
    badge: {
      en: 'Explore Stays',
      ur: 'رہائش کے اختیارات',
      ps: 'د استوګنې اختیارونه',
    },
    themeColor: '#047857', // Forest
    features: [
      {
        en: 'Property details and availability when confirmed',
        ur: 'مینگورہ، کالام اور مالم جبہ میں دستیاب پراپرٹی کی تفصیلات',
        ps: 'په مینګوره، کالام او مالم جبه کې د شته ملکیتونو معلومات',
      },
      {
        en: 'Transparent pricing with room amenities & photo galleries',
        ur: 'کمروں کی سہولیات اور تصاویر کے ساتھ شفاف قیمتیں',
        ps: 'د خونو د اسانتیاو او عکسونو سره شفاف نرخونه',
      },
      {
        en: 'Seamless integration with SWAT RIDE transport to hotel',
        ur: 'ہوٹل تک سوات رائیڈ گاڑیوں کی آسان بکنگ کی سہولت',
        ps: 'هوټل ته د سوات رایډ موټرو د اسانه بکینګ اسانتیا',
      },
      {
        en: 'Clear cancellation & refund policy guidance',
        ur: 'بکنگ کینسل اور رقم کی واپسی کی واضح پالیسی',
        ps: 'د بکینګ لغوه کولو او د پیسو بیرته ورکولو روښانه پالیسي',
      },
    ],
    howItWorks: [
      {
        stepNumber: 1,
        title: { en: 'Choose Destination & Dates', ur: 'مقام اور تاریخیں منتخب کریں', ps: 'ځای او نیټې وټاکئ' },
        description: { en: 'Search across Mingora, Bahrain, Kalam, or Malam Jabba resorts.', ur: 'مینگورہ، بحرین، کالام یا مالم جبہ میں رہائش تلاش کریں۔', ps: 'په مینګوره، بحرین، کالام یا مالم جبه کې د پاتې کیدو ځای وپلټئ.' },
      },
      {
        stepNumber: 2,
        title: { en: 'Review Room Details', ur: 'کمرے کی تفصیلات دیکھیں', ps: 'د خونې معلومات وګورئ' },
        description: { en: 'Review genuine amenities, beds, and transparent rates.', ur: 'حقیقی سہولیات، بیڈز، اور شفاف کرایوں کا جائزہ لیں۔', ps: 'رښتینې اسانتیاوې، بسترونه، او شفاف نرخونه وګورئ.' },
      },
      {
        stepNumber: 3,
        title: { en: 'Confirm Reservation Details', ur: 'ریزرویشن کی تفصیلات کی تصدیق', ps: 'د ریزرویشن معلومات تایید کړئ' },
        description: { en: 'Wait for a booking confirmation and review any separate transport arrangements.', ur: 'بکنگ کی تصدیق حاصل کریں اور الگ ٹرانسپورٹ کے انتظامات دیکھیں۔', ps: 'د بکینګ تایید ته انتظار وکړئ او د ترانسپورت جلا ترتیبات وګورئ.' },
      },
    ],
    ctaText: { en: 'Book Hotels in App', ur: 'ایپ سے ہوٹل بک کریں', ps: 'په ایپ کې هوټل بک کړئ' },
    ctaLink: '/download',
    secondaryCtaText: { en: 'Partner Your Hotel', ur: 'ہوٹل رجسٹر کریں', ps: 'خپل هوټل ثبت کړئ' },
    secondaryCtaLink: '/hotel-partner',
  },
  {
    id: 'tours',
    slug: 'tours',
    title: {
      en: 'Tours & Swat Tourism',
      ur: 'ٹورز اور سوات سیاحت',
      ps: 'سیاحت او د سوات چکرونه',
    },
    shortDescription: {
      en: 'Explore Swat destinations and example itineraries. Vehicle, guide, route, and tour availability must be confirmed for each trip.',
      ur: 'سوات کے خوبصورت مقامات، کالام، مہوڈنڈ جھیل کے سفری پیکیجز، اور تجربہ کار مقامی گائیڈز۔',
      ps: 'د سوات د ښکلو ځایونو، کالام، مهوډنډ جهیل د سفر کڅوړې، او تجربه لرونکي محلي لارښودان.',
    },
    fullDescription: {
      en: 'SWAT RIDE Tours provides destination and itinerary information for Swat. Confirm the vehicle, guide, route access, schedule, and price with the relevant provider before travelling.',
      ur: 'سوات رائیڈ ٹورز وادی سوات کے دلکش مناظر کو دنیا کے سامنے پیش کرتا ہے۔ کسٹم سفری پیکیج، کالام اور مہوڈنڈ جھیل کے لیے 4x4 گاڑیاں، اور سوات کی تاریخ اور راستوں سے واقف مقامی گائیڈز۔',
      ps: 'سوات رایډ سیاحت د سوات درې ښکلي منظرې نړۍ ته وړاندې کوي. د کالام او مهوډنډ جهیل لپاره 4x4 موټرونه، او د سوات د تاریخ پوه محلي لارښودان.',
    },
    iconName: 'Mountain',
    badge: {
      en: 'Explore KPK',
      ur: 'سوات کی سیر',
      ps: 'د سوات چکر',
    },
    themeColor: '#10B981', // Bright Emerald
    features: [
      {
        en: 'Custom family & group tourism packages across Swat',
        ur: 'فیملی اور گروپس کے لیے سوات کے کسٹم سیاحتی پیکیجز',
        ps: 'د کورنۍ او ډلو لپاره د سوات ځانګړي سیاحتي کڅوړې',
      },
      {
        en: 'Rugged 4x4 mountain vehicles for Kalam, Ushu & Mahodand',
        ur: 'کالام، اوشو اور مہوڈنڈ جھیل کے لیے مضبوط 4x4 گاڑیاں',
        ps: 'د کالام، اوشو او مهوډنډ جهیل لپاره پیاوړي 4x4 موټرونه',
      },
      {
        en: 'Ask about local guide availability and language options',
        ur: 'مقامی گائیڈ کی دستیابی اور زبان کے اختیارات معلوم کریں',
        ps: 'د ځايي لارښود شتون او د ژبې اختیارونه وپوښتئ',
      },
      {
        en: 'Review the quoted price and local emergency arrangements before travel',
        ur: 'سفر سے پہلے قیمت اور مقامی ہنگامی انتظامات کی تصدیق کریں',
        ps: 'د سفر مخکې بیه او سیمه ییزې بیړنۍ چارې تایید کړئ',
      },
    ],
    howItWorks: [
      {
        stepNumber: 1,
        title: { en: 'Pick a Scenic Itinerary', ur: 'سفری پیکیج منتخب کریں', ps: 'د سفر کڅوړه وټاکئ' },
        description: { en: 'Select from day trips to Malam Jabba or multi-day Kalam and Mahodand expeditions.', ur: 'مالم جبہ، کالام یا مہوڈنڈ جھیل کے سفری پیکیجز کا انتخاب کریں۔', ps: 'د مالم جبه، کالام یا مهوډنډ جهیل د سفر کڅوړه وټاکئ.' },
      },
      {
        stepNumber: 2,
        title: { en: 'Match Vehicle & Local Guide', ur: 'گاڑی اور مقامی گائیڈ کا انتخاب', ps: 'د موټر او محلي لارښود ټاکنه' },
        description: { en: 'Confirm vehicle suitability and guide availability with the provider before you book.', ur: 'بکنگ سے پہلے فراہم کنندہ سے گاڑی کی موزونیت اور گائیڈ کی دستیابی کی تصدیق کریں۔', ps: 'د بکینګ مخکې د موټر مناسبوالی او د لارښود شتون له وړاندې کوونکي سره تایید کړئ.' },
      },
      {
        stepNumber: 3,
        title: { en: 'Experience Majestic Swat', ur: 'خوبصورت سوات کا تجربہ کریں', ps: 'د ښکلي سوات تجربه وکړئ' },
        description: { en: 'Enjoy breathtaking valleys with complete safety and local hospitality.', ur: 'مکمل حفاظت اور مہمان نوازی کے ساتھ سوات کی وادیوں سے لطف اندوز ہوں۔', ps: 'د بشپړ خوندیتوب او میلمه پالنې سره د سوات له درو خوند واخلئ.' },
      },
    ],
    ctaText: { en: 'Explore Swat Tours in App', ur: 'ایپ میں ٹورز دیکھیں', ps: 'په ایپ کې چکرونه وګورئ' },
    ctaLink: '/download',
    secondaryCtaText: { en: 'Become a Tour Guide', ur: 'ٹور گائیڈ بنیں', ps: 'د سیاحت لارښود شئ' },
    secondaryCtaLink: '/tour-guide',
  },
  {
    id: 'city-to-city',
    slug: 'city-to-city',
    title: {
      en: 'City-to-City Rides',
      ur: 'شہر سے شہر رائیڈ',
      ps: 'له ښاره تر ښاره سفر',
    },
    shortDescription: {
      en: 'Plan a point-to-point journey between towns and destinations across Swat with an upfront route-based fare in the app.',
      ur: 'ایپ میں راستہ منتخب کریں اور سوات کے شہروں اور مقامات کے درمیان سفر کا پیشگی کرایہ دیکھیں۔',
      ps: 'په اپ کې لاره وټاکئ او د سوات د ښارونو او ځایونو ترمنځ د سفر اټکلي کرایه وګورئ.',
    },
    fullDescription: {
      en: 'SWAT RIDE City-to-City is designed for longer point-to-point journeys across Swat. Enter your pickup and drop-off, review the route-based fare shown by the app, and request a suitable vehicle. Booking confirmation depends on an eligible driver being available.',
      ur: 'سوات رائیڈ سٹی ٹو سٹی سوات کے مختلف شہروں اور مقامات کے درمیان طویل سفر کے لیے ہے۔ پک اپ اور منزل درج کریں، ایپ میں دکھایا گیا راستے کے مطابق کرایہ دیکھیں اور دستیاب مناسب گاڑی کی درخواست کریں۔ بکنگ کی تصدیق ڈرائیور کی دستیابی سے مشروط ہے۔',
      ps: 'سوات رایډ ښار-تر-ښار د سوات د ښارونو او ځایونو ترمنځ د اوږدو سفرونو لپاره دی. د پورته کولو او ښکته کولو ځایونه دننه کړئ، د اپ له خوا ښودل شوې کرایه وګورئ او د مناسب موټر غوښتنه وکړئ. د بکینګ تایید د چلوونکي شتون پورې اړه لري.',
    },
    iconName: 'Route',
    badge: {
      en: 'Point-to-Point',
      ur: 'براہِ راست سفر',
      ps: 'مستقیم سفر',
    },
    themeColor: '#38BDF8',
    features: [
      {
        en: 'Choose pickup and drop-off locations for your journey',
        ur: 'اپنے سفر کے لیے پک اپ اور منزل منتخب کریں',
        ps: 'د سفر لپاره د پورته کولو او ښکته کولو ځایونه وټاکئ',
      },
      {
        en: 'Review the route-based fare shown in the app before requesting',
        ur: 'درخواست سے پہلے ایپ میں راستے کے مطابق کرایہ دیکھیں',
        ps: 'د غوښتنې مخکې په اپ کې د لارې له مخې کرایه وګورئ',
      },
      {
        en: 'Select a suitable vehicle option when available',
        ur: 'د دستیابی کے مطابق مناسب گاڑی منتخب کریں',
        ps: 'د شتون په صورت کې مناسب موټر وټاکئ',
      },
      {
        en: 'View booking status and trip details in the app',
        ur: 'ایپ میں بکنگ کی صورتحال اور سفر کی تفصیلات دیکھیں',
        ps: 'په اپ کې د بکینګ حالت او د سفر معلومات وګورئ',
      },
    ],
    howItWorks: [
      {
        stepNumber: 1,
        title: { en: 'Enter Both Locations', ur: 'دونوں مقامات درج کریں', ps: 'دواړه ځایونه دننه کړئ' },
        description: { en: 'Choose your pickup point and destination in the app.', ur: 'ایپ میں پک اپ پوائنٹ اور منزل منتخب کریں۔', ps: 'په اپ کې د پورته کولو ځای او منزل وټاکئ.' },
      },
      {
        stepNumber: 2,
        title: { en: 'Review Route & Fare', ur: 'راستہ اور کرایہ دیکھیں', ps: 'لاره او کرایه وګورئ' },
        description: { en: 'Check the route and the fare calculated for your selected journey.', ur: 'منتخب سفر کا راستہ اور ایپ میں دکھایا گیا کرایہ چیک کریں۔', ps: 'د ټاکل شوي سفر لاره او په اپ کې ښودل شوې کرایه وګورئ.' },
      },
      {
        stepNumber: 3,
        title: { en: 'Request Your Ride', ur: 'رائیڈ کی درخواست دیں', ps: 'د سفر غوښتنه وکړئ' },
        description: { en: 'Choose an available vehicle option and follow the booking status in the app.', ur: 'د دستیاب گاڑی کا انتخاب کریں اور ایپ میں بکنگ کی صورتحال دیکھیں۔', ps: 'شته موټر وټاکئ او په اپ کې د بکینګ حالت تعقیب کړئ.' },
      },
    ],
    ctaText: { en: 'Plan a City-to-City Ride', ur: 'شہر سے شہر رائیڈ بک کریں', ps: 'ښار-تر-ښار سفر پلان کړئ' },
    ctaLink: '/download',
    safetyNote: {
      en: 'A request is not a confirmed booking until the app confirms a driver. Service and vehicle availability can vary by route and time.',
      ur: 'جب تک ایپ ڈرائیور کی تصدیق نہ کرے، درخواست کو کنفرم بکنگ نہ سمجھیں۔ دستیابی راستے اور وقت کے مطابق بدل سکتی ہے۔',
      ps: 'تر هغه چې اپ چلوونکی تایید نه کړي، غوښتنه تایید شوی بکینګ نه دی. شتون د لارې او وخت له مخې بدلېدای شي.',
    },
  },
];
