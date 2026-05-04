import type { Doc } from "../_generated/dataModel";

type Core = Doc<"projectData">["core"];

const SAMPLE_PALETTE = `:root {
  --page-bg-primary: #FDF6EE;
  --page-bg-dark: #2C1E14;
  --page-bg-mid: #F0E6D8;
  --page-card-bg: #FAF4EE;
  --page-accent: #C2763A;
  --page-accent-dark: #9A5620;
  --page-accent-hover: #D4894F;
  --page-accent-rgb: 194,118,58;
  --page-secondary: #8A6248;
  --page-muted: #D8C8B8;
  --page-text-heading: #1E1109;
  --page-text-body: #4A3728;
  --page-text-heading-inv: #FDF6EE;
  --page-text-body-inv: #E8D9C8;
  --page-btn-hover-text: #1E1109;
  --page-ribbon-bg: #C2763A;
  --page-radius: 12px;
  --page-radius-lg: 20px;
  --page-shadow-sm: 0 2px 8px rgba(44,30,20,0.08);
  --page-shadow-md: 0 6px 24px rgba(44,30,20,0.10);
  --page-shadow-lg: 0 16px 48px rgba(44,30,20,0.12);
  --gradient-placeholder: linear-gradient(135deg, #F0E6D8 0%, #D8C8B8 100%);
  --font-main: 'Outfit', system-ui, -apple-system, sans-serif;
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
  --spring: cubic-bezier(0.22, 1, 0.36, 1);
}`;

export function emptyCore(): Core {
  return {
    colourPaletteCss: SAMPLE_PALETTE,
    brandTone: "cute, fun, bright.",
    wordsToAvoid:
      "investment, adopt, adoption, pedigree, DNA, DNA tested, Nursery, malay",
    businessName: "Puppy Singapore",
    businessType: "Puppy For Sale",
    industrySector: "Pets",
    domain: "https://puppysingapore.com/",
    logoImageUrl:
      "https://res.cloudinary.com/dvoi07rpk/image/upload/v1774499943/android-chrome-512x512_w0korm.png",
    favicon16x16:
      "https://res.cloudinary.com/dvoi07rpk/image/upload/v1774499942/favicon-16x16_emknxd.png",
    favicon32x32:
      "https://res.cloudinary.com/dvoi07rpk/image/upload/v1774499942/favicon-32x32_nb8wp2.png",
    appleTouchIcon:
      "https://res.cloudinary.com/dvoi07rpk/image/upload/v1774499942/apple-touch-icon_syaaer.png",
    androidChrome192:
      "https://res.cloudinary.com/dvoi07rpk/image/upload/v1774499942/android-chrome-192x192_xdpkym.png",
    androidChrome512:
      "https://res.cloudinary.com/dvoi07rpk/image/upload/v1774499943/android-chrome-512x512_w0korm.png",
    yearsInBusiness: "5+ years",
    projectCountOrUnitsSold: "More than 500+ families",
    certificationsOrLicences: "AVS Licensed BR25052",
    publicRegistryUrl:
      "https://avs.nparks.gov.sg/outreach/resources/public-registry-of-avs-licensed-pet-breeders/",
    ownerName: "Nelson Lau",
    ownerImageUrl:
      "https://res.cloudinary.com/dvoi07rpk/image/upload/v1773987355/NelsonLau_gnvtv4.jpg",
    ownerTitle: "Partner",
    ownerQualifications:
      "AVS Licensed Breeder, attended Pet Care and Management (Companion Animals)",
    country: "Singapore",
    city: "Choa Chu Kang",
    region: "West Region",
    streetAddress: "59 Sungei Tengah Road #01-20",
    postalCode: "699014",
    countryCode: "SG",
    currency: "SGD",
    currencySymbol: "$",
    locale: "en_SG",
    timezone: "Asia/Singapore",
    localClimate: "hot and humid tropical",
    localRegulations: "NParks/AVS Compliant",
    localGovernmentBody:
      "National Parks Board/Animal & Veterinary Service (NParks/AVS)",
    googleMapsEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4336.625998535966!2d103.71957474577542!3d1.382251957904842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da0e219517ec2b%3A0x7a6469d4c539f92a!2s59%20Sungei%20Tengah%20Rd%2C%20Singapore%20699014!5e1!3m2!1sen!2ssg!4v1772525191738!5m2!1sen!2ssg" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
    operatingHours:
      "Monday – Sunday: 11:00 AM – 6:00 PM | Public Holidays: Open as usual",
    phoneNumber: "88066180",
    whatsappNumber: "6588066180",
    email: "admin@PuppySingapore.com",
    facebookUrl: "https://www.facebook.com/puppy.singapore/",
    instagramUrl: "https://www.instagram.com/puppysingapore2025/",
    tiktokUrl: "https://www.tiktok.com/@puppysingaporeofficial",
    youtubeUrl: "https://www.youtube.com/@puppysingapore",
    puppyPricingData: `(paste or edit breed pricing table)`,
    internalLinkImages: `(breed → image URL pairs, one per line)`,
  };
}
