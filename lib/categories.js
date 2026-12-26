export const CATEGORIES = {
  informativ: {
    tag: "Informativ",
    title: "Informativ 📖",
    description: "Berichte, Argumentationen, Stellungnahmen. Sachliche Diskussionen",
  },

  meinung: {
    tag: "Meinung",
    title: "Meinung 💣",
    description: "Eigene Ansichten, provokative Diskussionen, Satire",
  },

  umfragen: {
    tag: "Umfrage",
    title: "Umfragen 🎤",
    description: "Interessante Umfragen zu aktuellen Themen",
  },

  buchrezension: {
    tag: "Buchrezension",
    title: "Buchrezensionen 📕",
    description: "Zusammenfassungen und Empfehlungen zu verschiedenen Büchern",
  },
};

const pathsByTag = new Map(
  Object.entries(CATEGORIES).map(([slug, category]) => [category.tag, `/${slug}`]),
);

export const CATEGORY_TAGS = [...pathsByTag.keys()];

export function getCategoryPath(tag) {
  return pathsByTag.get(tag);
}
