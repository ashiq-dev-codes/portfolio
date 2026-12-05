import type { SkillGroup } from "@/domain/skill/skill";

// Skill groups, most important first. Already in domain shape: there is nothing to convert.
export const skills: SkillGroup[] = [
  {
    name: "Frontend & mobile",
    skills: ["Flutter", "Dart", "React Native", "Expo", "TypeScript", "JavaScript (ES6+)", "Swift", "Kotlin / Java"],
  },
  {
    name: "Backend & APIs",
    skills: ["Laravel (PHP)", "Python", "FastAPI", "REST API design", "GraphQL", "Socket.IO", "Firebase", "Supabase Auth"],
  },
  {
    name: "Data",
    skills: ["MySQL", "PostgreSQL (Supabase)", "SQLAlchemy / Alembic", "Query optimization", "Indexing & caching", "SQLite", "Hive"],
  },
  {
    name: "Architecture",
    skills: ["Clean Architecture", "Feature-first modules", "MVVM", "Repository pattern", "Multi-tenant / white-label", "Dependency injection"],
  },
  {
    name: "State management",
    skills: ["BLoC / Cubit", "Riverpod", "Provider", "Zustand"],
  },
  {
    name: "Integrations",
    skills: ["Stripe", "Apple Pay", "Tabby", "In-app wallets", "UAE Pass", "Google Maps & geocoding", "Bluetooth LE"],
  },
  {
    name: "Quality & analytics",
    skills: ["Unit, widget & integration tests", "Custom lint rules", "Code review", "Sentry", "Mixpanel", "Microsoft Clarity", "Adjust", "Meta SDK"],
  },
  {
    name: "Release & CI/CD",
    skills: ["Codemagic", "GitHub Actions", "Shorebird OTA", "Build flavors", "App Store & Google Play"],
  },
  {
    name: "Localization",
    skills: ["English / Arabic with full RTL", "slang (compile-time i18n)", "easy_localization"],
  },
  {
    name: "Ways of working",
    skills: ["Agile / Scrum", "Jira", "Technical documentation", "AI-assisted development (Claude Code)"],
  },
];
