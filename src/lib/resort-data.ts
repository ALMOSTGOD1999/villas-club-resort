import building from '@/assets/building.jpg.asset.json';
import pool from '@/assets/pool.jpg.asset.json';
import logo from '@/assets/logo.png.asset.json';
import cottage from '@/assets/cottage.jpg.asset.json';
import standard from '@/assets/standard.jpg.asset.json';
import deluxe from '@/assets/deluxe.jpg.asset.json';
import superDeluxe from '@/assets/super-deluxe.jpg.asset.json';
import suite from '@/assets/suite.jpg.asset.json';
import family from '@/assets/family.jpg.asset.json';
import cafe from '@/assets/cafe.jpg.asset.json';
import dining from '@/assets/dining.jpg.asset.json';
import corporate from '@/assets/corporate.jpg.asset.json';
import reception from '@/assets/reception.jpg.asset.json';
import hall from '@/assets/source-32.jpg.asset.json';
import vojanMenu from '@/assets/source-15.pdf.asset.json';
import cafeMenu from '@/assets/source-20.pdf.asset.json';
import cafeMenu1 from '@/assets/source-21.jpg.asset.json';
import cafeMenu2 from '@/assets/source-22.jpg.asset.json';
import vojanMenu1 from '@/assets/source-16.jpg.asset.json';
import garden from '@/assets/source-23.jpg.asset.json';
import vasantori from '@/assets/source-24.jpg.asset.json';
import canopy from '@/assets/source-28.jpg.asset.json';
import couple from '@/assets/source-26.jpg.asset.json';
import veva from '@/assets/source-9.jpg.asset.json';
import vilashini from '@/assets/source-10.jpg.asset.json';
import vihan from '@/assets/source-11.jpg.asset.json';
import wedding from '@/assets/wedding-celebration.jpg';
import birthday from '@/assets/birthday-celebration.jpg';
import anniversary from '@/assets/anniversary-celebration.jpg';
import menuP1 from '@/assets/vojan-page-1.jpg.asset.json';
import menuP2 from '@/assets/vojan-page-2.jpg.asset.json';
import menuP3 from '@/assets/vojan-page-3.jpg.asset.json';
import menuP4 from '@/assets/vojan-page-4.jpg.asset.json';
import menuP5 from '@/assets/vojan-page-5.jpg.asset.json';
import menuP6 from '@/assets/vojan-page-6.jpg.asset.json';
import galleryResort from '@/assets/gallery-resort.jpg.asset.json';
import galleryOffice from '@/assets/gallery-office.jpg.asset.json';
import galleryPoolA from '@/assets/gallery-pool-a.jpg.asset.json';
import galleryPoolB from '@/assets/gallery-pool-b.jpg.asset.json';
import galleryVojan from '@/assets/gallery-vojan.jpg.asset.json';
import corporateHall from '@/assets/corporate-hall.jpg.asset.json';
import corporateMilan from '@/assets/corporate-milan.jpg.asset.json';
import cafeSide from '@/assets/source-25.jpg.asset.json';
import cafeZone from '@/assets/source-27.jpg.asset.json';
import restaurantInterior from '@/assets/source-17.jpg.asset.json';
import restaurantDecor from '@/assets/source-19.jpg.asset.json';

export const photos = { building: building.url, pool: pool.url, logo: logo.url, cafe: cafe.url, dining: dining.url, corporate: corporate.url, reception: reception.url, hall: hall.url, wedding, birthday, anniversary };
export const resort = { name: "Vila's Club Resort", address: 'Raghunathtala, Chaltia, near Shree Gurupathsala, Berhampore, Murshidabad, West Bengal – 742407', phones: ['9046258703', '9046258702', '9046258701'], email: 'vilasclubresort@gmail.com', directions: 'https://g.co/kgs/bGYUqH7', facebook: 'https://www.facebook.com/profile.php?id=61570895741588' };
export const navigation = [{ to: '/', name: 'Home' }, { to: '/stay', name: 'Stay' }, { to: '/dining', name: 'Dining' }, { to: '/celebrations', name: 'Celebrations' }, { to: '/gallery', name: 'Gallery' }, { to: '/contact', name: 'Contact' }] as const;
export type Room = { name: string; numbers: string; image: string; single?: string; double: string; extra?: string; category: string; note?: string };
export const rooms: Room[] = [
 { name: 'Standard Room', numbers: 'V-03, VR-04, VR-101, VR-102', image: standard.url, single: '1,000–1,800', double: '1,500–2,200', category: 'Rooms' },
 { name: 'Premium Room', numbers: '206, 208, 209', image: deluxe.url, single: '1,800', double: '2,200', extra: '800', category: 'Rooms' },
 { name: 'Cottage Room', numbers: 'C-01, C-02', image: cottage.url, double: '2,400', category: 'Cottages', note: '5% GST additional' },
 { name: 'Deluxe Room', numbers: '201, 202, 301, 302', image: deluxe.url, single: '2,400', double: '2,600', category: 'Rooms', note: 'Named deluxe units also listed from ₹2,700 + GST. Confirm your room and current tariff with reception.' },
 { name: 'Super Deluxe Room', numbers: '203, 204, 303, 304', image: superDeluxe.url, single: '3,000', double: '3,200', extra: '800', category: 'Rooms' },
 { name: 'Suite Room', numbers: '306', image: suite.url, double: '4,200', extra: '800', category: 'Suites & Family' },
 { name: 'Family Room', numbers: '210 (also listed as 206 on the room page; confirm with reception)', image: family.url, single: '6,000', double: '6,300', extra: '500', category: 'Suites & Family' },
];
export const deluxeUnits = [{ name: 'VEVA 101', image: veva.url }, { name: 'VILASHINI 105', image: vilashini.url }, { name: 'VIHAN 201', image: vihan.url }];
export const venues = [{ name: "Vila's Vojan", subtitle: 'Multicuisine Restaurant', image: dining.url, description: 'Come together over good food at our multicuisine restaurant, with welcoming interiors and space for family meals and celebrations.', menu: vojanMenu.url, pages: [menuP1.url, menuP2.url, menuP3.url, menuP4.url, menuP5.url, menuP6.url] }, { name: 'Vintage Cafe', subtitle: 'A little pause. A lovely place.', image: cafe.url, description: 'Find your favourite corner — from the garden and couple zone to Vasantori and the floating canopy — for unhurried conversations.', menu: cafeMenu.url, pages: [cafeMenu1.url, cafeMenu2.url] }];
export const gallery = [
  { image: building.url, title: "Vila's Club Resort", category: 'Resort' }, { image: pool.url, title: 'Swimming pool & waterside', category: 'Resort' }, { image: reception.url, title: 'Reception & Vojan Restaurant', category: 'Resort' },
  { image: galleryResort.url, title: "We love Vila's Club Resort", category: 'Resort' }, { image: galleryOffice.url, title: 'Reception view', category: 'Resort' }, { image: galleryPoolA.url, title: 'Swimming pool drone view', category: 'Resort' }, { image: galleryPoolB.url, title: 'Resort waterside view', category: 'Resort' }, { image: galleryVojan.url, title: 'Vojan restaurant view', category: 'Dining' }, { image: cafeSide.url, title: 'Vasantori side view', category: 'Dining' }, { image: cafeZone.url, title: 'Couple cafe zone', category: 'Dining' }, { image: restaurantInterior.url, title: 'Multicuisine restaurant area', category: 'Dining' }, { image: restaurantDecor.url, title: 'Vojan new decor', category: 'Dining' }, { image: corporateHall.url, title: 'Corporate meeting hall', category: 'Events' }, { image: corporateMilan.url, title: 'Murshidabad Milan 2025', category: 'Events' },
 ...rooms.map(r => ({ image: r.image, title: r.name, category: 'Rooms' })),
 { image: dining.url, title: "Vila's Vojan", category: 'Dining' }, { image: cafe.url, title: 'Vintage Cafe', category: 'Dining' }, { image: garden.url, title: 'Cafe garden area', category: 'Dining' }, { image: vasantori.url, title: 'Vasantori', category: 'Dining' }, { image: couple.url, title: 'Couple zone', category: 'Dining' }, { image: canopy.url, title: 'Floating canopy', category: 'Dining' }, { image: corporate.url, title: 'Corporate meeting', category: 'Events' }, { image: hall.url, title: 'Reception hall', category: 'Events' },
];
export const eventScenes = [{ name: 'Weddings', image: wedding }, { name: 'Corporate events', image: corporate.url }, { name: 'Anniversaries', image: anniversary }, { name: 'Birthdays', image: birthday }];
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} — Vila's Club Resort` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — Vila's Club Resort` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }