import { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'es';

interface CopyShape {
  nav: {
    all: string;
    sweets: string;
    hair: string;
    flowers: string;
    gloss: string;
    promos: string;
    founderView: string;
    status: string;
    hub: string;
    sweetsShort: string;
    hairShort: string;
    flowersShort: string;
  };
  hero: {
    eyebrow: string;
    subtitle: string;
    description: string;
    bioLine: string;
    ctaSweets: string;
    ctaCollabs: string;
    audience: string;
    brandsCount: string;
    audienceShort: string;
    bilingual: string;
    founderCaption: string;
    founderPreviewNote: string;
  };
  sweets: {
    eyebrow: string;
    badge: string;
    modeMix: string;
    modePlatters: string;
    intro: string;
    step1: string;
    multiSelect: string;
    step2: string;
    step3: string;
    texture: string;
    taste: string;
    selectSize: string;
    plattersTitle: string;
    plattersSubtitle: string;
    mostPopular: string;
    cateringPack: string;
    selected: string;
    selectPlatter: string;
    readyToOrder: string;
    stillNeed: string;
    selectSizeHint: string;
    reviewOrder: string;
    shippingNote: string;
    crossSellTitle: string;
    crossSellSub: string;
    crossSellAdded: string;
    crossSellAdd: string;
    soldOut: string;
    orderConfirmed: string;
    reviewModalTitle: string;
    confirmOrder: string;
    copyDm: string;
    copiedDm: string;
    newOrder: string;
    pickup: string;
    shipping: string;
    yourName: string;
    deliveryOption: string;
    zipCode: string;
    zipError: string;
    total: string;
    orderSummary: string;
    addedToFounder: string;
  };
  hair: {
    eyebrow: string;
    studioTitle: string;
    studioDesc: string;
    requestAppt: string;
    selectDateTime: string;
    apptRequested: string;
    pickDay: string;
    pickTime: string;
    yourNameOpt: string;
    confirmAppt: string;
    copyRequest: string;
    done: string;
  };
  flowers: {
    eyebrow: string;
    banner: string;
    desc: string;
    roseCount: string;
    addons: string;
    domeTitle: string;
    domeDesc: string;
    selectToStart: string;
    requestPrefix: string;
    modalTitle: string;
    modalSentTitle: string;
    eventDate: string;
    designAnother: string;
    copyBouquet: string;
  };
  gloss: {
    eyebrow: string;
    quickAdd: string;
    addCount: (n: number) => string;
    viewBag: (n: number) => string;
    shippingNote: string;
    bagTitle: string;
    orderReady: string;
    confirmGloss: string;
    clearDone: string;
    emptyBag: string;
    collabsTitle: string;
    collabsSub: string;
    collabsDesc: string;
    brandName: string;
    brandPlaceholder: string;
    collabType: string;
    budgetRange: string;
    contactLabel: string;
    contactPlaceholder: string;
    submitCollab: string;
    sentTitle: (brand: string) => string;
    sentBody: string;
    sendAnother: string;
  };
  story: {
    eyebrow: string;
    title: string;
    badge: string;
    heading: string;
    body1: string;
    body2: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    reviews: { quote: string; author: string; tag: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  founder: {
    title: string;
    subtitle: string;
    revenue: string;
    openOrders: string;
    bookings: string;
    collabs: string;
    all: string;
    availabilityTitle: string;
    availabilitySub: string;
    inStock: string;
    soldOut: string;
    demoNote: string;
    advanceStatus: string;
    noRecords: string;
    liveTag: string;
    sampleTag: string;
    clearDemo: string;
    pinNote: string;
    pinPlaceholder: string;
    pinUnlock: string;
    pinError: string;
  };
  footer: {
    tagline: string;
    credit: string;
  };
}

const EN: CopyShape = {
  nav: {
    all: 'All Brands',
    sweets: 'DamGudSweets',
    hair: 'Hair & Beauty',
    flowers: 'Eternal Flowers',
    gloss: 'Lip Gloss',
    promos: 'Promos & Collabs',
    founderView: 'Founder View',
    status: 'HTX • Taking Bookings & Orders',
    hub: 'Hub',
    sweetsShort: 'Sweets',
    hairShort: 'Hair',
    flowersShort: 'Flowers',
  },
  hero: {
    eyebrow: 'Houston, TX • Multi-Brand Digital Flagship',
    subtitle: 'Houston, TX • Licensed Cosmetologist • Multi-Brand Founder',
    description:
      'Licensed cosmetologist and founder of four Houston favorites. Shop handcrafted chamoy candy, book silk press hair appointments, customize Eternal Bouquets, and discover signature lip glosses in one unified house.',
    bioLine: 'Latina & Mother-Daughter Owned • Se Habla Español • U.S. Shipping & HTX Local',
    ctaSweets: 'Order DamGudSweets',
    ctaCollabs: 'Promos & Collabs',
    audience: '2.3K+ Engaged Houston Audience',
    brandsCount: '4 Houston Brands',
    audienceShort: '2.3K+ Audience',
    bilingual: 'Se Habla Español',
    founderCaption: 'Founder & Licensed Cosmetologist • Houston, TX',
    founderPreviewNote: 'Try Founder View to see live orders land',
  },
  sweets: {
    eyebrow: 'Flagship Candy Bar',
    badge: 'Mother & Daughter Owned • Se Habla Español • U.S. Shipping Only',
    modeMix: 'Build Custom Mix',
    modePlatters: 'Catering Platters',
    intro:
      'Small-batch Mexican chamoy candies handcrafted in Houston. Build your custom cup, tub, or party jar with your favorite mix, rimdip, and heat level.',
    step1: 'Pick Candy Base',
    multiSelect: 'Multi-select',
    step2: 'Chamoy Rimdip Flavor',
    step3: 'Texture & Heat Level',
    texture: 'Texture',
    taste: 'Taste',
    selectSize: 'Select Size',
    plattersTitle: 'Event & Party Catering Platters',
    plattersSubtitle:
      'Ready-to-serve Houston chamoy spreads and tasting packs for birthdays, showers, and celebrations.',
    mostPopular: 'Most Popular',
    cateringPack: 'Catering Pack',
    selected: 'Selected',
    selectPlatter: 'Select Platter',
    readyToOrder: 'Ready to order • U.S. shipping calculated at DM confirmation.',
    stillNeed: 'Still need:',
    selectSizeHint: 'Select size',
    reviewOrder: 'Review & Place Order',
    shippingNote: 'U.S. shipping calculated at DM confirmation.',
    crossSellTitle: 'Add Champagne Shimmer Gloss?',
    crossSellSub: 'Customer favorite pairing • High-shine warm pearl finish',
    crossSellAdded: 'Added +$14',
    crossSellAdd: 'Add +$14',
    soldOut: 'Sold Out',
    orderConfirmed: 'Order Confirmed',
    reviewModalTitle: 'Review DamGudSweets Order',
    confirmOrder: 'Confirm Order',
    copyDm: 'Copy Order Summary for DM',
    copiedDm: 'Copied! Ready to paste in DM',
    newOrder: 'Start a New Order',
    pickup: 'HTX Local Pickup',
    shipping: 'U.S. Shipping',
    yourName: 'Your Name',
    deliveryOption: 'Delivery Option',
    zipCode: 'Shipping ZIP Code',
    zipError: 'Enter a valid 5-digit U.S. ZIP code.',
    total: 'Total',
    orderSummary: 'Order Summary',
    addedToFounder: 'Demo order also logged in Founder View',
  },
  hair: {
    eyebrow: 'Cosmetology Studio',
    studioTitle: 'Licensed Houston Cosmetology Studio',
    studioDesc:
      'Private salon chair specializing in silk presses, hydration care, dimensional colour, and event styling.',
    requestAppt: 'Request Appointment',
    selectDateTime: 'Select Date & Time',
    apptRequested: 'Appointment Requested',
    pickDay: 'Pick a Day (Next 7 Days)',
    pickTime: 'Pick a Time Slot',
    yourNameOpt: 'Your Name (Optional)',
    confirmAppt: 'Confirm Appointment',
    copyRequest: 'Copy Request for DM',
    done: 'Done',
  },
  flowers: {
    eyebrow: 'Eternal Bouquets',
    banner: 'Handcrafted Eternal Bouquets and Custom Event Arrangements.',
    desc: 'Design a custom satin-wrapped bouquet or preserved rose dome tailored for birthdays, anniversaries, and Houston events.',
    roseCount: 'Rose Count',
    addons: 'Ribbon & Add-ons',
    domeTitle: '50 Luxe Dome Preview',
    domeDesc: 'Velvet keepsake box finished with champagne satin ribbon.',
    selectToStart: 'Select a Rose Count to Start',
    requestPrefix: 'Request Custom Bouquet',
    modalTitle: 'Custom Bouquet Inquiry',
    modalSentTitle: 'Bouquet Request Ready',
    eventDate: 'Event Date',
    designAnother: 'Design Another Bouquet',
    copyBouquet: 'Copy Bouquet Summary for DM',
  },
  gloss: {
    eyebrow: 'The Collection',
    quickAdd: 'Quick Add',
    addCount: (n) => `Add (${n})`,
    viewBag: (n) => `View Gloss Bag (${n})`,
    shippingNote: 'U.S. shipping calculated at DM confirmation.',
    bagTitle: 'Lip Gloss Bag',
    orderReady: 'Gloss Order Ready',
    confirmGloss: 'Confirm Gloss Order',
    clearDone: 'Clear Bag & Done',
    emptyBag: 'Your lip gloss bag is empty.',
    collabsTitle: 'Brand Promos, Collabs & Events',
    collabsSub: '2.3K+ engaged Houston audience across four brands',
    collabsDesc:
      'Partner with Nevaeh for IG reel promos, Houston event appearances, and custom bundle collaborations.',
    brandName: 'Brand Name',
    brandPlaceholder: 'Your brand or event name',
    collabType: 'Collab Type',
    budgetRange: 'Budget Range',
    contactLabel: 'Email or Instagram Handle',
    contactPlaceholder: 'you@brand.com or @handle',
    submitCollab: 'Submit Collab Inquiry',
    sentTitle: (b) => `Inquiry sent for ${b}`,
    sentBody:
      'Nevaeh reviews brand promo, event, and partnership requests within 48 hours.',
    sendAnother: 'Send another inquiry',
  },
  story: {
    eyebrow: 'Our Story',
    title: 'Built with Family & Heart in Houston',
    badge: 'Mother & Daughter Owned',
    heading: 'Four creative ventures under one warm, welcoming house.',
    body1:
      'What started in a Houston kitchen mixing small-batch chamoy candies with her mom grew into a full multi-brand studio rooted in pride, detail, and bilingual community care.',
    body2:
      'Today, clients can shop DamGudSweets, reserve a licensed hair chair, order Eternal Bouquets, and explore glosses in one effortless place.',
    stat1Label: 'Houston Brands',
    stat2Label: 'Engaged Audience',
    stat3Label: 'U.S. Shipping & HTX',
    reviewsEyebrow: 'Client Love',
    reviewsTitle: 'What Houston Clients Say',
    reviews: [
      {
        quote:
          'The Large Candy Platter was the first thing gone at my sister’s quinceañera shower. Mango rimdip and extra chamoy were unreal.',
        author: 'Brianna M.',
        tag: 'DamGudSweets • Catering',
      },
      {
        quote:
          'My silk press stayed glossy and bouncy for two whole weeks even in Houston humidity. Best chair experience in the city.',
        author: 'Camila R.',
        tag: 'Hair & Beauty • Silk Press',
      },
      {
        quote:
          'Ordered the 50 Luxe Dome for our anniversary with a custom name sash. She literally cried when she saw the presentation.',
        author: 'Daniel V.',
        tag: 'Eternal Bouquets • 50 Dome',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ & Policies',
    title: 'Good to Know Before You Order',
    items: [
      {
        q: 'How does U.S. shipping work for DamGudSweets and Lip Gloss?',
        a: 'Orders ship across the United States within 3 to 5 business days. Final shipping cost is calculated by ZIP code at confirmation, with insulated care notes for warmer Houston and summer deliveries.',
      },
      {
        q: 'Where is HTX local pickup located?',
        a: 'Local pickup is available in Houston, TX. Exact pickup address and time window are shared privately once your order or bouquet is confirmed.',
      },
      {
        q: 'Do hair appointments require a deposit?',
        a: 'When online booking is activated, appointments reserve your chair with a small deposit credited toward your total service. Cancellations or reschedules require 24 hours notice.',
      },
      {
        q: 'How early should I order Eternal Bouquets or catering platters?',
        a: 'Custom Eternal Bouquets need at least 48 to 72 hours notice (longer for 50 Luxe Domes or custom name sashes). Large catering platters are best booked 5 to 7 days before your event.',
      },
      {
        q: 'How fast do you respond to brand promo and collab inquiries?',
        a: 'Nevaeh reviews IG reel promo, event appearance, and bundle collaboration requests within 48 hours.',
      },
    ],
  },
  founder: {
    title: 'Founder View (Live Preview)',
    subtitle:
      'Sample preview of how your orders, hair bookings, bouquet quotes, and collab leads land in one dashboard.',
    revenue: 'Est. Revenue',
    openOrders: 'Open Orders',
    bookings: 'Hair Bookings',
    collabs: 'Collab Leads',
    all: 'All',
    availabilityTitle: 'Quick Availability Controls',
    availabilitySub: 'Toggle an item Sold Out to see it update live on your storefront.',
    inStock: 'Available',
    soldOut: 'Sold Out',
    demoNote: 'Preview Mode • Sample records + anything you submit in this session',
    advanceStatus: 'Mark',
    noRecords: 'No records in this category yet.',
    liveTag: 'Just Submitted',
    sampleTag: 'Sample',
    clearDemo: 'Reset Sample',
    pinNote: 'This view is private. Enter the 4-digit PIN to open the founder dashboard.',
    pinPlaceholder: '4-digit PIN',
    pinUnlock: 'Unlock',
    pinError: 'Incorrect PIN. Please try again.',
  },
  footer: {
    tagline: 'Latina & Mother-Daughter Owned • Houston, TX • Se Habla Español',
    credit: '© 2026 Nevaeh Araujo. All rights reserved. Made with ❤️ by Arbab',
  },
};

const ES: CopyShape = {
  nav: {
    all: 'Todas',
    sweets: 'DamGudSweets',
    hair: 'Cabello',
    flowers: 'Flores Eternas',
    gloss: 'Lip Gloss',
    promos: 'Promos y Colabs',
    founderView: 'Vista Dueña',
    status: 'HTX • Agendando Citas y Pedidos',
    hub: 'Inicio',
    sweetsShort: 'Dulces',
    hairShort: 'Cabello',
    flowersShort: 'Flores',
  },
  hero: {
    eyebrow: 'Houston, TX • Casa Digital Multi-Marca',
    subtitle: 'Houston, TX • Cosmetóloga con Licencia • Fundadora Multi-Marca',
    description:
      'Cosmetóloga con licencia y fundadora de cuatro favoritos de Houston. Ordena dulces con chamoy, agenda tu cita de silk press, personaliza Eternal Bouquets y descubre nuestros lip glosses en un solo lugar.',
    bioLine: 'Negocio Latino de Madre e Hija • Se Habla Español • Envíos EE. UU. y HTX',
    ctaSweets: 'Ordenar DamGudSweets',
    ctaCollabs: 'Promos y Colabs',
    audience: '2.3K+ Audiencia Activa en Houston',
    brandsCount: '4 Marcas HTX',
    audienceShort: '2.3K+ Audiencia',
    bilingual: 'Se Habla Español',
    founderCaption: 'Fundadora y Cosmetóloga • Houston, TX',
    founderPreviewNote: 'Prueba Vista Dueña para ver pedidos en vivo',
  },
  sweets: {
    eyebrow: 'Barra Principal de Dulces',
    badge: 'Madre e Hija • Se Habla Español • Envíos Solo en EE. UU.',
    modeMix: 'Crear Mezcla',
    modePlatters: 'Charolas para Eventos',
    intro:
      'Dulces mexicanos con chamoy hechos a mano en Houston. Arma tu vaso, bote o frasco para fiesta con tu mezcla, rimdip y nivel de picante favorito.',
    step1: 'Elige la Base de Dulces',
    multiSelect: 'Selección múltiple',
    step2: 'Sabor de Chamoy Rimdip',
    step3: 'Textura y Nivel de Picante',
    texture: 'Textura',
    taste: 'Sabor',
    selectSize: 'Selecciona Tamaño',
    plattersTitle: 'Charolas para Fiestas y Eventos',
    plattersSubtitle:
      'Charolas con chamoy y paquetes de degustación listos para cumpleaños, showers y celebraciones en Houston.',
    mostPopular: 'Más Popular',
    cateringPack: 'Paquete Evento',
    selected: 'Seleccionado',
    selectPlatter: 'Elegir Charola',
    readyToOrder: 'Listo para ordenar • Envío en EE. UU. se calcula al confirmar por DM.',
    stillNeed: 'Falta elegir:',
    selectSizeHint: 'Elige tamaño',
    reviewOrder: 'Revisar y Ordenar',
    shippingNote: 'Envío en EE. UU. se calcula al confirmar por DM.',
    crossSellTitle: '¿Agregar Champagne Shimmer Gloss?',
    crossSellSub: 'Combinación favorita • Brillo perlado tono champán',
    crossSellAdded: 'Agregado +$14',
    crossSellAdd: 'Agregar +$14',
    soldOut: 'Agotado',
    orderConfirmed: 'Pedido Confirmado',
    reviewModalTitle: 'Revisar Pedido DamGudSweets',
    confirmOrder: 'Confirmar Pedido',
    copyDm: 'Copiar Resumen para DM',
    copiedDm: '¡Copiado! Listo para pegar en DM',
    newOrder: 'Nuevo Pedido',
    pickup: 'Recoger en HTX',
    shipping: 'Envío EE. UU.',
    yourName: 'Tu Nombre',
    deliveryOption: 'Opción de Entrega',
    zipCode: 'Código Postal (ZIP)',
    zipError: 'Ingresa un código postal válido de 5 dígitos.',
    total: 'Total',
    orderSummary: 'Resumen del Pedido',
    addedToFounder: 'Pedido demo guardado en Vista Dueña',
  },
  hair: {
    eyebrow: 'Estudio de Cosmetología',
    studioTitle: 'Estudio Privado con Licencia en Houston',
    studioDesc:
      'Especialidad en silk press, hidratación profunda, color dimensional y peinados para eventos.',
    requestAppt: 'Solicitar Cita',
    selectDateTime: 'Elige Fecha y Hora',
    apptRequested: 'Cita Solicitada',
    pickDay: 'Elige un Día (Próximos 7 Días)',
    pickTime: 'Elige un Horario',
    yourNameOpt: 'Tu Nombre (Opcional)',
    confirmAppt: 'Confirmar Cita',
    copyRequest: 'Copiar Solicitud para DM',
    done: 'Listo',
  },
  flowers: {
    eyebrow: 'Eternal Bouquets',
    banner: 'Eternal Bouquets hechos a mano y arreglos personalizados.',
    desc: 'Diseña un ramo con listón de satín o domo de rosas preservadas para cumpleaños, aniversarios y eventos.',
    roseCount: 'Cantidad de Rosas',
    addons: 'Listón y Extras',
    domeTitle: 'Vista Previa 50 Luxe Dome',
    domeDesc: 'Caja de terciopelo con listón de satín tono champán.',
    selectToStart: 'Elige Cantidad de Rosas',
    requestPrefix: 'Solicitar Ramo',
    modalTitle: 'Solicitud de Ramo',
    modalSentTitle: 'Solicitud Lista',
    eventDate: 'Fecha del Evento',
    designAnother: 'Diseñar Otro Ramo',
    copyBouquet: 'Copiar Resumen para DM',
  },
  gloss: {
    eyebrow: 'La Colección',
    quickAdd: 'Agregar',
    addCount: (n) => `Agregar (${n})`,
    viewBag: (n) => `Ver Bolsa (${n})`,
    shippingNote: 'Envío en EE. UU. se calcula al confirmar por DM.',
    bagTitle: 'Bolsa de Lip Gloss',
    orderReady: 'Pedido de Gloss Listo',
    confirmGloss: 'Confirmar Pedido',
    clearDone: 'Vaciar Bolsa y Cerrar',
    emptyBag: 'Tu bolsa está vacía.',
    collabsTitle: 'Promos, Colabs y Eventos',
    collabsSub: '2.3K+ audiencia activa en Houston en cuatro marcas',
    collabsDesc:
      'Colabora con Nevaeh para reels promocionales, eventos en Houston y paquetes especiales.',
    brandName: 'Nombre de Marca',
    brandPlaceholder: 'Tu marca o evento',
    collabType: 'Tipo de Colab',
    budgetRange: 'Presupuesto',
    contactLabel: 'Correo o Instagram',
    contactPlaceholder: 'tu@marca.com o @usuario',
    submitCollab: 'Enviar Solicitud',
    sentTitle: (b) => `Solicitud enviada para ${b}`,
    sentBody:
      'Nevaeh revisa solicitudes de promos, eventos y colaboraciones en 48 horas.',
    sendAnother: 'Enviar otra solicitud',
  },
  story: {
    eyebrow: 'Nuestra Historia',
    title: 'Hecho en Familia desde Houston',
    badge: 'Negocio de Madre e Hija',
    heading: 'Cuatro emprendimientos creativos bajo una sola marca.',
    body1:
      'Lo que comenzó en una cocina de Houston preparando dulces con chamoy junto a su mamá creció hasta convertirse en un estudio multi-marca bilingüe lleno de orgullo y detalle.',
    body2:
      'Hoy las clientas pueden ordenar DamGudSweets, agendar su cita de cabello, encargar Eternal Bouquets y explorar lip glosses en un solo lugar.',
    stat1Label: 'Marcas HTX',
    stat2Label: 'Audiencia Activa',
    stat3Label: 'Envíos EE. UU.',
    reviewsEyebrow: 'Reseñas',
    reviewsTitle: 'Lo Que Dicen Nuestras Clientas',
    reviews: [
      {
        quote:
          'La charola grande fue lo primero que se acabó en el shower de mi hermana. El rimdip de mango con extra chamoy estuvo increíble.',
        author: 'Brianna M.',
        tag: 'DamGudSweets • Evento',
      },
      {
        quote:
          'Mi silk press se mantuvo brillante y suave por dos semanas incluso con la humedad de Houston. Excelente atención.',
        author: 'Camila R.',
        tag: 'Cabello • Silk Press',
      },
      {
        quote:
          'Pedí el 50 Luxe Dome para nuestro aniversario con banda personalizada. Lloró de emoción al verlo.',
        author: 'Daniel V.',
        tag: 'Eternal Bouquets • 50 Dome',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas y Políticas',
    title: 'Información Útil Antes de Ordenar',
    items: [
      {
        q: '¿Cómo funcionan los envíos a EE. UU.?',
        a: 'Enviamos a todo Estados Unidos en 3 a 5 días hábiles. El costo final se calcula por código postal al confirmar tu pedido.',
      },
      {
        q: '¿Dónde se recoge localmente en Houston?',
        a: 'Ofrecemos entrega local en Houston, TX. La dirección exacta y el horario se comparten por privado al confirmar tu orden.',
      },
      {
        q: '¿Las citas de cabello requieren depósito?',
        a: 'Al activar pagos en línea, tu cita se aparta con un pequeño depósito descontado del total. Cambios o cancelaciones requieren 24 horas de aviso.',
      },
      {
        q: '¿Con cuánta anticipación pedir Eternal Bouquets o charolas?',
        a: 'Ramos personalizados requieren 48 a 72 horas de anticipación. Charolas grandes para eventos se recomiendan con 5 a 7 días de margen.',
      },
      {
        q: '¿En cuánto tiempo responden a colaboraciones?',
        a: 'Nevaeh revisa todas las solicitudes de promoción, eventos y paquetes en un máximo de 48 horas.',
      },
    ],
  },
  founder: {
    title: 'Vista Dueña (Demo en Vivo)',
    subtitle:
      'Ejemplo en vivo de cómo llegan pedidos, citas de cabello, ramos y colaboraciones en un solo panel.',
    revenue: 'Ingresos Est.',
    openOrders: 'Pedidos',
    bookings: 'Citas Cabello',
    collabs: 'Colabs',
    all: 'Todo',
    availabilityTitle: 'Control Rápido de Disponibilidad',
    availabilitySub: 'Marca un producto como Agotado para verlo cambiar en la tienda.',
    inStock: 'Disponible',
    soldOut: 'Agotado',
    demoNote: 'Modo Demo • Ejemplos incluidos + lo que envíes en esta sesión',
    advanceStatus: 'Pasar a',
    noRecords: 'Aún no hay registros en esta categoría.',
    liveTag: 'Nuevo en Vivo',
    sampleTag: 'Ejemplo',
    clearDemo: 'Restablecer',
    pinNote: 'Esta vista es privada. Ingresa el PIN de 4 dígitos para abrir el panel de la fundadora.',
    pinPlaceholder: 'PIN de 4 dígitos',
    pinUnlock: 'Abrir',
    pinError: 'PIN incorrecto. Inténtalo de nuevo.',
  },
  footer: {
    tagline: 'Negocio Latino de Madre e Hija • Houston, TX • Se Habla Español',
    credit: '© 2026 Nevaeh Araujo. Todos los derechos reservados. Hecho con ❤️ por Arbab',
  },
};

const LanguageContext = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: CopyShape;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('en');
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: lang === 'es' ? ES : EN }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
