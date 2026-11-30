export interface FAQItem {
  id: string;
  category: "Activities" | "Bookings" | "Groups" | "Location" | "Safety" | "General";
  question: string;
  answer: string;
}

export const faqCategories: FAQItem["category"][] = [
  "General",
  "Activities",
  "Groups",
  "Location",
  "Safety",
  "Bookings",
];

export const allFaqs: FAQItem[] = [
  {
    id: "what-is-shambhala",
    category: "General",
    question: "What is Shambhala Adventures?",
    answer:
      "Shambhala Adventures is an outdoor recreation ground near Shambhala Farms in Palghar, Maharashtra. It brings together four activities (Paintball Arena, Target Shooting, Archery, and a Cricket Practice Machine) along with a Café and Garden seating area.",
  },
  {
    id: "activities-available-phase1",
    category: "Activities",
    question: "What activities are available right now?",
    answer:
      "You can play Paintball, Target Shooting, Archery, and Cricket Practice Machine sessions, and spend downtime in our Café and Garden area.",
  },
  {
    id: "beginners-welcome",
    category: "Activities",
    question: "Can beginners and first-timers join?",
    answer:
      "Yes. All four activities are open to first-timers. Our staff gives an equipment briefing and stays on hand to supervise every round.",
  },
  {
    id: "cafe-and-non-players",
    category: "General",
    question: "Is there seating for people who are not playing?",
    answer:
      "Yes. We have a small café and shaded garden seating area surrounded by trees so family members, friends, and spectators can relax between games.",
  },
  {
    id: "group-outings",
    category: "Groups",
    question: "Can we book for corporate outings, college trips, or birthdays?",
    answer:
      "Yes. We host friends' outings, families, college groups, corporate offsites, and birthday groups. Message us on WhatsApp or use the enquiry form with your group size and preferred date to reserve a slot.",
  },
  {
    id: "location-palghar",
    category: "Location",
    question: "Where is Shambhala Adventures located?",
    answer:
      "We are located near Shambhala Farms in Palghar, Maharashtra, within an easy weekend drive from Palghar, Boisar, Vasai-Virar, Thane, and Mumbai.",
  },
  {
    id: "directions-and-hours",
    category: "Location",
    question: "How do I get exact directions and slot timings?",
    answer:
      "Reach out via WhatsApp on +91 87664 43764 or submit the enquiry form, and our team will share the exact pin, landmark directions, and open slot timings for your date.",
  },
  {
    id: "safety-arrangements",
    category: "Safety",
    question: "What safety gear and supervision do you provide?",
    answer:
      "Every activity runs under staff supervision with mandatory protective gear provided on-site: full-face masks and vests for paintball, safety eyewear for target shooting, arm guards for archery, and batting helmets and pads for cricket.",
  },
  {
    id: "what-to-wear",
    category: "Safety",
    question: "What should visitors wear?",
    answer:
      "Wear comfortable outdoor clothes you can move freely in and closed-toe sports shoes or sneakers.",
  },
  {
    id: "how-to-book",
    category: "Bookings",
    question: "How do I book a visit or check slot availability?",
    answer:
      "Fill out the Plan Your Visit form on the Contact page or message us on WhatsApp with your preferred date, headcount, and activities. We confirm slots directly.",
  },
  {
    id: "pricing-availability",
    category: "Bookings",
    question: "How do activity rates and group packages work?",
    answer:
      "Pricing varies by group size, chosen activities, and number of rounds. Share your headcount and date via WhatsApp or the enquiry form and we will send current rates straight away.",
  },
];
