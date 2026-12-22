export type Course = {
  slug: CourseSlug;
  name: string;
  greeting: string;
  accent: string;
  image: string;
  imageAlt: string;
  rtl?: boolean;
};

export type CourseSlug =
  | "english"
  | "french"
  | "german"
  | "spanish"
  | "dutch"
  | "italian"
  | "japanese"
  | "arabic";

export const courses: Course[] = [
  { slug: "english", name: "English", greeting: "Hello", accent: "#C51F36", image: "/images/languages/cafe-language-conversation.webp", imageAlt: "A group of adults talking around a cafe table." },
  { slug: "french", name: "French", greeting: "Bonjour", accent: "#287A58", image: "/images/languages/peer-study-at-table.webp", imageAlt: "Learners reading and writing together at a table." },
  { slug: "german", name: "German", greeting: "Hallo", accent: "#D4AF65", image: "/images/languages/collaborative-learning.webp", imageAlt: "Two colleagues sharing ideas over study materials." },
  { slug: "spanish", name: "Spanish", greeting: "Hola", accent: "#C51F36", image: "/images/languages/digital-study-group.webp", imageAlt: "A group of adult learners looking at a laptop in a library." },
  { slug: "dutch", name: "Dutch", greeting: "Hoi", accent: "#287A58", image: "/images/languages/cafe-learning-conversation.webp", imageAlt: "Four women talking around a cafe table." },
  { slug: "italian", name: "Italian", greeting: "Ciao", accent: "#D4AF65", image: "/images/languages/team-learning-table.webp", imageAlt: "Learners taking notes during a small-group discussion." },
  { slug: "japanese", name: "Japanese", greeting: "こんにちは", accent: "#C51F36", image: "/images/services/professional-communication.webp", imageAlt: "A group of women in a professional meeting." },
  { slug: "arabic", name: "Arabic", greeting: "مرحباً", accent: "#287A58", image: "/images/culture/ghana-digital-learning.webp", imageAlt: "A university student in Ghana using a laptop." , rtl: true },
] as const;
