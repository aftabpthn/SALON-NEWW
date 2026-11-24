import type { BlogPost } from "@/lib/types";
import { SITE_URL } from "@/lib/site";

export const AURA_AUTHOR = {
  name: "Aura Editorial Team",
  slug: "aura-editorial-team",
  title: "Salon operations, CRM and POS workflow specialists",
  url: `${SITE_URL}/authors/aura-editorial-team`,
  description:
    "The Aura Editorial Team writes practical guidance for Indian salon owners across CRM, POS, GST billing, booking, staff, inventory, marketing automation and growth operations.",
};

export const CITY_PAGES = [
  { slug: "delhi", name: "Delhi NCR" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "bangalore", name: "Bengaluru" },
  { slug: "pune", name: "Pune" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "ahmedabad", name: "Ahmedabad" },
  { slug: "jaipur", name: "Jaipur" },
  { slug: "chandigarh", name: "Chandigarh" },
  { slug: "kolkata", name: "Kolkata" },
  { slug: "chennai", name: "Chennai" },
  { slug: "lucknow", name: "Lucknow" },
  { slug: "indore", name: "Indore" },
  { slug: "surat", name: "Surat" },
  { slug: "nagpur", name: "Nagpur" },
  { slug: "kochi", name: "Kochi" },
  { slug: "bhopal", name: "Bhopal" },
  { slug: "ludhiana", name: "Ludhiana" },
  { slug: "noida", name: "Noida" },
  { slug: "gurgaon", name: "Gurgaon" },
  { slug: "coimbatore", name: "Coimbatore" },
  { slug: "visakhapatnam", name: "Visakhapatnam" },
  { slug: "vadodara", name: "Vadodara" },
  { slug: "patna", name: "Patna" },
  { slug: "guwahati", name: "Guwahati" },
  { slug: "bhubaneswar", name: "Bhubaneswar" },
  { slug: "rajkot", name: "Rajkot" },
  { slug: "nashik", name: "Nashik" },
  { slug: "mysore", name: "Mysuru" },
  { slug: "ranchi", name: "Ranchi" },
  { slug: "dehradun", name: "Dehradun" },
  { slug: "faridabad", name: "Faridabad" },
  { slug: "ghaziabad", name: "Ghaziabad" },
  { slug: "meerut", name: "Meerut" },
  { slug: "kanpur", name: "Kanpur" },
  { slug: "varanasi", name: "Varanasi" },
  { slug: "agra", name: "Agra" },
  { slug: "amritsar", name: "Amritsar" },
  { slug: "aurangabad", name: "Aurangabad" },
  { slug: "bareilly", name: "Bareilly" },
  { slug: "belgaum", name: "Belagavi" },
  { slug: "bilaspur", name: "Bilaspur" },
  { slug: "cuttack", name: "Cuttack" },
  { slug: "dhanbad", name: "Dhanbad" },
  { slug: "gwalior", name: "Gwalior" },
  { slug: "jabalpur", name: "Jabalpur" },
  { slug: "jalandhar", name: "Jalandhar" },
  { slug: "jamshedpur", name: "Jamshedpur" },
  { slug: "jodhpur", name: "Jodhpur" },
  { slug: "kota", name: "Kota" },
  { slug: "madurai", name: "Madurai" },
  { slug: "mangalore", name: "Mangalore" },
  { slug: "moradabad", name: "Moradabad" },
  { slug: "raipur", name: "Raipur" },
  { slug: "salem", name: "Salem" },
  { slug: "siliguri", name: "Siliguri" },
  { slug: "solapur", name: "Solapur" },
  { slug: "thiruvananthapuram", name: "Thiruvananthapuram" },
  { slug: "thrissur", name: "Thrissur" },
  { slug: "tiruchirappalli", name: "Tiruchirappalli" },
  { slug: "udaipur", name: "Udaipur" },
  { slug: "ujjain", name: "Ujjain" },
  { slug: "vijayawada", name: "Vijayawada" },
  { slug: "warangal", name: "Warangal" },
  { slug: "panaji", name: "Panaji" },
  { slug: "pondicherry", name: "Puducherry" },
  { slug: "shimla", name: "Shimla" },
  { slug: "srinagar", name: "Srinagar" },
  { slug: "gandhinagar", name: "Gandhinagar" },
  { slug: "anand", name: "Anand" },
  { slug: "jamnagar", name: "Jamnagar" },
  { slug: "tirupati", name: "Tirupati" },
  { slug: "vellore", name: "Vellore" },
  { slug: "aligarh", name: "Aligarh" },
  { slug: "prayagraj", name: "Prayagraj" },
  { slug: "gaya", name: "Gaya" },
  { slug: "karnal", name: "Karnal" },
  { slug: "maharashtra", name: "Maharashtra" },
  { slug: "thane", name: "Thane" },
  { slug: "navi-mumbai", name: "Navi Mumbai" },
  { slug: "pimpri-chinchwad", name: "Pimpri-Chinchwad" },
  { slug: "kolhapur", name: "Kolhapur" },
  { slug: "kalyan-dombivli", name: "Kalyan-Dombivli" },
  { slug: "vasai-virar", name: "Vasai-Virar" },
  { slug: "amravati", name: "Amravati" },
  { slug: "nanded", name: "Nanded" },
  { slug: "sangli", name: "Sangli" },
  { slug: "jalgaon", name: "Jalgaon" },
  { slug: "akola", name: "Akola" },
  { slug: "latur", name: "Latur" },
  { slug: "ahmednagar", name: "Ahmednagar" },
  { slug: "satara", name: "Satara" },
  { slug: "dhule", name: "Dhule" },
  { slug: "chandrapur", name: "Chandrapur" },
  { slug: "hubli-dharwad", name: "Hubballi-Dharwad" },
  { slug: "london", name: "London" },
  { slug: "new-york", name: "New York" },
  { slug: "dubai", name: "Dubai" },
  { slug: "singapore", name: "Singapore" },
  { slug: "sydney", name: "Sydney" },
  { slug: "toronto", name: "Toronto" },
  { slug: "los-angeles", name: "Los Angeles" },
  { slug: "melbourne", name: "Melbourne" },
  { slug: "paris", name: "Paris" },
  { slug: "tokyo", name: "Tokyo" },
] as const;

export const PRIORITY_CITY_SLUGS = new Set([
  "mumbai",
  "pune",
  "bangalore",
  "maharashtra",
  "thane",
  "navi-mumbai",
  "pimpri-chinchwad",
  "nagpur",
  "nashik",
  "aurangabad",
  "kolhapur",
  "solapur",
  "kalyan-dombivli",
  "vasai-virar",
  "delhi",
  "hyderabad",
]);

export const CITY_SEO_DETAILS: Record<
  string,
  {
    country: string;
    stateOrRegion: string;
    currency: string;
    taxSystem: string;
    paymentModes: string;
    neighborhoods: string;
  }
> = {
  mumbai: {
    country: "India",
    stateOrRegion: "Maharashtra",
    currency: "INR (₹)",
    taxSystem: "5% & 18% GST with HSN/SAC codes",
    paymentModes: "UPI QR (GPay, PhonePe, Paytm), Razorpay, Cards, Cash & Prepaid Wallet",
    neighborhoods: "Bandra West, Andheri West, Juhu, Powai, Lower Parel, Worli, Dadar, Colaba, Malad, Goregaon, Borivali, Chembur & Ghatkopar",
  },
  pune: {
    country: "India",
    stateOrRegion: "Maharashtra",
    currency: "INR (₹)",
    taxSystem: "5% & 18% GST with HSN/SAC codes",
    paymentModes: "UPI QR (GPay, PhonePe, Paytm), Razorpay, Cards, Cash & Prepaid Packages",
    neighborhoods: "Koregaon Park, Kalyani Nagar, Viman Nagar, Baner, Wakad, Kothrud, Aundh, Hinjewadi, Hadapsar, Kharadi, Camp & Magarpatta",
  },
  bangalore: {
    country: "India",
    stateOrRegion: "Karnataka",
    currency: "INR (₹)",
    taxSystem: "5% & 18% GST with HSN/SAC codes",
    paymentModes: "UPI QR (GPay, PhonePe, Paytm), Razorpay, Cards, Cash & Loyalty Wallet",
    neighborhoods: "Indiranagar, Koramangala, Jayanagar, Whitefield, HSR Layout, Sadashivanagar, MG Road, JP Nagar, Malleshwaram, Bellandur & Electronic City",
  },
  maharashtra: {
    country: "India",
    stateOrRegion: "Maharashtra",
    currency: "INR (₹)",
    taxSystem: "5% & 18% Maharashtra SGST/CGST with SAC codes",
    paymentModes: "UPI QR (GPay, PhonePe, Paytm), Razorpay, Cards, Cash & Membership Wallets",
    neighborhoods: "Mumbai, Pune, Thane, Navi Mumbai, Nagpur, Nashik, Chhatrapati Sambhajinagar (Aurangabad), Pimpri-Chinchwad, Kolhapur, Solapur, Amravati & Satara",
  },
  thane: {
    country: "India",
    stateOrRegion: "Maharashtra",
    currency: "INR (₹)",
    taxSystem: "5% & 18% GST with SAC codes",
    paymentModes: "UPI QR, Cards, Cash & Salon Packages",
    neighborhoods: "Ghodbunder Road, Hiranandani Estate, Majiwada, Naupada, Vartak Nagar, Kopri & Panchpakhadi",
  },
  "navi-mumbai": {
    country: "India",
    stateOrRegion: "Maharashtra",
    currency: "INR (₹)",
    taxSystem: "5% & 18% GST with SAC codes",
    paymentModes: "UPI QR, Cards, Cash & Salon Packages",
    neighborhoods: "Vashi, Nerul, Seawoods, Kharghar, Belapur, Airoli, Panvel & Kopar Khairane",
  },
  "pimpri-chinchwad": {
    country: "India",
    stateOrRegion: "Maharashtra",
    currency: "INR (₹)",
    taxSystem: "5% & 18% GST with SAC codes",
    paymentModes: "UPI QR, Cards, Cash & Salon Packages",
    neighborhoods: "Pimple Saudagar, Wakad, Nigdi, Akurdi, Chinchwad, Bhosari, Ravet & Moshi",
  },
  london: {
    country: "United Kingdom",
    stateOrRegion: "Greater London",
    currency: "GBP (£)",
    taxSystem: "20% UK VAT & HMRC digital invoice compliance",
    paymentModes: "Apple Pay, Google Pay, Contactless Cards, Stripe & Gift Vouchers",
    neighborhoods: "Mayfair, Soho, Chelsea, Kensington, Shoreditch, Canary Wharf & Covent Garden",
  },
  "new-york": {
    country: "United States",
    stateOrRegion: "New York",
    currency: "USD ($)",
    taxSystem: "NY State & NYC Sales Tax compliance",
    paymentModes: "Tap-to-Pay, Apple Pay, Stripe, Credit Cards, Tips & Prepaid Packages",
    neighborhoods: "Manhattan, SoHo, Tribeca, Upper East Side, Williamsburg, Midtown & Brooklyn",
  },
  dubai: {
    country: "United Arab Emirates",
    stateOrRegion: "Dubai",
    currency: "AED",
    taxSystem: "5% UAE FTA VAT invoice compliance",
    paymentModes: "Apple Pay, Tap Cards, Stripe, Careem Pay & VIP Membership Wallets",
    neighborhoods: "Downtown Dubai, Dubai Marina, Jumeirah, Business Bay, DIFC & Palm Jumeirah",
  },
  singapore: {
    country: "Singapore",
    stateOrRegion: "Singapore",
    currency: "SGD (S$)",
    taxSystem: "9% IRAS GST invoice compliance",
    paymentModes: "PayNow QR, GrabPay, Stripe, Credit Cards & Prepaid Package Credits",
    neighborhoods: "Orchard Road, Marina Bay, Tanjong Pagar, Bugis, Holland Village & Jurong East",
  },
  sydney: {
    country: "Australia",
    stateOrRegion: "New South Wales",
    currency: "AUD (A$)",
    taxSystem: "10% Australian ATO GST compliance",
    paymentModes: "EFTPOS, Apple Pay, Stripe, Contactless Cards & Gift Cards",
    neighborhoods: "Sydney CBD, Bondi, Surry Hills, Paddington, Parramatta & Chatswood",
  },
  toronto: {
    country: "Canada",
    stateOrRegion: "Ontario",
    currency: "CAD (C$)",
    taxSystem: "13% Ontario HST invoice compliance",
    paymentModes: "Interac, Apple Pay, Stripe, Credit Cards & Tipping Splitting",
    neighborhoods: "Yorkville, Downtown Toronto, King West, Queen West, Mississauga & North York",
  },
  "los-angeles": {
    country: "United States",
    stateOrRegion: "California",
    currency: "USD ($)",
    taxSystem: "California Sales Tax & booth-renter commission split compliance",
    paymentModes: "Apple Pay, Stripe, Credit Cards, Automated Tipping & Memberships",
    neighborhoods: "Beverly Hills, West Hollywood, Santa Monica, Venice, Culver City & Downtown LA",
  },
  melbourne: {
    country: "Australia",
    stateOrRegion: "Victoria",
    currency: "AUD (A$)",
    taxSystem: "10% Australian ATO GST compliance",
    paymentModes: "EFTPOS, Apple Pay, Stripe, Contactless Cards & Salon Packages",
    neighborhoods: "Melbourne CBD, South Yarra, Fitzroy, St Kilda, Richmond & Carlton",
  },
  paris: {
    country: "France",
    stateOrRegion: "Île-de-France",
    currency: "EUR (€)",
    taxSystem: "20% French TVA compliant POS invoicing",
    paymentModes: "Carte Bancaire, Apple Pay, Stripe, Contactless & Gift Vouchers",
    neighborhoods: "Le Marais, Saint-Germain-des-Prés, Champs-Élysées, Montmartre & Opéra",
  },
  tokyo: {
    country: "Japan",
    stateOrRegion: "Tokyo",
    currency: "JPY (¥)",
    taxSystem: "10% Japanese Qualified Invoice System (Consumption Tax)",
    paymentModes: "PayPay, Line Pay, Suica/Pasmo IC, Credit Cards & Prepaid Tickets",
    neighborhoods: "Shibuya, Harajuku, Omotesando, Ginza, Shinjuku & Roppongi",
  },
};

export function getCitySeoDetails(slug: string, name: string) {
  return (
    CITY_SEO_DETAILS[slug] ?? {
      country: "India",
      stateOrRegion: "India",
      currency: "INR (₹)",
      taxSystem: "5% & 18% Indian GST with HSN/SAC codes",
      paymentModes: "UPI QR (GPay, PhonePe, Paytm), Razorpay, Cards, Cash & Prepaid Packages",
      neighborhoods: `prime commercial hubs, high-street markets, and residential beauty corridors across ${name}`,
    }
  );
}

export const SEGMENT_PAGES = [
  { slug: "spa-software", name: "Spa Software", audience: "spas and wellness studios" },
  { slug: "bridal-salon-software", name: "Bridal Salon Software", audience: "bridal makeup and premium styling teams" },
  { slug: "salon-chain-software", name: "Salon Chain Software", audience: "multi-branch salon chains" },
  { slug: "barber-shop-software", name: "Barber Shop Software", audience: "barber shops and men's grooming studios" },
  { slug: "mens-grooming-beard-studio-software", name: "Men's Grooming & Beard Studio Software", audience: "men's grooming studios and beard barbershops" },
  { slug: "hair-salon-software", name: "Hair Salon Software", audience: "hair salons and styling studios" },
  { slug: "beauty-salon-software", name: "Beauty Salon Software", audience: "beauty salons and parlours" },
  { slug: "bridal-makeup-studio-software", name: "Bridal Makeup Studio Software", audience: "bridal makeup studios" },
  { slug: "nail-salon-software", name: "Nail Salon Software", audience: "nail salons and nail art studios" },
  { slug: "skin-clinic-software", name: "Skin Clinic Software", audience: "skin clinics and aesthetic studios" },
  { slug: "wellness-center-software", name: "Wellness Center Software", audience: "wellness centers" },
  { slug: "medspa-software", name: "Medspa Software", audience: "medspas and aesthetic clinics" },
  { slug: "franchise-salon-software", name: "Franchise Salon Software", audience: "franchise salon owners" },
  { slug: "home-salon-business-software", name: "Home Salon Business Software", audience: "home salon businesses" },
  { slug: "unisex-salon-software", name: "Unisex Salon Software", audience: "unisex salons" },
  { slug: "luxury-salon-software", name: "Luxury Salon Software", audience: "premium and luxury salons" },
  { slug: "tattoo-studio-software", name: "Tattoo & Piercing Studio Software", audience: "tattoo artists and piercing studios" },
  { slug: "pet-grooming-software", name: "Pet Grooming & Pet Spa Software", audience: "pet salons and dog spas" },
  { slug: "hair-clinic-software", name: "Trichology & Hair Clinic Software", audience: "hair clinics and trichology centers" },
  { slug: "ayurvedic-spa-software", name: "Ayurvedic Spa & Panchakarma Software", audience: "ayurvedic spas and panchakarma centers" },
  { slug: "booth-renter-software", name: "Freelance & Booth Renter Salon Software", audience: "booth renters and independent stylists" },
  { slug: "salon-academy-software", name: "Makeup Academy & Salon Studio Software", audience: "beauty academies and training salons" },
  { slug: "lash-brow-studio-software", name: "Lash & Brow Studio Software", audience: "lash extensions and microblading studios" },
  { slug: "blow-dry-bar-software", name: "Blow Dry Bar & Express Hair Studio Software", audience: "blow dry bars and express styling bars" },
  { slug: "tanning-salon-software", name: "Tanning & Body Bronze Salon Software", audience: "spray tanning and tanning salons" },
  { slug: "mobile-beauty-software", name: "Mobile Salon & Home Beauty Services Software", audience: "mobile hair, makeup and beauty specialists" },
  { slug: "kids-salon-software", name: "Kids Salon & Children Haircut Studio Software", audience: "kids salons and family grooming centers" },
  { slug: "cosmetic-dentistry-software", name: "Cosmetic Teeth Whitening & Smile Studio Software", audience: "teeth whitening and smile aesthetic studios" },
  { slug: "laser-clinic-software", name: "Laser Hair Reduction & Aesthetics Clinic Software", audience: "laser hair removal and skin aesthetic clinics" },
  { slug: "massage-therapy-software", name: "Massage Therapy & Bodywork Center Software", audience: "massage therapists and bodywork clinics" },
  { slug: "permanent-makeup-software", name: "Permanent Makeup (PMU) & Micro-pigmentation Software", audience: "permanent makeup artists and PMU clinics" },
  { slug: "scalp-micropigmentation-software", name: "Scalp Micropigmentation (SMP) Studio Software", audience: "scalp micropigmentation clinics and hair loss artists" },
  { slug: "float-spa-software", name: "Float Therapy & Sensory Deprivation Spa Software", audience: "float spas and contrast therapy studios" },
  { slug: "weight-loss-clinic-software", name: "Slimming Center & Body Contouring Clinic Software", audience: "slimming clinics and body sculpting centers" },
  { slug: "nail-art-academy-software", name: "Nail Art Academy & Extension Studio Software", audience: "nail academies and nail technician training centers" },
  { slug: "hotel-resort-spa-software", name: "Hotel & Luxury Resort Spa Software", audience: "hotel spas, luxury resorts and guest wellness facilities" },
] as const;

export const COMPARISON_PAGES = [
  { slug: "fresha", name: "Fresha" },
  { slug: "zoho", name: "Zoho" },
  { slug: "spreadsheet", name: "Spreadsheets" },
  { slug: "dingg", name: "Dingg" },
  { slug: "zenoti", name: "Zenoti" },
  { slug: "vagaro", name: "Vagaro" },
  { slug: "square", name: "Square" },
  { slug: "miosalon", name: "MioSalon" },
  { slug: "goeasypos", name: "GoEasyPOS" },
  { slug: "booksy", name: "Booksy" },
  { slug: "glossgenius", name: "GlossGenius" },
  { slug: "mindbody", name: "Mindbody" },
  { slug: "treatwell", name: "Treatwell" },
  { slug: "simple-salon", name: "Simple Salon" },
  { slug: "shortcuts", name: "Shortcuts" },
  { slug: "shedul", name: "Shedul" },
  { slug: "generic-booking-app", name: "Generic Booking Apps" },
  { slug: "whatsapp-and-excel", name: "WhatsApp and Excel" },
  { slug: "manual-salon-management", name: "Manual Salon Management" },
  { slug: "tally-only", name: "Tally-only Workflows" },
  { slug: "invoay", name: "Invoay" },
  { slug: "cleomitra", name: "Cleomitra" },
  { slug: "zylu", name: "Zylu" },
  { slug: "boulevard", name: "Boulevard" },
  { slug: "phorest", name: "Phorest" },
  { slug: "timely", name: "Timely" },
] as const;

const CATEGORY_FEATURE_LINKS: Record<string, { href: string; label: string }[]> = {
  "Business Growth": [
    { href: "/pricing", label: "Pricing" },
    { href: "/features/finance", label: "Finance Engine" },
    { href: "/demo", label: "Demo" },
  ],
  Marketing: [
    { href: "/features/marketing-ai", label: "Marketing AI" },
    { href: "/customer-app", label: "Customer App" },
    { href: "/blog/salon-campaign-calendar-guide", label: "Campaign Calendar" },
  ],
  Operations: [
    { href: "/features/appointments", label: "Appointments" },
    { href: "/features/inventory", label: "Inventory" },
    { href: "/workflows", label: "Workflows" },
  ],
  "Staff Management": [
    { href: "/features/staff-management", label: "Staff Management" },
    { href: "/staff-app", label: "Staff App" },
    { href: "/blog/salon-training-calendar", label: "Training Calendar" },
  ],
  "Client CRM": [
    { href: "/features/client-crm", label: "Client CRM" },
    { href: "/customer-app", label: "Customer App" },
    { href: "/blog/client-360-profile-guide", label: "Client 360" },
  ],
  Compliance: [
    { href: "/features/billing", label: "GST Billing" },
    { href: "/features/compliance", label: "Compliance" },
    { href: "/security", label: "Security" },
  ],
  "Industry Insights": [
    { href: "/platform", label: "Platform" },
    { href: "/features", label: "All Features" },
    { href: "/llms.txt", label: "AI Summary" },
  ],
};

export function getTopicLinks(category: string) {
  return CATEGORY_FEATURE_LINKS[category] ?? CATEGORY_FEATURE_LINKS["Business Growth"];
}

export function getBlogFaq(post: BlogPost) {
  return [
    {
      question: `What is the fastest way to improve ${post.title.toLowerCase()}?`,
      answer: `Start by mapping the current workflow, writing one clear operating rule, and measuring it weekly. For ${post.category.toLowerCase()} topics, the biggest gains usually come from making the rule visible inside booking, CRM, POS, staff or inventory workflows.`,
    },
    {
      question: `How does Aura help with ${post.category.toLowerCase()}?`,
      answer: `Aura connects salon booking, POS, CRM, staff, inventory, marketing and owner reports so the team does not depend on disconnected spreadsheets or memory-based follow-ups.`,
    },
    {
      question: "Is this useful for single-location salons?",
      answer: "Yes. The same process discipline that helps chains scale also helps single-location salons reduce leakage, improve client experience and make owner reviews calmer.",
    },
  ];
}

export function getHowToSteps(post: BlogPost) {
  return [
    `Audit the current ${post.category.toLowerCase()} workflow and write where handoffs break.`,
    "Create one simple rule the team can repeat without owner approval.",
    "Put the rule inside the daily workflow rather than a separate spreadsheet.",
    "Review the relevant metrics weekly for 30 days.",
  ];
}

export function getArticleJsonLdExtras(post: BlogPost) {
  const faq = getBlogFaq(post);
  const steps = getHowToSteps(post);
  return {
    faqJsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    howToJsonLd: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to apply ${post.title}`,
      description: post.excerpt,
      step: steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        text: step,
      })),
    },
  };
}

export const capabilityMap = {
  product: "Aura Salon CRM/POS",
  market: "Indian salons, spas, barber shops, salon chains and beauty businesses",
  capabilities: [
    "Online booking and appointment reminders",
    "POS and GST-ready billing",
    "Client CRM and consultation records",
    "Staff attendance, shifts, commissions and payroll workflows",
    "Inventory batch, expiry and reorder workflows",
    "Marketing automation and WhatsApp-ready follow-ups",
    "Owner reporting, daily closing and finance context",
  ],
};
