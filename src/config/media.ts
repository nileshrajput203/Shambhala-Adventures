export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "paintball" | "target-shooting" | "archery" | "cricket" | "cafe-garden" | "groups" | "grounds";
  aspect: "16/9" | "4/3" | "3/4" | "1/1";
  /**
   * Indicates illustrative preview photography used prior to final on-site photo shoot.
   * Replace files in /public/images/ or swap paths here when official photography arrives.
   */
  isIllustrativePreview: boolean;
}

export const mediaAssets: Record<string, MediaAsset> = {
  heroAdventure: {
    id: "hero-adventure",
    src: "/images/hero-adventure.jpg",
    alt: "Outdoor paintball and adventure arena surrounded by trees in Palghar, Maharashtra",
    caption: "Shambhala Adventures outdoor arena in Palghar",
    category: "paintball",
    aspect: "16/9",
    isIllustrativePreview: true,
  },
  paintballArena: {
    id: "paintball-arena",
    src: "/images/paintball-arena.jpg",
    alt: "Players competing in an outdoor paintball arena with wooden bunkers and protective gear",
    caption: "Paintball Arena with wooden bunkers and cover",
    category: "paintball",
    aspect: "4/3",
    isIllustrativePreview: true,
  },
  targetShooting: {
    id: "target-shooting",
    src: "/images/target-shooting.jpg",
    alt: "Supervised outdoor target shooting lane with safety eyewear and paper targets",
    caption: "Supervised outdoor target shooting lane",
    category: "target-shooting",
    aspect: "4/3",
    isIllustrativePreview: true,
  },
  archeryRange: {
    id: "archery-range",
    src: "/images/archery-range.jpg",
    alt: "Archer aiming a recurve bow toward outdoor straw targets with trees in the background",
    caption: "Open-air archery target range",
    category: "archery",
    aspect: "4/3",
    isIllustrativePreview: true,
  },
  cricketPractice: {
    id: "cricket-practice",
    src: "/images/cricket-practice.jpg",
    alt: "Batter practicing inside an outdoor cricket net with an automated bowling machine",
    caption: "Outdoor cricket practice net and bowling machine",
    category: "cricket",
    aspect: "4/3",
    isIllustrativePreview: true,
  },
  cafeGarden: {
    id: "cafe-garden",
    src: "/images/cafe-garden.jpg",
    alt: "Open-air café seating on a green lawn shaded by trees",
    caption: "Café and outdoor garden seating area",
    category: "cafe-garden",
    aspect: "16/9",
    isIllustrativePreview: true,
  },
  groupExperience: {
    id: "group-experience",
    src: "/images/group-experience.jpg",
    alt: "Group of friends outdoors after an adventure session",
    caption: "Weekend group outings at Shambhala Adventures",
    category: "groups",
    aspect: "16/9",
    isIllustrativePreview: true,
  },
  shambhalaGrounds: {
    id: "shambhala-grounds",
    src: "/images/shambhala-grounds.jpg",
    alt: "Green outdoor adventure grounds near Sambala Farms in Palghar, Maharashtra",
    caption: "Grounds near Sambala Farms, Palghar",
    category: "grounds",
    aspect: "16/9",
    isIllustrativePreview: true,
  },
};

export const heroVideoConfig = {
  /** Replace public/videos/hero-adventure.webm with final on-site footage when ready */
  src: "/videos/hero-adventure.webm",
  poster: "/images/hero-adventure.jpg",
  isIllustrativePreview: true,
};

export const galleryCollection: MediaAsset[] = [
  mediaAssets.paintballArena,
  mediaAssets.archeryRange,
  mediaAssets.targetShooting,
  mediaAssets.cricketPractice,
  mediaAssets.cafeGarden,
  mediaAssets.groupExperience,
  mediaAssets.shambhalaGrounds,
  mediaAssets.heroAdventure,
];
