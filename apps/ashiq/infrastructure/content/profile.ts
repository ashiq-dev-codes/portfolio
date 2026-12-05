import type { RawProfile } from "@/infrastructure/content/profile-mapper";

// Ashiq's profile. Phone numbers are deliberately not printed; WhatsApp shows only as a button.
export const profile: RawProfile = {
  name: "Mohamed Ashiq",
  role: "Full-Stack Engineer",
  tagline: "Mobile-first · Flutter & React Native · Laravel & FastAPI",
  headline: "I build mobile apps people actually use.",
  intro:
    "3.5+ years shipping production products end to end: Flutter and React Native apps for Android and iOS, and the Laravel and FastAPI backends behind them. Architect of a white-label platform running six branded apps from one codebase.",
  about: [
    "I’m a full-stack engineer, mobile-first, with 3.5+ years of shipping production products end to end. At MVP Application and Game Design, I shipped apps for UAE and KSA clients across sports, fintech, childcare, humanitarian and e-commerce, and I was architect and lead developer of ZERO.40, a white-label platform running six branded production apps from a single codebase.",
    "I work across the whole product: mobile clients in Flutter and React Native, the REST, GraphQL, real-time and payment integrations behind them, and backend APIs in Laravel and Python with FastAPI. When a feature needs it, I go down to native Swift and Kotlin.",
    "I like turning one-off solutions into reusable systems: a documented onboarding process for new brands, a custom lint rule that guards architecture boundaries, and three open-source packages extracted from production work. I build with an AI-assisted workflow, and every generated change is reviewed and tested.",
  ],
  location: "India · Open to relocate",
  availability: "Open to new opportunities",
  photo: {
    url: "/images/mohamed-ashiq.webp",
    alt: "Portrait of Mohamed Ashiq in a dark blazer",
    width: 800,
    height: 1000,
  },
  email: "mohamedashiqap@gmail.com",
  whatsApp: "+91 73061 01272",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mohamedashiq11/" },
    { label: "GitHub", url: "https://github.com/ashiq-dev-codes" },
  ],
  // Waiting for a copy of the CV without phone numbers; the download button stays hidden until then.
  cvUrl: null,
  stats: [
    { value: "3.5+", label: "years shipping products" },
    { value: "6", label: "production apps, one codebase" },
    { value: "40+", label: "feature modules" },
    { value: "3", label: "packages on pub.dev" },
  ],
  education: [
    {
      degree: "B.Sc. Computer Science",
      place: "Calicut University, College of Applied Science, Muthuvallur (IHRD)",
      period: "2016 – 2019",
    },
  ],
  languages: ["English", "Malayalam", "Tamil"],
};
