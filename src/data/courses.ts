export type Course = { slug: string; name: string; greeting: string; accent: string; rtl?: boolean };

export const courses: Course[] = [
  { slug: "english", name: "English", greeting: "Hello!", accent: "#C51F36" },
  { slug: "french", name: "French", greeting: "Bonjour !", accent: "#287A58" },
  { slug: "german", name: "German", greeting: "Hallo!", accent: "#D4AF65" },
  { slug: "spanish", name: "Spanish", greeting: "¡Hola!", accent: "#C51F36" },
  { slug: "dutch", name: "Dutch", greeting: "Hoi!", accent: "#287A58" },
  { slug: "italian", name: "Italian", greeting: "Ciao!", accent: "#D4AF65" },
  { slug: "japanese", name: "Japanese", greeting: "こんにちは！", accent: "#C51F36" },
  { slug: "arabic", name: "Arabic", greeting: "مرحبا!", accent: "#287A58", rtl: true },
] as const;
