// Contact details are facts: placeholders until confirmed (brief §6).
import type { ContactDetails } from "./types";

export const contact = {
  email: "finn.moffett@gmail.com",
  github: "https://github.com/thecodingrunner",
  linkedin: "https://www.linkedin.com/in/finnmoffett/",
  // Maintained by hand in public/cv/ (brief §8)
  cv: { en: "/cv/finn-moffett-cv-en.pdf", ja: "/cv/finn-moffett-cv-ja.pdf" },
} satisfies ContactDetails;
