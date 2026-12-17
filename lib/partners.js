export const PARTNERS = [
  {
    id: 'positively',
    name: 'Positively Languages',
    badge: 'Inglés · 16+ & 30+',
    role: 'Partner oficial · Programas de inglés',
    description:
      'Escuelas acreditadas de inglés en Estados Unidos, Reino Unido, Canadá y Malta, con programas para adultos 16+ y 30+.',
    tags: ['Inglés', 'EE. UU. · UK · Canadá · Malta', 'Programa 30+'],
    logo: '/partners/positively-languages-logo.svg',
    logoAlt: 'Positively Languages',
    logoClassName: 'h-[30px] w-auto sm:h-[36px]',
    bannerStyle: {
      background: 'linear-gradient(135deg, #FFE600 0%, #FFD400 100%)',
    },
    badgeClassName: 'bg-[#111111] text-[#FFE600]',
    roleClassName: 'text-[#111111]',
    accentDotColor: '#FFE600',
    primaryBtnClassName:
      'bg-[#111111] text-[#FFE600] hover:bg-[#262626] focus-visible:outline-[#111111]',
    docBtnClassName:
      'border border-[#111111] text-[#111111] hover:bg-[#FFE600]/30 focus-visible:outline-[#111111]',
    websiteUrl: 'https://online.flippingbook.com/view/285165466/12/',
    // Listo para enlazar un documento PDF adicional si se agrega a /public
    documentUrl: null,
    documentLabel: 'Ver guía Positively (PDF)',
  },
  {
    id: 'alpadia',
    name: 'Alpadia Language Schools',
    badge: 'Francés & Alemán',
    role: 'Partner oficial · Programas de francés y alemán',
    description:
      'Escuelas de inmersión en francés y alemán en Francia, Alemania y Suiza con certificaciones oficiales europeas.',
    tags: ['Francés', 'Alemán', 'Francia · Alemania · Suiza'],
    logo: '/partners/alpadia-logo-white.svg',
    logoAlt: 'Alpadia Language Schools',
    logoClassName: 'h-[50px] w-auto sm:h-[56px]',
    bannerStyle: {
      background: 'linear-gradient(135deg, #EC0928 0%, #B8061F 100%)',
    },
    badgeClassName: 'bg-white/18 text-white border border-white/30 backdrop-blur-xs',
    roleClassName: 'text-[#C80722]',
    accentDotColor: '#EC0928',
    primaryBtnClassName:
      'bg-[#D80824] text-white hover:bg-[#B8061F] focus-visible:outline-[#B8061F]',
    docBtnClassName:
      'border border-[#D80824] text-[#B8061F] hover:bg-[#EC0928]/8 focus-visible:outline-[#B8061F]',
    websiteUrl: `/pdfs/${encodeURIComponent('Alpdia IT 2027 Adults Brochure. - Español.pdf')}`,
    // Listo para enlazar un documento PDF adicional si se agrega a /public
    documentUrl: null,
    documentLabel: 'Ver guía Alpadia (PDF)',
  },
];
