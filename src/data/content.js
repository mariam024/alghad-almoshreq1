// Site content. Add the data for About, Goals, Pillars, Programs, Contact and Footer here later.

export const brand = {
  name: 'الغد المشرق للسفر والسياحة',
  logo: '/images/logo.webp', // original colors, transparent background (for the white navbar)
  logoLight: '/images/logo-light.webp', // white + gold version (for the transparent navbar over the hero)
  logoAlt: 'شعار الغد المشرق للسفر والسياحة',
}

// Change the hrefs to match the section ids you create (e.g. id="about")
export const navLinks = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'عن الشركة', href: '#about' },
  { label: 'وجهاتنا', href: '#destinations' },
  { label: 'الرحلات', href: '#trips' },
  { label: 'تواصل معنا', href: '#contact' },
]

export const bookingCta = { label: 'احجز رحلتك', href: '#booking' }

export const hero = {
  eyebrow: 'شركة مصرية للسفر والسياحة',
  titleLead: 'اكتشف وجهتك القادمة',
  titleAccent: 'مع الغد المشرق',
  description: 'رحلات داخل مصر، وبرامج سياحية متنوعة تناسب خططك وميزانيتك.',
  primaryCta: { label: 'استكشف رحلاتنا', href: '#trips' },
}

export const about = {
  eyebrow: 'من نحن',
  title: 'الغد المشرق.. رحلتك تبدأ من هنا',
  description:
    'الغد المشرق شركة مصرية للسفر والسياحة، نساعدك على اختيار رحلتك القادمة داخل مصر، ونقدّم برامج سياحية متنوعة تناسب خططك وميزانيتك. من اختيار الوجهة حتى متابعة تفاصيل الرحلة، نحرص أن تكون تجربتك مريحة وواضحة من أول خطوة.',
  highlights: ['وجهات سياحية متنوعة', 'برامج تناسب احتياجاتك', 'تنظيم ومتابعة الرحلات'],
  // Put a real travel photo at public/images/about/about.jpg (or change this path)
  image: {
    src: '/images/about.jpg',
    alt: 'مسافرون يستمتعون بإطلالة سياحية',
  },
}

export const destinationsSection = {
  eyebrow: 'وجهاتنا',
  title: 'وجهات تستحق الزيارة',
  description: 'وجهات متنوعة وتجارب مختلفة داخل مصر وخارجها.',
}

export const destinations = [
  {
    id: 'sharm-el-sheikh',
    name: 'شرم الشيخ',
    country: 'مصر',
    image: '/images/sharm-el-sheikh.jpg',
    alt: 'شاطئ وبحر في شرم الشيخ',
    position: 'center',
  },
  {
    id: 'hurghada',
    name: 'الغردقة',
    country: 'مصر',
    image: '/images/hurghada.jpg',
    alt: 'شاطئ البحر الأحمر في الغردقة',
    position: 'center',
  },
  {
    id: 'dahab',
    name: 'دهب',
    country: 'مصر',
    image: '/images/dahab.jpg',
    alt: 'مناظر البحر والجبال في دهب',
    position: 'center',
  },
  {
    id: 'luxor',
    name: 'الأقصر',
    country: 'مصر',
    image: '/images/luxor.jpg',
    alt: 'معبد أثري في الأقصر',
    position: 'center',
  },
  {
    id: 'aswan',
    name: 'أسوان',
    country: 'مصر',
    image: '/images/aswan.jpg',
    alt: 'نهر النيل والمراكب الشراعية في أسوان',
    position: 'center',
  },
  {
    id: 'cairo',
    name: 'القاهرة',
    country: 'مصر',
    image: '/images/cairo.jpg',
    alt: 'أهرامات الجيزة',
    position: 'center',
  },
  {
    id: 'giza',
    name: 'الجيزة',
    country: 'مصر',
    image: '/images/giza.jpg',
    alt: 'أهرامات الجيزة وأبو الهول',
    position: 'center',
  },
  {
    id: 'alexandria',
    name: 'الإسكندرية',
    country: 'مصر',
    image: '/images/alexandria.jpg',
    alt: 'كورنيش الإسكندرية والبحر المتوسط',
    position: 'center',
  },
  {
    id: 'siwa',
    name: 'واحة سيوة',
    country: 'مصر',
    image: '/images/siwa.jpg',
    alt: 'بحيرات الملح والطبيعة في واحة سيوة',
    position: 'center',
  },
  {
    id: 'fayoum',
    name: 'الفيوم',
    country: 'مصر',
    image: '/images/fayoum.jpg',
    alt: 'شلالات وادي الريان في الفيوم',
    position: 'center',
  },
  {
    id: 'north-coast',
    name: 'الساحل الشمالي',
    country: 'مصر',
    image: '/images/north-coast.jpg',
    alt: 'الشواطئ الرملية ومياه البحر في الساحل الشمالي',
    position: 'center',
  },
  {
    id: 'saint-catherine',
    name: 'سانت كاترين',
    country: 'مصر',
    image: '/images/saint-catherine.jpg',
    alt: 'جبال سانت كاترين',
    position: 'center',
  },
];

export const tripsSection = {
  eyebrow: 'رحلاتنا',
  title: 'رحلات داخل مصر',
  description: 'اختر رحلتك المفضلة من برامج متنوعة داخل مصر، بأسعار للفرد ومدد تناسب خطتك.',
  priceNote: 'للفرد',
  cta: { label: 'احجز الآن', href: '/booking' },
}

// Prices are estimates in EGP per person. Edit them freely.
// Images: reuse the destination photos where they exist, new ones go in public/images/trips/
export const trips = [
  {
    id: 'sharm-el-sheikh',
    title: 'شرم الشيخ',
    description: 'شواطئ فيروزية وشعاب مرجانية وأجواء بحرية هادئة تناسب الاسترخاء والغوص.',
    duration: '4 أيام / 3 ليالٍ',
    tag: 'بحر وغوص',
    price: 6500,
    image: '/images/sharm-el-sheikh.jpg',
    alt: 'شاطئ وبحر في شرم الشيخ',
  },
  {
    id: 'hurghada',
    title: 'الغردقة',
    description: 'رحلة بحرية مريحة بين الشواطئ والجزر ومياه البحر الأحمر الصافية.',
    duration: '3 أيام / ليلتان',
    tag: 'شواطئ وجزر',
    price: 4800,
    image: '/images/hurghada.jpg',
    alt: 'شاطئ في الغردقة',
  },
  {
    id: 'dahab',
    title: 'دهب',
    description: 'هدوء الجنوب وجمال الطبيعة بين الجبال والبحر، مناسبة لمحبي المغامرة والراحة.',
    duration: '3 أيام / ليلتان',
    tag: 'مغامرة وهدوء',
    price: 3900,
    image: '/images/dahab.jpg',
    alt: 'ساحل دهب وجبال سيناء',
  },
  {
    id: 'luxor-aswan',
    title: 'الأقصر وأسوان',
    description: 'جولة بين المعابد الفرعونية وضفاف النيل في رحلة تجمع التاريخ والطبيعة.',
    duration: '5 أيام / 4 ليالٍ',
    tag: 'تاريخ وآثار',
    price: 8900,
    image: '/images/luxor.jpg',
    alt: 'معبد في الأقصر',
  },
  {
    id: 'siwa',
    title: 'واحة سيوة',
    description: 'واحة هادئة بين الكثبان والبحيرات والعيون الطبيعية، بعيدًا عن زحمة المدن.',
    duration: '4 أيام / 3 ليالٍ',
    tag: 'صحراء وواحات',
    price: 5600,
    image: '/images/siwa.jpg',
    alt: 'بحيرة وكثبان في واحة سيوة',
  },
  {
    id: 'fayoum',
    title: 'الفيوم',
    description: 'رحلة يوم واحد بين البحيرات والشلالات والصحراء، مناسبة لقضاء يوم مختلف.',
    duration: 'رحلة يوم واحد',
    tag: 'طبيعة وهدوء',
    price: 500,
    image: '/images/fayoum.jpg',
    alt: 'بحيرة قارون في الفيوم',
  },
]

const PHONE = { display: '+20 100 000 0000', tel: '+201000000000' }
const WHATSAPP_URL = 'https://wa.me/201000000000'
const EMAIL = 'info@alghad-almoshreq.example'

export const contact = {
  eyebrow: 'نسعد بتواصلك',
  title: 'تواصل معنا',
  description:
    'عندك استفسار عن رحلة أو برنامج سياحي؟ تواصل معنا وسنساعدك في اختيار الرحلة الأنسب لك والإجابة عن كل أسئلتك.',
  socialTitle: 'تابعنا على السوشيال ميديا',
  primaryCta: { label: 'تواصل عبر واتساب', href: WHATSAPP_URL },
  secondaryCta: { label: 'اتصل الآن', href: `tel:${PHONE.tel}` },
  phone: { label: 'الهاتف وواتساب', display: PHONE.display, href: `tel:${PHONE.tel}` },
  whatsapp: { label: 'واتساب', display: PHONE.display, href: WHATSAPP_URL },
  email: { label: 'البريد الإلكتروني', display: EMAIL, href: `mailto:${EMAIL}` },
  address: { label: 'عنوان الشركة', display: 'عنوان الشركة هنا — المدينة، مصر' },
}

export const socialLinks = [
  { id: 'facebook', label: 'فيسبوك', href: 'https://www.facebook.com/' },
  { id: 'instagram', label: 'إنستجرام', href: 'https://www.instagram.com/' },
  { id: 'whatsapp', label: 'واتساب', href: WHATSAPP_URL },
]

export const footer = {
  description:
    'شركة مصرية للسفر والسياحة، نقدّم برامج سياحية متنوعة داخل مصر ونحرص على تنظيم ومتابعة رحلتك من أول خطوة.',
  linksTitle: 'روابط سريعة',
  contactTitle: 'تواصل معنا',
  socialTitle: 'تابعنا',
  rights: 'جميع الحقوق محفوظة.',
}