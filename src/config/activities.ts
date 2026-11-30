import { mediaAssets, type MediaAsset } from "./media";

export interface ActivityFAQ {
  question: string;
  answer: string;
}

export interface ActivityItem {
  id: string;
  slug: "paintball" | "target-shooting" | "archery" | "cricket";
  indexLabel: string;
  name: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: MediaAsset;
  gallery: MediaAsset[];
  /** Phase 1 active vs future Phase 2 expansion architecture */
  phase: 1 | 2;
  highlights: string[];
  whatToExpect: {
    title: string;
    description: string;
  }[];
  equipmentAndFacilities: string[];
  safetyProtocol: string[];
  suitableAudience: string[];
  faqs: ActivityFAQ[];
}

/**
 * Data-driven Phase 1 activity registry.
 * Future Phase 2 attractions can be appended here cleanly when confirmed,
 * automatically generating detail pages, cards, and sitemap entries.
 */
export const phase1Activities: ActivityItem[] = [
  {
    id: "paintball",
    slug: "paintball",
    indexLabel: "01",
    name: "Paintball Arena",
    shortTitle: "Paintball",
    tagline: "Team matches across wooden cover and open ground.",
    summary:
      "Team-based outdoor paintball rounds built for friends, college groups, and corporate outings who want real competition outdoors.",
    seoTitle: "Paintball Arena in Palghar | Shambhala Adventures near Mumbai",
    seoDescription:
      "Play team-based outdoor paintball in Palghar at Shambhala Adventures, near Shambhala Farms. Open for friends, college groups, and corporate outings near Mumbai.",
    heroImage: mediaAssets.paintballArena,
    gallery: [mediaAssets.paintballArena, mediaAssets.heroAdventure, mediaAssets.groupExperience],
    phase: 1,
    highlights: [
      "Team-based matches",
      "Outdoor arena with obstacle cover",
      "Protective gear & briefing included",
      "Built for groups & challenges",
    ],
    whatToExpect: [
      {
        title: "Pre-Game Briefing & Gear Up",
        description:
          "Every group gets a quick safety rundown, protective mask and vest fitting, and marker instructions before entering the arena.",
      },
      {
        title: "Team Strategy & Arena Play",
        description:
          "Split into rival squads, communicate across timber bunkers, and play timed outdoor rounds with your group.",
      },
      {
        title: "Break & Refreshments",
        description:
          "Step out of the arena straight into shaded seating at our Café and Garden to catch your breath with cold drinks.",
      },
    ],
    equipmentAndFacilities: [
      "Paintball markers maintained for recreational arena play",
      "Full-face protective masks and torso vests",
      "Outdoor arena with timber and natural cover",
      "On-ground session marshals and staging zone",
    ],
    safetyProtocol: [
      "Full-face protective masks stay on inside the arena at all times.",
      "Pre-session rules and marker handling briefing led by ground staff.",
      "Supervised boundaries and barrel safety between rounds.",
      "Group sizing and attire tips are shared when confirming your slot.",
    ],
    suitableAudience: [
      "Friends & weekend groups",
      "College & university batches",
      "Corporate team outings",
      "Birthday celebrations",
    ],
    faqs: [
      {
        question: "Do we need prior paintball experience?",
        answer:
          "No prior experience is needed. Our ground marshals explain marker handling, game rules, and safety checks before your match starts.",
      },
      {
        question: "Is protective equipment provided for Paintball?",
        answer:
          "Yes. Masks, vests, and markers are provided on-site for every session. Wear comfortable outdoor clothes and closed-toe shoes.",
      },
      {
        question: "Can we book Paintball in Palghar for a college or corporate group?",
        answer:
          "Yes. We host college groups, friends, and corporate teams visiting from Palghar, Thane, and Mumbai. Send an enquiry with your group size to plan your slot.",
      },
    ],
  },
  {
    id: "target-shooting",
    slug: "target-shooting",
    indexLabel: "02",
    name: "Target Shooting",
    shortTitle: "Target Shooting",
    tagline: "Steady aim in a supervised outdoor lane.",
    summary:
      "Test your focus, breathing, and aim on paper targets in a dedicated, supervised shooting lane.",
    seoTitle: "Target Shooting in Palghar | Shambhala Adventures near Mumbai",
    seoDescription:
      "Try supervised recreational target shooting in Palghar at Shambhala Adventures. Equipped lanes with safety gear for visitors from Mumbai and Thane.",
    heroImage: mediaAssets.targetShooting,
    gallery: [mediaAssets.targetShooting, mediaAssets.shambhalaGrounds],
    phase: 1,
    highlights: [
      "Supervised shooting lane",
      "Safety eyewear provided",
      "Paper target scorecards",
      "Easy for first-timers",
    ],
    whatToExpect: [
      {
        title: "Stance & Sight Alignment",
        description:
          "Range staff show you proper grip, posture, breathing, and sight alignment so beginners feel comfortable right away.",
      },
      {
        title: "Controlled Target Rounds",
        description:
          "Compete on bullseye targets across structured rounds, ideal for friendly score challenges with friends, couples, and family.",
      },
    ],
    equipmentAndFacilities: [
      "Recreational target shooting equipment checked between rounds",
      "Dedicated outdoor shooting lane with backstop",
      "Protective eyewear and range gear",
      "Target sheets to compare scores",
    ],
    safetyProtocol: [
      "Single-direction firing line supervised by trained range staff.",
      "Mandatory safety eyewear and clear range commands.",
      "Equipment stays on the bench between turns.",
      "Participant suitability and timings are confirmed during booking.",
    ],
    suitableAudience: [
      "First-time recreational visitors",
      "Couples & solo guests",
      "Friends competing on scores",
      "Corporate & family groups",
    ],
    faqs: [
      {
        question: "Is Target Shooting supervised?",
        answer:
          "Yes. Every target shooting session runs under active staff supervision with safety eyewear and range guidance.",
      },
      {
        question: "Can beginners try Target Shooting?",
        answer:
          "Yes, it is beginner-friendly. Range staff guide you through stance, grip, and aiming before you shoot.",
      },
    ],
  },
  {
    id: "archery",
    slug: "archery",
    indexLabel: "03",
    name: "Archery",
    shortTitle: "Archery",
    tagline: "Traditional bow-and-arrow practice under open skies.",
    summary:
      "Step onto the outdoor range and learn draw, anchor, and release with traditional bows surrounded by open greenery.",
    seoTitle: "Outdoor Archery near Mumbai & Palghar | Shambhala Adventures",
    seoDescription:
      "Try beginner-friendly outdoor archery in Palghar at Shambhala Adventures. Traditional bow-and-arrow target practice near Shambhala Farms.",
    heroImage: mediaAssets.archeryRange,
    gallery: [mediaAssets.archeryRange, mediaAssets.shambhalaGrounds, mediaAssets.groupExperience],
    phase: 1,
    highlights: [
      "Traditional bow-and-arrow setup",
      "Beginner guidance included",
      "Outdoor straw targets",
      "Great for families & couples",
    ],
    whatToExpect: [
      {
        title: "Introduction to the Bow",
        description:
          "Learn safe nocking, draw technique, and posture before taking your first shots down the range.",
      },
      {
        title: "Target Practice & Friendly Rounds",
        description:
          "Tighten your grouping over target rounds for relaxed solo focus or friendly group scoring.",
      },
    ],
    equipmentAndFacilities: [
      "Recreational bows sized for beginners and casual archers",
      "Target arrows and outdoor straw targets",
      "Protective arm guards and shooting-line markers",
      "Open-air range surrounded by trees",
    ],
    safetyProtocol: [
      "Arrows are only nocked on the shooting line under staff clearance.",
      "Strict retrieval rules with all bows lowered before collecting arrows.",
      "Arm guards and stance checks before shooting begins.",
    ],
    suitableAudience: [
      "Families & multi-age groups",
      "Couples looking for an outdoor activity",
      "First-timers & hobbyists",
      "Team & college outings",
    ],
    faqs: [
      {
        question: "Is Archery suitable for complete beginners?",
        answer:
          "Yes. Our archery range is set up for beginners, with light recreational bows and coaching on stance and release.",
      },
      {
        question: "Can families and couples book Archery together?",
        answer:
          "Yes. Archery works well for families, couples, and mixed-age groups visiting Palghar for the day.",
      },
    ],
  },
  {
    id: "cricket",
    slug: "cricket",
    indexLabel: "04",
    name: "Cricket Practice Machine",
    shortTitle: "Cricket Practice",
    tagline: "Batting sessions against an automated bowling machine.",
    summary:
      "Pad up in the outdoor net and face steady, adjustable deliveries from our cricket bowling machine without needing a full team to bowl.",
    seoTitle: "Cricket Bowling Machine Practice in Palghar | Shambhala Adventures",
    seoDescription:
      "Practice batting with an outdoor cricket bowling machine in Palghar at Shambhala Adventures. Open for friends, cricket fans, and group challenges near Mumbai.",
    heroImage: mediaAssets.cricketPractice,
    gallery: [mediaAssets.cricketPractice, mediaAssets.groupExperience],
    phase: 1,
    highlights: [
      "Automated cricket bowling machine",
      "Enclosed outdoor practice net",
      "Steady line & length",
      "Great for friends & cricket fans",
    ],
    whatToExpect: [
      {
        title: "Pad Up & Set the Pace",
        description:
          "Put on protective batting gear and step to the crease while the machine feeds steady practice balls at your pace.",
      },
      {
        title: "Play Overs With Friends",
        description:
          "Work on timing and footwork or run friendly over-by-over challenges with your group watching from ringside.",
      },
    ],
    equipmentAndFacilities: [
      "Automated cricket bowling machine",
      "Enclosed outdoor practice net and turf strip",
      "Cricket bats and protective batting gear",
      "Shaded viewing area right outside the net",
    ],
    safetyProtocol: [
      "Batting helmet, pads, and gloves are worn inside the net.",
      "Only the active batter stands at the crease while the machine runs.",
      "Staff-supervised ball feeding and net entry.",
    ],
    suitableAudience: [
      "Cricket lovers & weekend players",
      "Friends & college squads",
      "Corporate team challenges",
      "Families who enjoy cricket",
    ],
    faqs: [
      {
        question: "Do I need to bring my own bat or pads for the Cricket Practice Machine?",
        answer:
          "Bats and protective gear are available on-site. Let us know when you enquire if you plan to bring your own kit.",
      },
      {
        question: "Is the Cricket Practice Machine good for casual players too?",
        answer:
          "Yes. Pace can be adjusted for casual batting fun with friends or focused net practice.",
      },
    ],
  },
];

export const cafeGardenData = {
  name: "Café & Garden",
  slug: "cafe-garden",
  tagline: "Slow down between games under shaded trees.",
  summary:
    "Shambhala Adventures pairs active outdoor games with a small café and green garden seating area so groups, families, and non-players have a comfortable spot to relax.",
  heroImage: mediaAssets.cafeGarden,
  gallery: [mediaAssets.cafeGarden, mediaAssets.shambhalaGrounds, mediaAssets.groupExperience],
  highlights: [
    "Small café with snacks & cold drinks",
    "Shaded outdoor garden seating",
    "Surrounded by greenery",
    "Relaxing break spot between games",
  ],
};

export function getActivityBySlug(slug: string): ActivityItem | undefined {
  return phase1Activities.find((activity) => activity.slug === slug);
}
