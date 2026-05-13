import {
  Bath,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  Car,
  Clock,
  Coffee,
  DoorOpen,
  HeartHandshake,
  MapPin,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Utensils,
  Wifi
} from "lucide-react";

export const whatsappNumber = "919663501100";
export const phoneNumber = "+91 96635 01100";
export const email = "stay@whitebricksinn.com";
export const address =
  "No. 03, Marappa Block, Nandi Durga Road, J.C. Nagar, Bengaluru, Karnataka 560006";

export const navItems = [
  { label: "Rooms", href: "/rooms" },
  { label: "Service Apartments", href: "/service-apartments" },
  { label: "Party Hall", href: "/party-hall" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export const heroImage =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2200&q=85";

export const rooms = [
  {
    name: "Deluxe Room",
    slug: "deluxe-room",
    price: "₹1,499",
    occupancy: "2 guests",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    description:
      "A polished, restful room for quick business trips, weekend stays, and couples looking for comfort close to North Bengaluru landmarks.",
    amenities: ["King bed", "Free WiFi", "Air conditioning", "Work desk"],
    icon: BedDouble
  },
  {
    name: "Executive Room",
    slug: "executive-room",
    price: "₹1,899",
    occupancy: "2 guests",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    description:
      "More space, refined finishes, and a calm work-friendly setup ideal for corporate travellers visiting Manyata Tech Park.",
    amenities: ["Premium bedding", "Breakfast support", "Smart TV", "Parking"],
    icon: BriefcaseBusiness
  },
  {
    name: "Family Suite",
    slug: "family-suite",
    price: "₹2,499",
    occupancy: "4 guests",
    image:
      "https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=1200&q=80",
    description:
      "A spacious suite designed for families and small groups who want privacy, convenience, and a warmer residential feel.",
    amenities: ["Family layout", "Extra seating", "Clean bathrooms", "24/7 help"],
    icon: Users
  }
];

export const apartments = [
  {
    name: "Studio Service Apartment",
    price: "₹2,199/night",
    duration: "Weekly and monthly plans available",
    image:
      "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=1200&q=80",
    features: ["Kitchenette", "Housekeeping", "Laundry support", "Work zone"]
  },
  {
    name: "One Bedroom Apartment",
    price: "₹2,899/night",
    duration: "Designed for extended corporate stays",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    features: ["Private bedroom", "Living area", "Long-stay rates", "Free parking"]
  }
];

export const trustItems = [
  { label: "Couple Friendly", icon: HeartHandshake },
  { label: "Corporate Stays", icon: BriefcaseBusiness },
  { label: "Family Friendly", icon: Users },
  { label: "Sanitized Rooms", icon: Sparkles },
  { label: "24/7 Support", icon: Clock },
  { label: "Free WiFi", icon: Wifi }
];

export const heroBadges = [
  { label: "Google-rated stay", icon: Star },
  { label: "Free WiFi", icon: Wifi },
  { label: "Free parking", icon: Car },
  { label: "Family friendly", icon: Users }
];

export const amenities = [
  { label: "High-speed WiFi", icon: Wifi },
  { label: "Free Parking", icon: Car },
  { label: "Daily Housekeeping", icon: Sparkles },
  { label: "24/7 Assistance", icon: Clock },
  { label: "Clean Bathrooms", icon: Bath },
  { label: "Breakfast Support", icon: Coffee },
  { label: "Event Catering", icon: Utensils },
  { label: "Easy Check-in", icon: DoorOpen },
  { label: "Safe Stay", icon: ShieldCheck },
  { label: "Airport Connectivity", icon: MapPin },
  { label: "Party Hall", icon: PartyPopper },
  { label: "Corporate Ready", icon: Building2 }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80"
];

export const testimonials = [
  {
    quote:
      "Clean rooms, calm interiors, and a very convenient location for our office visit near Manyata Tech Park.",
    name: "Ananya R.",
    role: "Corporate guest"
  },
  {
    quote:
      "The staff made our family stay simple and comfortable. Parking and WiFi were both reliable.",
    name: "Rohit M.",
    role: "Family traveller"
  },
  {
    quote:
      "We used the party hall for a small birthday gathering. Decoration and catering support made planning easy.",
    name: "Priya S.",
    role: "Event guest"
  }
];

export const bookingHref = "/contact#booking";
export const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hi White Bricks Inn, I would like to check availability and book a stay."
)}`;

export const partyFeatures = [
  "Birthdays and intimate celebrations",
  "Family gatherings and milestone dinners",
  "Corporate meetings and team events",
  "Catering, decoration, and flexible packages"
];

export const locationGroups = [
  {
    title: "Business Travellers",
    body: "Stay close to Manyata Tech Park, RT Nagar, and major North Bengaluru business corridors with fast check-in and work-friendly rooms.",
    points: ["Manyata Tech Park access", "Corporate long-stay plans", "Airport connectivity", "Reliable WiFi"]
  },
  {
    title: "Leisure Guests",
    body: "Explore Bangalore Palace, Fun World, JC Nagar, and nearby dining while returning to a calm, clean, premium room.",
    points: ["Bangalore Palace nearby", "Fun World access", "Family-friendly stays", "Easy local transport"]
  }
];

export const quickStats = [
  { value: "₹1,499", label: "starting price" },
  { value: "24/7", label: "guest support" },
  { value: "4.7", label: "guest rating" },
  { value: "3", label: "stay formats" }
];

export const checkInDefaults = {
  checkIn: "2026-05-14",
  checkOut: "2026-05-15"
};

export const CalendarIcon = CalendarCheck;
