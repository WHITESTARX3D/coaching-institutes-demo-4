export const PHONE = "8536833765";
export const PHONE_INTL = "+918536833765";
export const WA_NUMBER = "918536833765";

export const ADDRESS_LINES = ["সাহিত্য পাঠশালা", "Haroa, North 24 Parganas", "West Bengal – 743425"];

export const MAP_EMBED =
  "https://www.google.com/maps?q=Haroa%2C%20West%20Bengal%20743425%2C%20India&output=embed";
export const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Haroa%2C%20West%20Bengal%20743425";

export function waLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CLASSES = [
  "পঞ্চম (V)",
  "ষষ্ঠ (VI)",
  "সপ্তম (VII)",
  "অষ্টম (VIII)",
  "নবম (IX)",
  "দশম (X)",
  "একাদশ (XI)",
  "দ্বাদশ (XII)",
];

export const SUBJECT_OPTIONS = [
  "বাংলা",
  "ইতিহাস",
  "ভূগোল",
  "রাষ্ট্রবিজ্ঞান",
  "দর্শন",
  "অন্যান্য প্রাসঙ্গিক বিষয়",
];
