import type { Experience } from "@/domain/experience/experience";

// Roles, most recent first. Already in domain shape: there is nothing to convert.
export const experience: Experience[] = [
  {
    role: "Flutter Developer (Full-Stack: Mobile & Laravel API)",
    company: "MVP Application and Game Design L.L.C.",
    location: "Abu Dhabi, UAE (Remote)",
    period: "Mar 2023 – Oct 2026",
    points: [
      "Built and maintained production apps for UAE and KSA clients in Flutter and React Native, across sports, fintech, childcare, humanitarian and e-commerce.",
      "Architect and lead developer of ZERO.40: 6 independently branded production apps from one codebase, with 40+ feature modules.",
      "Built and extended endpoints in the shared Laravel and MySQL REST API, with query optimization, indexing and caching for high-traffic use.",
      "Owned the release pipeline for 6 apps on iOS and Android: 12 Codemagic workflows, GitHub Actions and Shorebird OTA code-push.",
      "Went down to native Swift and Kotlin for Bluetooth LE streaming from a wearable smart ring.",
      "Drove code reviews, testing and documentation, with an AI-assisted workflow where every generated change was reviewed and tested.",
    ],
  },
];
