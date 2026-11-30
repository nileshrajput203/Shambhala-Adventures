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
    alt: "Green outdoor adventure grounds near Shambhala Farms in Palghar, Maharashtra",
    caption: "Grounds near Shambhala Farms, Palghar",
    category: "grounds",
    aspect: "16/9",
    isIllustrativePreview: true,
  },
};

export const heroVideoConfig = {
  /** Official Shambhala Adventures homepage hero video */
  src: "/videos/hero-adventure.mp4",
  poster: "/images/hero-adventure.jpg",
  isIllustrativePreview: false,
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

export interface ReelItem {
  id: string;
  title: string;
  tag: string;
  caption: string;
  poster: string;
  alt: string;
  /** Optional vertical 9:16 video path in /public/videos/ */
  videoSrc?: string;
  href: string;
}

export const reelsCollection: ReelItem[] = [
  {
    id: "reel-paintball",
    title: "Paintball Bunker Clash",
    tag: "Paintball",
    caption: "Fast 5v5 tactical matches through wooden bunkers.",
    poster: mediaAssets.paintballArena.src,
    alt: mediaAssets.paintballArena.alt,
    href: "/adventures/paintball",
  },
  {
    id: "reel-archery",
    title: "Open-Air Archery",
    tag: "Archery",
    caption: "Draw, aim, and release under the Palghar tree canopy.",
    poster: mediaAssets.archeryRange.src,
    alt: mediaAssets.archeryRange.alt,
    href: "/adventures/archery",
  },
  {
    id: "reel-grounds",
    title: "Inside Shambhala",
    tag: "Palghar Grounds",
    caption: "A full-day outdoor escape just near Shambhala Farms.",
    poster: mediaAssets.heroAdventure.src,
    alt: mediaAssets.heroAdventure.alt,
    videoSrc: heroVideoConfig.src,
    href: "/experiences",
  },
  {
    id: "reel-target",
    title: "Precision Target Lane",
    tag: "Target Shooting",
    caption: "Supervised range sessions built for steady focus.",
    poster: mediaAssets.targetShooting.src,
    alt: mediaAssets.targetShooting.alt,
    href: "/adventures/target-shooting",
  },
  {
    id: "reel-cricket",
    title: "Bowling Machine Overs",
    tag: "Cricket Net",
    caption: "Dial up the pace and face consistent deliveries.",
    poster: mediaAssets.cricketPractice.src,
    alt: mediaAssets.cricketPractice.alt,
    href: "/adventures/cricket-practice",
  },
  {
    id: "reel-groups",
    title: "Squads & Weekend Trips",
    tag: "Group Outing",
    caption: "Friends, college crews, and office teams off their phones.",
    poster: mediaAssets.groupExperience.src,
    alt: mediaAssets.groupExperience.alt,
    href: "/experiences",
  },
  {
    id: "reel-cafe",
    title: "Cool Off in the Garden",
    tag: "Café & Garden",
    caption: "Shaded lawn seating and cold drinks between rounds.",
    poster: mediaAssets.cafeGarden.src,
    alt: mediaAssets.cafeGarden.alt,
    href: "/cafe-garden",
  },
];
