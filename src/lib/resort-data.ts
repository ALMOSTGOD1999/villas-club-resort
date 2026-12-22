import building from "@/assets/building.jpg";
import pool from "@/assets/pool.jpg";
import logo from "@/assets/logo.png";
import cottage from "@/assets/cottage.jpg";
import standard from "@/assets/standard.jpg";
import deluxe from "@/assets/deluxe.jpg";
import superDeluxe from "@/assets/super-deluxe.jpg";
import suite from "@/assets/suite.jpg";
import family from "@/assets/family.jpg";
import cafe from "@/assets/cafe.jpg";
import dining from "@/assets/dining.jpg";
import corporate from "@/assets/corporate.jpg";
import reception from "@/assets/reception.jpg";
import hall from "@/assets/source-32.jpg";
import vojanMenu from "@/assets/source-15 (1).pdf";
import cafeMenu from "@/assets/source-20.pdf";
import cafeMenu1 from "@/assets/source-21.jpg";
import cafeMenu2 from "@/assets/source-22.jpg";
import vojanMenu1 from "@/assets/source-16.jpg";
import garden from "@/assets/source-23.jpg";
import vasantori from "@/assets/source-24.jpg";
import canopy from "@/assets/source-28.jpg";
import couple from "@/assets/source-26.jpg";
import veva from "@/assets/source-9.jpg";
import vilashini from "@/assets/source-10.jpg";
import vihan from "@/assets/source-11.jpg";
import wedding from "@/assets/wedding-celebration.jpg";
import birthday from "@/assets/birthday-celebration.jpg";
import anniversary from "@/assets/anniversary-celebration.jpg";
import menuP1 from "@/assets/vojan-page-1.jpg";
import menuP2 from "@/assets/vojan-page-2.jpg";
import menuP3 from "@/assets/vojan-page-3.jpg";
import menuP4 from "@/assets/vojan-page-4.jpg";
import menuP5 from "@/assets/vojan-page-5.jpg";
import menuP6 from "@/assets/vojan-page-6.jpg";
import galleryResort from "@/assets/gallery-resort.jpg";
import galleryOffice from "@/assets/gallery-office.jpg";
import galleryPoolA from "@/assets/gallery-pool-a.jpg";
import galleryPoolB from "@/assets/gallery-pool-b.jpg";
import galleryVojan from "@/assets/gallery-vojan.jpg";
import corporateHall from "@/assets/corporate-hall.jpg";
import corporateMilan from "@/assets/corporate-milan.jpg";
import cafeSide from "@/assets/source-25.jpg";
import cafeZone from "@/assets/source-27.jpg";
import restaurantInterior from "@/assets/source-17.jpg";
import restaurantDecor from "@/assets/source-19.jpg";

export const photos = {
  building,
  pool,
  logo,
  cafe,
  dining,
  corporate,
  reception,
  hall,
  wedding,
  birthday,
  anniversary,
};
export const resort = {
  name: "Vila's Club Resort",
  address:
    "Raghunathtala, Chaltia, near Shree Gurupathsala, Berhampore, Murshidabad, West Bengal – 742407",
  phones: ["9046258703", "9046258702", "9046258701"],
  email: "vilasclubresort@gmail.com",
  directions: "https://g.co/kgs/bGYUqH7",
  facebook: "https://www.facebook.com/profile.php?id=61570895741588",
};
export const navigation = [
  { to: "/", name: "Home" },
  { to: "/stay", name: "Stay" },
  { to: "/dining", name: "Dining" },
  { to: "/celebrations", name: "Celebrations" },
  { to: "/gallery", name: "Gallery" },
  { to: "/contact", name: "Contact" },
] as const;
export type Room = {
  name: string;
  numbers: string;
  image: string;
  single?: string;
  double: string;
  extra?: string;
  category: string;
  note?: string;
};
export const rooms: Room[] = [
  {
    name: "Standard Room",
    numbers: "V-03, VR-04, VR-101, VR-102",
    image: standard,
    single: "1,000–1,800",
    double: "1,500–2,200",
    category: "Rooms",
  },
  {
    name: "Premium Room",
    numbers: "206, 208, 209",
    image: deluxe,
    single: "1,800",
    double: "2,200",
    extra: "800",
    category: "Rooms",
  },
  {
    name: "Cottage Room",
    numbers: "C-01, C-02",
    image: cottage,
    double: "2,400",
    category: "Cottages",
    note: "5% GST additional",
  },
  {
    name: "Deluxe Room",
    numbers: "201, 202, 301, 302",
    image: deluxe,
    single: "2,400",
    double: "2,600",
    category: "Rooms",
    note: "Named deluxe units also listed from ₹2,700 + GST. Confirm your room and current tariff with reception.",
  },
  {
    name: "Super Deluxe Room",
    numbers: "203, 204, 303, 304",
    image: superDeluxe,
    single: "3,000",
    double: "3,200",
    extra: "800",
    category: "Rooms",
  },
  {
    name: "Suite Room",
    numbers: "306",
    image: suite,
    double: "4,200",
    extra: "800",
    category: "Suites & Family",
  },
  {
    name: "Family Room",
    numbers: "210 (also listed as 206 on the room page; confirm with reception)",
    image: family,
    single: "6,000",
    double: "6,300",
    extra: "500",
    category: "Suites & Family",
  },
];
export const deluxeUnits = [
  { name: "VEVA 101", image: veva },
  { name: "VILASHINI 105", image: vilashini },
  { name: "VIHAN 201", image: vihan },
];
export const venues = [
  {
    name: "Vila's Vojan",
    subtitle: "Multicuisine Restaurant",
    image: dining,
    description:
      "Come together over good food at our multicuisine restaurant, with welcoming interiors and space for family meals and celebrations.",
    menu: vojanMenu,
    pages: [menuP1, menuP2, menuP3, menuP4, menuP5, menuP6],
  },
  {
    name: "Vintage Cafe",
    subtitle: "A little pause. A lovely place.",
    image: cafe,
    description:
      "Find your favourite corner — from the garden and couple zone to Vasantori and the floating canopy — for unhurried conversations.",
    menu: cafeMenu,
    pages: [cafeMenu1, cafeMenu2],
  },
];
export const gallery = [
  { image: building, title: "Vila's Club Resort", category: "Resort" },
  { image: pool, title: "Swimming pool & waterside", category: "Resort" },
  { image: reception, title: "Reception & Vojan Restaurant", category: "Resort" },
  { image: galleryResort, title: "We love Vila's Club Resort", category: "Resort" },
  { image: galleryOffice, title: "Reception view", category: "Resort" },
  { image: galleryPoolA, title: "Swimming pool drone view", category: "Resort" },
  { image: galleryPoolB, title: "Resort waterside view", category: "Resort" },
  { image: galleryVojan, title: "Vojan restaurant view", category: "Dining" },
  { image: cafeSide, title: "Vasantori side view", category: "Dining" },
  { image: cafeZone, title: "Couple cafe zone", category: "Dining" },
  { image: restaurantInterior, title: "Multicuisine restaurant area", category: "Dining" },
  { image: restaurantDecor, title: "Vojan new decor", category: "Dining" },
  { image: corporateHall, title: "Corporate meeting hall", category: "Events" },
  { image: corporateMilan, title: "Murshidabad Milan 2025", category: "Events" },
  ...rooms.map((r) => ({ image: r.image, title: r.name, category: "Rooms" })),
  { image: dining, title: "Vila's Vojan", category: "Dining" },
  { image: cafe, title: "Vintage Cafe", category: "Dining" },
  { image: garden, title: "Cafe garden area", category: "Dining" },
  { image: vasantori, title: "Vasantori", category: "Dining" },
  { image: couple, title: "Couple zone", category: "Dining" },
  { image: canopy, title: "Floating canopy", category: "Dining" },
  { image: corporate, title: "Corporate meeting", category: "Events" },
  { image: hall, title: "Reception hall", category: "Events" },
];
export const eventScenes = [
  { name: "Weddings", image: wedding },
  { name: "Corporate events", image: corporate },
  { name: "Anniversaries", image: anniversary },
  { name: "Birthdays", image: birthday },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Vila's Club Resort` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Vila's Club Resort` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
