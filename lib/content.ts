export const BOOKING_URL = "https://bookingku.bookandlink.com/widget?id=as-i-am-ubud-retreat";
export const EMAIL = "info@asiamubudretreat.com";

export const NAV = [
  { id: "centre", label: "The Centre" },
  { id: "facilities", label: "Facilities" },
  { id: "treatments", label: "Treatments" },
  { id: "gallery", label: "Gallery" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
] as const;

export const PILLARS = [
  { from: "Sound", to: "Silence", line: "A quieter mind through meditation.", icon: "lotus" },
  { from: "Knowledge", to: "Embodied Wisdom", line: "Ancient practices for modern living.", icon: "leaf" },
  { from: "Thinking", to: "a Still Mind", line: "Time and space to simply be.", icon: "waves" },
] as const;

export const CENTRE_INTRO =
  "A cluster of Javanese Limasan houses of exposed red brick, set among old trees on the Juwuk Manis rice fields — a few minutes’ walk from central Ubud.";

export const CENTRE_FACTS = [
  "Built on land of the local high priest, Pandita — a rice field until the turn of the century.",
  "Many original trees left in place, with more replanted around them.",
  "Every house is a traditional Javanese Limasan.",
  "Exposed red brick walls, using as little mortar and cement as possible.",
];

export const CENTRE_STATS = [
  { value: "7:30am", label: "Daily yoga class" },
  { value: "Sattvic", label: "Vegetarian kitchen" },
  { value: "On foot", label: "To central Ubud" },
];

export const FACILITIES = [
  {
    title: "Yoga Shala",
    text: "Classes and workshops under a hand-built Limasan roof, with daily yoga at 7:30am.",
    img: "/images/gallery/DSC02596.jpeg",
    alt: "Group meditation in a circle in the open-air yoga shala",
  },
  {
    title: "Private Therapy Room",
    text: "1:1 sound healing, craniosacral therapy, homeopathy and intuitive healing.",
    img: "/images/gallery/UBS05554.jpeg",
    alt: "Healer giving a bodywork session on a petal-strewn floor",
  },
  {
    title: "Limasan Rooms",
    text: "Red-brick rooms opening onto gardens, a pool and the Juwuk Manis rice fields.",
    img: "/images/gallery/DSC03199.jpeg",
    alt: "Limasan bedroom with exposed red-brick walls",
  },
  {
    title: "Lemongrass Restaurant",
    text: "Vegetarian, vegan and Sattvic dishes cooked with local ingredients wherever possible.",
    img: "/images/gallery/DSC03059.jpeg",
    alt: "Red-brick veranda with armchairs beside the garden",
  },
];

export const TREATMENTS = [
  { title: "Sound Healing", text: "Bowls, gongs and voice to settle the nervous system." },
  { title: "Craniosacral Therapy", text: "Gentle touch that releases deep-held tension." },
  { title: "Homeopathy", text: "Individual remedies that support natural healing." },
  { title: "Intuitive Healing", text: "Energy work guided by what your body asks for." },
  { title: "Mangku Bodywork & Palm Reading", text: "With a Balinese healer — prior booking essential." },
  { title: "Visiting Specialists", text: "Rolfing, Scar Work, Source Point and Psychotherapy, offered periodically." },
];

export const GALLERY = [
  { src: "/images/gallery/DJI_0027.jpeg", alt: "Aerial view of the Limasan roofs among palms and rice fields" },
  { src: "/images/gallery/DSC02614.jpeg", alt: "Yoga shala with ‘As I Am’ written in purple petals" },
  { src: "/images/gallery/DSC02649.jpeg", alt: "Guided yoga practice on pink mats" },
  { src: "/images/gallery/DSC02723.jpeg", alt: "Child’s pose during a yoga class" },
  { src: "/images/gallery/DSC02771.jpeg", alt: "Guests resting in savasana" },
  { src: "/images/gallery/DSC03213.jpeg", alt: "Pool and garden terraces lit at dusk" },
  { src: "/images/gallery/DSC02869.jpeg", alt: "Facilitator guiding a group relaxation in the shala" },
  { src: "/images/gallery/DSC03059.jpeg", alt: "Red brick veranda with garden seating" },
  { src: "/images/gallery/DSC03199.jpeg", alt: "Limasan bedroom with exposed brick walls" },
  { src: "/images/gallery/DSC03186.jpeg", alt: "Patterned-tile bathroom" },
  { src: "/images/gallery/DSC02596.jpeg", alt: "Group meditation in the open-air shala" },
  { src: "/images/gallery/UBS05531.jpeg", alt: "Healer working with a guest seated in meditation" },
  { src: "/images/gallery/UBS05541.jpeg", alt: "Standing meditation facing the jungle" },
  { src: "/images/gallery/UBS05554.jpeg", alt: "Bodywork session on a petal-strewn floor" },
  { src: "/images/gallery/UBS05574.jpeg", alt: "Head and neck healing session in the shala" },
];

export const LOCATION_LINES = [
  "Juwuk Manis rice fields, just behind the Palace on Ubud’s main street.",
  "Beautiful nature walks from the door.",
  "Only a few minutes’ walk to central Ubud — no scooter needed.",
];

export const ADDRESS = ["Subak Juwuk Manis, Jl. Kajeng", "Ubud, Gianyar, Bali 80571", "Indonesia"];

export const MAP_EMBED =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sAs+I+Am+Ubud+Retreat,+Ubud,+Bali!6i16";
export const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=As+I+Am+Ubud+Retreat+Ubud+Bali";

export type Contact = { role: string; name?: string; phone: string; whatsapp: string };

export const CONTACTS: Contact[] = [
  { role: "Hotel reservations", name: "Front desk", phone: "+62 813 3887 4820", whatsapp: "6281338874820" },
  { role: "Retreats & workshops", name: "Ilham", phone: "+62 812 3747 3737", whatsapp: "6281237473737" },
  { role: "Retreat bookings", name: "Maggie", phone: "+62 881 0372 11935", whatsapp: "62881037211935" },
  { role: "Retreat bookings", name: "Joe", phone: "+353 86 804 5218", whatsapp: "353868045218" },
];

export const INTERESTS = [
  "Accommodation",
  "Retreat or workshop",
  "Host your own retreat",
  ...TREATMENTS.map((t) => t.title),
  "Something else",
];

export const SOCIAL = {
  instagram: "https://www.instagram.com/as.i.am.ubud.retreat/",
  facebook: "https://www.facebook.com/as.i.am.ubud.retreat/",
};

export const MISSION =
  "As I Am Ubud Retreat holds the space of awareness that the I AM is within everyone.";
