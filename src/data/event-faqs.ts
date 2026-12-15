import type { Faq } from "./faq";
import { GARDEN_MAX, GAZEBO_MAX, GALLERY_MAX, LAWN_MAX, PAVILION_MAX, TERRACE_MAX } from "./event-guides";

// ─── WEDDINGS ────────────────────────────────────────────────────────────────

export const weddingCostFactors = [
  {
    title: "Your reception package",
    body: "Priced per person, with a 50 guest minimum. There are four levels, from a buffet with beer and wine to plated dinner service with a full spirits bar.",
  },
  {
    title: "A ceremony package",
    body: "Only if you marry here too. There are two, with 50 or 100 chairs, and both come with sound, a technician and an aisle runner.",
  },
  {
    title: "The venue rental fee",
    body: "This is separate from the packages. Ask for it in the same quote so you can see the full total.",
  },
  {
    title: "Service charge and tax",
    body: "A 24% service charge and New York State sales tax are added to all packages.",
  },
  {
    title: "Extras you choose",
    body: "Flowers, live music, lighting, photo booths and dessert stations are optional. So are ceremony extras such as a Prosecco service.",
  },
  {
    title: "Tents and power",
    body: "A Great Lawn wedding needs a tent, flooring and lighting. Additional power is not part of the package price.",
  },
];

export const weddingFaqs: Faq[] = [
  {
    question: "How much does a wedding at Nassau County Museum of Art cost?",
    answer:
      "There is no flat rate. Artistry quotes each wedding on request. Reception packages are priced per person with a 50 guest minimum, the venue rental fee is separate, and a 24% service charge and New York State sales tax are added.",
    link: { label: "Request a quote", href: "/#contact" },
  },
  {
    question: "Can we get married inside the museum?",
    answer: `Yes, the Collection Gallery on the mansion's second floor hosts ceremonies and receptions for up to ${GALLERY_MAX} guests, and the Formal Library seats 40 for dinner. The Tented Pavilion has direct access to the galleries and holds up to ${PAVILION_MAX}.`,
  },
  {
    question: "How many guests can you host for a wedding?",
    answer: `Up to ${LAWN_MAX} on the Great Lawn under a tent, up to ${GARDEN_MAX} in the Formal Garden and up to ${TERRACE_MAX} on each terrace. Reception packages start at 50 guests, and ceremony-only packages have no minimum.`,
  },
  {
    question: "Can the ceremony and the reception both be at Artistry?",
    answer:
      "Yes, you can hold both on the estate. Ceremonies can take place in the Formal Garden, at the Gazebo, on the North Terrace or in the Tented Pavilion, and guests walk from one space to the next.",
  },
  {
    question: "Is there a place for the couple to get ready?",
    answer:
      "The Tented Pavilion floor plan includes a bride and groom suite right beside the room. Ask your coordinator what time you can have it on the day.",
  },
  {
    question: "Where is the wedding venue, and is there parking?",
    answer:
      "Artistry is at One Museum Dr, Roslyn, NY 11576, in Nassau County on Long Island's North Shore. It is about 30 minutes from Manhattan by car, and there is ample free parking on site.",
    link: { label: "Location and directions", href: "/about/location" },
  },
];

// ─── CORPORATE ───────────────────────────────────────────────────────────────

export const corporateRooms = [
  { use: "Board meeting or executive dinner", space: "Formal Library", capacity: "40 seated or 60 standing" },
  { use: "Presentation, training or conference", space: "Collection Gallery", capacity: `80 seated lecture style, up to ${GALLERY_MAX}` },
  { use: "Seated luncheon, awards or gala", space: "Tented Pavilion", capacity: `Up to ${PAVILION_MAX}` },
  { use: "Outdoor cocktails or dinner", space: "East Terrace or North Terrace", capacity: `Up to ${TERRACE_MAX} each` },
  { use: "Small networking reception", space: "Gazebo", capacity: `Up to ${GAZEBO_MAX}` },
  { use: "Retreat or garden reception", space: "Formal Garden", capacity: `200 seated, up to ${GARDEN_MAX}` },
  { use: "Company outing or tented gala", space: "Great Lawn", capacity: `Up to ${LAWN_MAX}` },
];

export const corporateFaqs: Faq[] = [
  {
    question: "Do you have meeting rooms for small groups?",
    answer:
      "Yes, meetings at Artistry start at 10 guests. The Formal Library seats 40, and the Collection Gallery is used for board meetings, presentations and conferences and seats 80 lecture style.",
  },
  {
    question: "Is A/V available for corporate events?",
    answer:
      "A/V can be arranged for every type of corporate event, including presentation tech for meetings and a stage, podium and lighting for awards. Tell us what you plan to show so it can be quoted with the event.",
  },
  {
    question: "Can you cater breakfast or lunch for a meeting?",
    answer:
      "Yes, Tardi's Catering offers breakfast and brunch, plated or buffet luncheons, food stations and cocktail receptions. It is the exclusive caterer at Artistry, so food and room are planned together.",
    link: { label: "About Tardi's Catering", href: "/tardis-catering" },
  },
  {
    question: "Can we hold a company picnic or outdoor team event?",
    answer:
      "Yes, summer BBQs and outdoor outings run from 50 to 300 guests on the estate grounds. They can include custom BBQ stations, lawn games and an open bar.",
  },
  {
    question: "How is a corporate event priced?",
    answer:
      "Each event is quoted on request, based on the headcount, the spaces, the menu and the A/V. The venue rental fee is separate from package pricing, and a 24% service charge and New York State sales tax are added to packages.",
    link: { label: "Request a proposal", href: "/#contact" },
  },
  {
    question: "How far is the venue from Manhattan?",
    answer:
      "About 30 minutes by car. Artistry is off Northern Blvd (Route 25A) in Roslyn, Nassau County, with ample free parking on site.",
    link: { label: "Location and directions", href: "/about/location" },
  },
];

// ─── SOCIAL ──────────────────────────────────────────────────────────────────

export const socialFaqs: Faq[] = [
  {
    question: "Can we host a birthday or anniversary party at Artistry?",
    answer: `Yes, Artistry hosts milestone birthdays, anniversaries and retirement parties. The Formal Library seats 40 for a family dinner, the Collection Gallery holds up to ${GALLERY_MAX} and the Tented Pavilion holds up to ${PAVILION_MAX}.`,
  },
  {
    question: "Can we hold a Communion or Confirmation lunch?",
    answer:
      "Yes, from a small family lunch to a larger reception. You can choose an outdoor setting or a room in the mansion, with a personalized menu and dedicated staff.",
  },
  {
    question: "Is there a minimum number of guests for a private party?",
    answer:
      "Our social packages have a 50 guest minimum. For a smaller group, tell us your headcount and ask for a separate quote.",
  },
  {
    question: "How much does a private party cost?",
    answer:
      "Packages are priced per person and quoted on request. The venue rental fee is separate, and a 24% service charge and New York State sales tax are added.",
    link: { label: "Request a quote", href: "/#contact" },
  },
  {
    question: "Can we bring our own food or caterer?",
    answer:
      "No, Tardi's Catering is the exclusive caterer at Artistry. Vegan, vegetarian, gluten-free and kosher options are available, and the menu is planned with you.",
  },
];
