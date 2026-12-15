import { locations } from "./about";
import type { Faq } from "./faq";

export type GuideSpace = {
  name: string;
  capacity: string;
  body: string;
  image: string;
  alt: string;
};

export type EventGuide = {
  path: string;
  name: string;
  parent: { name: string; path: string };
  metaTitle: string;
  metaDescription: string;
  hero: { title: string; description: string; image: string; alt: string };
  intro: { label: string; title: string; answer: string; body: string[]; image: string; alt: string };
  spaces: { title: string; description: string; items: GuideSpace[] };
  planning: {
    label: string;
    title: string;
    description: string;
    items: { title: string; body: string }[];
  };
  faqs: Faq[];
  related: { label: string; href: string }[];
  cta: { title: string; description: string };
};

// Guest limits come from the venue map data, so one change there updates every page.
function maxGuests(name: string) {
  const space = locations.find((l) => l.name === name);
  if (!space) throw new Error(`Unknown event space: ${name}`);
  return Number(space.capacity.replace(/\D/g, ""));
}

export const PAVILION_MAX = maxGuests("The Tented Pavilion");
export const GARDEN_MAX = maxGuests("The Formal Garden");
export const LAWN_MAX = maxGuests("Great Lawn");
export const GALLERY_MAX = maxGuests("Collection Gallery");
export const TERRACE_MAX = maxGuests("East Terrace");
export const GAZEBO_MAX = maxGuests("Gazebo");

const SPACES = "/media/images/about/location";
const EVENTS = "/media/images/events";

const SOCIAL = { name: "Social Events", path: "/events/social" };
const WEDDINGS = { name: "Weddings", path: "/events/weddings" };
const CORPORATE = { name: "Corporate Events", path: "/events/corporate" };

// ─── SOCIAL ──────────────────────────────────────────────────────────────────

export const mitzvahGuide: EventGuide = {
  path: "/events/social/bar-bat-mitzvah",
  name: "Bar and Bat Mitzvahs",
  parent: SOCIAL,
  metaTitle: "Bar and Bat Mitzvah Venue on Long Island | Artistry",
  metaDescription:
    "Plan a Bar or Bat Mitzvah party at Nassau County Museum of Art in Roslyn, NY. Guest limits by room, kosher-friendly menus, décor, packages and pricing.",
  hero: {
    title: "Bar and Bat Mitzvah Venue on Long Island",
    description: "A museum, a glass-walled party room and a team that plans the day with your family.",
    image: `${EVENTS}/Social Events/IMG_6127.jpg`,
    alt: "Tented Pavilion set with round tables, gold chargers and a planted fountain",
  },
  intro: {
    label: "Bar and Bat Mitzvahs",
    title: "A Mitzvah Party Inside an Art Museum",
    answer: `Artistry is a Bar and Bat Mitzvah venue on Long Island, inside Nassau County Museum of Art in Roslyn, NY. The Tented Pavilion holds up to ${PAVILION_MAX} guests, and a tented party on the Great Lawn can hold up to ${LAWN_MAX}.`,
    body: [
      "The setting can do some of the theme work for you. One family turned theirs into an Art Mitzvah, with paint cans, brushes and a framed welcome sign in the Formal Library.",
      "Our team works with you from the first conversation to the final toast. Custom décor, kosher-friendly menu options and entertainment coordination are all part of the planning.",
    ],
    image: `${EVENTS}/Social Events/IMG_2316.jpg`,
    alt: "Art Mitzvah welcome sign in a gold frame with paint cans and brushes in the Formal Library",
  },
  spaces: {
    title: "Rooms for the Kids, the Adults and the Dance Floor",
    description:
      "The Formal Library has three doors into the Tented Pavilion, so the two rooms work well as a pair.",
    items: [
      {
        name: "Tented Pavilion",
        capacity: `Up to ${PAVILION_MAX} guests`,
        body: "The main party room. It has glass walls, a brick floor, a center fountain and two platforms that suit a head table or a DJ.",
        image: `${EVENTS}/corporate/6.jpg`,
        alt: "Empty Tented Pavilion showing the brick floor, center fountain and draped ceiling",
      },
      {
        name: "Formal Library",
        capacity: "40 seated or 60 standing",
        body: "A wood-paneled room in the mansion. Use it for the adults' cocktail hour, for a kids' lounge, or as the DJ and dance area next to dinner.",
        image: `${SPACES}/Formal Library/3.jpg`,
        alt: "Formal Library with low tables, floor cushions and open doors into the Tented Pavilion",
      },
      {
        name: "Great Lawn",
        capacity: `Up to ${LAWN_MAX} guests`,
        body: "For a long guest list. Our team arranges the tent, the flooring and the lighting, and you get a blank space to build the theme in.",
        image: `${SPACES}/Great Lawn/1.jpg`,
        alt: "Round tables with checked overlays under a large tent on the Great Lawn",
      },
    ],
  },
  planning: {
    label: "Planning",
    title: "What to Settle First",
    description: "These four answers shape the quote, so have a rough version ready when you call.",
    items: [
      {
        title: "Kids and adults, counted apart",
        body: "Give us both numbers. They decide whether one room is enough or whether the kids get a space of their own.",
      },
      {
        title: "Your kosher standard",
        body: "Kosher-friendly menus are available through Tardi's Catering, our exclusive caterer. If you need a particular certification or supervision, say so on the first call so it can be confirmed before you book.",
      },
      {
        title: "The shape of the evening",
        body: "Our social packages run as a 1-hour cocktail reception and a 4-hour reception. Candle lighting, speeches, the hora and dinner all go into those four hours.",
      },
      {
        title: "The theme",
        body: "Décor is custom. Bring photos, colors or just a hobby your child loves, and plan the sign, the tables and the lighting around it.",
      },
    ],
  },
  faqs: [
    {
      question: "How many guests can a Bar or Bat Mitzvah at Artistry have?",
      answer: `The Tented Pavilion holds up to ${PAVILION_MAX} guests and the East Terrace holds up to ${TERRACE_MAX}. For a larger party, a tent on the Great Lawn can hold up to ${LAWN_MAX}. Social packages start at 50 guests.`,
    },
    {
      question: "Is kosher food available for a Bar or Bat Mitzvah?",
      answer:
        "Yes, Tardi's Catering offers kosher-friendly menu options. If your family needs a specific kosher certification or supervision, tell your coordinator on the first call so it can be confirmed before you book.",
      link: { label: "About Tardi's Catering", href: "/tardis-catering" },
    },
    {
      question: "What is included in a Bar or Bat Mitzvah package?",
      answer:
        "Every social package includes a 1-hour cocktail reception with passed hors d'oeuvres, a 4-hour reception, a dinner buffet and dessert, a 5-hour bar for the adults, and tables, chairs, linens, china and glassware. The top package adds plated dinner service.",
      link: { label: "Compare the four social packages", href: "/events/social#packages" },
    },
    {
      question: "Can we bring our own DJ or entertainer?",
      answer:
        "Ask your coordinator before you book anyone. Entertainment coordination is part of what our team handles with families, and Artistry works with an exclusive vendor for event services.",
    },
    {
      question: "How much does a Bar or Bat Mitzvah at Artistry cost?",
      answer:
        "Packages are priced per person and quoted on request. The venue rental fee is separate, and a 24% service charge and New York State sales tax are added. Your guest count, date and package are what we need to quote.",
      link: { label: "Request a quote", href: "/#contact" },
    },
    {
      question: "Can guests see the museum's art during the party?",
      answer:
        "Yes, guests are welcome to view the art on exhibit and walk the grounds during your event. The Tented Pavilion has direct access to the mansion's galleries.",
    },
  ],
  related: [
    { label: "All social events", href: "/events/social" },
    { label: "Sweet 16 parties", href: "/events/social/sweet-16" },
    { label: "See every space on the venue map", href: "/about/site-map" },
  ],
  cta: {
    title: "Plan a Mitzvah at the Museum",
    description: "Send us the date, the two guest counts and the theme if you have one. We will show you the rooms that fit.",
  },
};

export const sweet16Guide: EventGuide = {
  path: "/events/social/sweet-16",
  name: "Sweet 16 Parties",
  parent: SOCIAL,
  metaTitle: "Sweet 16 Venue on Long Island | Artistry, Roslyn NY",
  metaDescription:
    "Host a Sweet 16 at Nassau County Museum of Art in Roslyn, NY. Garden photos, a glass-walled party room, food stations for teenagers and how pricing works.",
  hero: {
    title: "Sweet 16 Venue on Long Island",
    description: "Garden photos first, then dinner and dancing in a glass-walled room next to the mansion.",
    image: `${EVENTS}/Social Events/20230908_152912-edit.jpg`,
    alt: "Tented Pavilion with round tables, colorful flowers, chandeliers and yellow uplighting",
  },
  intro: {
    label: "Sweet 16 Parties",
    title: "Photos, Dinner and Dancing in One Place",
    answer: `Artistry is a Sweet 16 venue on Long Island for groups of 50 and up, inside Nassau County Museum of Art in Roslyn, NY. The Tented Pavilion holds up to ${PAVILION_MAX} guests for dinner and dancing, with gardens outside for photos.`,
    body: [
      "The room changes a lot with light and color. White draping covers the ceiling, so uplighting in one color fills the whole space, and the fountain in the middle can be dressed with flowers to match.",
      "Everyone arrives and leaves from one address, and parking on site is free. That helps when half the guest list is being dropped off.",
    ],
    image: `${EVENTS}/Social Events/IMG_7501.jpg`,
    alt: "Long table with a dark runner, gold chargers and roses under violet lighting",
  },
  spaces: {
    title: "How to Use the Grounds for a Sweet 16",
    description:
      "One room can hold the whole party. Adding a second gives the evening an arrival, and a place to take a break from the music.",
    items: [
      {
        name: "Formal Garden",
        capacity: `Up to ${GARDEN_MAX} guests`,
        body: "Start here for photos. There is a historic trellis, a fountain, and a brick path between tall hedges that works well for a group shot.",
        image: `${SPACES}/Formal Gardens/1.jpg`,
        alt: "Brick path between tall clipped hedges leading to a green arch in the Formal Garden",
      },
      {
        name: "Tented Pavilion",
        capacity: `Up to ${PAVILION_MAX} guests`,
        body: "Dinner, the cake and the main dance floor. Glass walls enclose the room, so the party does not depend on the weather.",
        image: `${EVENTS}/corporate/9.webp`,
        alt: "Tented Pavilion dinner tables under magenta uplighting",
      },
      {
        name: "Formal Library",
        capacity: "40 seated or 60 standing",
        body: "It opens straight into the Pavilion. Set it up as a lounge, a photo area, or a separate DJ and dance room while the adults stay at their tables.",
        image: "/media/images/about/20221106_111631.jpg",
        alt: "Formal Library with red walls, wood paneling and a few small tables",
      },
    ],
  },
  planning: {
    label: "Food and Extras",
    title: "Food Teenagers Will Actually Eat",
    description: "Tardi's Catering builds each menu with the family. These ideas come from its event menus.",
    items: [
      {
        title: "Stations",
        body: "A slider bar with beef, turkey or vegetable. Soft shell tacos with guacamole and salsas. Pasta with a choice of sauces, and a gluten-free pasta.",
      },
      {
        title: "Passed bites",
        body: "Franks in pastry, mini grilled cheese with tomato soup, empanadas, coconut shrimp and vegetable spring rolls.",
      },
      {
        title: "Dessert",
        body: "Dessert is part of every social package. Custom cakes, pastries and dessert bars can be planned with the caterer.",
      },
      {
        title: "Things to do",
        body: "Our weddings page lists add-ons such as photo booths, retro arcade games and popcorn carts. Ask your coordinator which ones are available for a Sweet 16 and what they cost.",
      },
    ],
  },
  faqs: [
    {
      question: "How many guests do you need for a Sweet 16 at Artistry?",
      answer: `Social packages have a 50 guest minimum. The Tented Pavilion holds up to ${PAVILION_MAX}, and the Great Lawn can be tented for a much larger party.`,
    },
    {
      question: "How much does a Sweet 16 at Artistry cost?",
      answer:
        "Packages are priced per person and quoted on request, so the guest count and the package matter most. The venue rental fee, a 24% service charge and New York State sales tax are added. Packages can be adjusted, so tell us the budget you are working with.",
      link: { label: "Request a quote", href: "/#contact" },
    },
    {
      question: "How long does a Sweet 16 last?",
      answer:
        "Our social packages run five hours: a 1-hour cocktail reception, then a 4-hour reception. If you want a different schedule, ask for it when you request a quote.",
    },
    {
      question: "How does the bar work at a Sweet 16?",
      answer:
        "Alcohol is only for guests 21 and over. The listed packages include a 5-hour bar, and packages can be adjusted, so tell us how many adults are coming. Soft drinks and juices are part of the bar service.",
    },
    {
      question: "Can we decorate around a theme?",
      answer:
        "Yes, décor is planned with each family. Past parties in the Pavilion have used balloon walls, neon name signs, floral centerpieces and colored uplighting. Check with your coordinator before booking an outside decorator.",
    },
    {
      question: "Can we take photos in the museum gardens?",
      answer:
        "Yes, the Formal Garden is one of our event spaces and is used for photo shoots. Ask your coordinator to build photo time into the schedule before guests sit down.",
    },
  ],
  related: [
    { label: "Compare the four social packages", href: "/events/social#packages" },
    { label: "Bar and Bat Mitzvahs", href: "/events/social/bar-bat-mitzvah" },
    { label: "Parking and directions", href: "/about/location" },
  ],
  cta: {
    title: "Start Planning a Sweet 16",
    description: "Tell us the guest count, a couple of dates and the colors. We will set up a visit so you can see the room.",
  },
};

export const showerGuide: EventGuide = {
  path: "/events/social/bridal-baby-showers",
  name: "Bridal and Baby Showers",
  parent: SOCIAL,
  metaTitle: "Bridal and Baby Shower Venue on Long Island | Artistry",
  metaDescription:
    "A museum setting for bridal and baby showers in Roslyn, NY. Rooms for 40 to 100 guests, brunch and buffet menus, terraces, and how to book a small shower.",
  hero: {
    title: "Bridal and Baby Shower Venue on Long Island",
    description: "Small rooms, garden terraces and a brunch menu made for your guest list.",
    image: `${EVENTS}/Social Events/H-23.jpg`,
    alt: "White tables with gold chargers, pink rose centerpieces and a fountain in the Tented Pavilion",
  },
  intro: {
    label: "Bridal and Baby Showers",
    title: "A Shower With Art on the Walls",
    answer: `Artistry is a bridal and baby shower venue on Long Island, inside Nassau County Museum of Art in Roslyn, NY. The Formal Library seats 40, the Gazebo holds up to ${GAZEBO_MAX} and the Collection Gallery holds up to ${GALLERY_MAX}.`,
    body: [
      "These rooms have character of their own, so they need less decorating than a plain party hall. The Library has wood paneling and red walls. The Gallery is bright, with framed art on every side.",
      "Food comes from Tardi's Catering, which does casual brunches and light bites as well as buffets and plated lunches.",
    ],
    image: `${EVENTS}/Social Events/H-25.jpg`,
    alt: "Table set with gold chargers and tall pink rose and baby's breath centerpieces",
  },
  spaces: {
    title: "Pick the Room by the Size of the List",
    description: "A shower feels better in a room that is nearly full. Start with your real number and work up from there.",
    items: [
      {
        name: "Formal Library",
        capacity: "40 seated or 60 standing",
        body: "The best fit for close family and friends. There is a fireplace, and space for a buffet along one wall.",
        image: `${SPACES}/Formal Library/2.jpg`,
        alt: "Buffet of fruit, bread and cheese on a white table in the Formal Library",
      },
      {
        name: "Collection Gallery",
        capacity: `Up to ${GALLERY_MAX} guests`,
        body: "A light second-floor gallery for a larger group. The venue has elevator access, which helps grandparents and the guest of honor.",
        image: `${SPACES}/Collection Gallery/1.jpg`,
        alt: "Empty Collection Gallery with cream walls, framed paintings and track lighting",
      },
      {
        name: "East Terrace",
        capacity: `Up to ${TERRACE_MAX} guests`,
        body: "Round tables on the grass beside the mansion, with a view of the pond. A good choice for a spring or summer afternoon.",
        image: `${SPACES}/East Terrace/3.jpg`,
        alt: "Round tables with white linens on the East Terrace beside the brick mansion",
      },
    ],
  },
  planning: {
    label: "Good to Know",
    title: "Booking a Smaller Daytime Party",
    description:
      "Our published packages are five-hour receptions. Showers are often smaller and shorter, so here is how to ask for what you need.",
    items: [
      {
        title: "If you have 50 guests or more",
        body: "The four social packages apply as they are. Package One, with a buffet and a beer and wine bar, is the simplest place to start.",
      },
      {
        title: "If you have fewer than 50",
        body: "The rooms fit, but the published packages start at 50 guests. Send us your number and ask for a separate quote.",
      },
      {
        title: "If you want brunch, not dinner",
        body: "Say so early. The caterer plans each menu with the client, so ask for brunch, light bites or a plated lunch in place of the dinner buffet.",
      },
      {
        title: "If some guests have dietary needs",
        body: "Vegan, vegetarian, gluten-free and kosher options are available. Send the list with your headcount so nothing is left to the day.",
      },
    ],
  },
  faqs: [
    {
      question: "Can you host a bridal shower for fewer than 50 guests?",
      answer: `The rooms suit it: the Formal Library seats 40 and the Gazebo holds up to ${GAZEBO_MAX}. Our published packages have a 50 guest minimum, so ask the team for a separate quote for a smaller shower.`,
      link: { label: "Ask for a quote", href: "/#contact" },
    },
    {
      question: "Do you serve brunch for showers?",
      answer:
        "Yes, Tardi's Catering offers casual brunches and light bites for private events, along with buffets, food stations and plated meals. The menu is built with you.",
      link: { label: "About Tardi's Catering", href: "/tardis-catering" },
    },
    {
      question: "Can a baby shower be held outdoors?",
      answer: `Yes, the East Terrace, the North Terrace and the Gazebo all work for a daytime party. The Gazebo has a roof and open sides, and holds up to ${GAZEBO_MAX} guests.`,
    },
    {
      question: "How much does a shower at Artistry cost?",
      answer:
        "Packages are priced per person and quoted on request. The venue rental fee is separate, and a 24% service charge and New York State sales tax are added. Tell us the headcount, the hours and whether you want a bar.",
    },
    {
      question: "Is the venue accessible for older guests?",
      answer:
        "Yes, Artistry is wheelchair accessible with elevator access, and there is ample free parking on site. Share any access needs with your coordinator in advance.",
    },
  ],
  related: [
    { label: "All social events", href: "/events/social" },
    { label: "Small weddings", href: "/events/weddings/small-weddings" },
    { label: "See every space on the venue map", href: "/about/site-map" },
  ],
  cta: {
    title: "Tell Us About the Shower",
    description: "The headcount, the date and the time of day are enough to begin.",
  },
};

// ─── WEDDINGS ────────────────────────────────────────────────────────────────

export const smallWeddingGuide: EventGuide = {
  path: "/events/weddings/small-weddings",
  name: "Small and Micro Weddings",
  parent: WEDDINGS,
  metaTitle: "Small and Micro Wedding Venue on Long Island | Artistry",
  metaDescription:
    "Small wedding spaces at Nassau County Museum of Art in Roslyn, NY: a library for 40, a gazebo for 50, a gallery for 100, and ceremonies with no minimum.",
  hero: {
    title: "Small Wedding Venue on Long Island",
    description: "Intimate rooms in a museum mansion, for micro weddings and guest lists of up to 100.",
    image: `${SPACES}/Collection Gallery/3.jpg`,
    alt: "White chairs in rows with lanterns along the aisle in the Collection Gallery",
  },
  intro: {
    label: "Intimate and Micro Weddings",
    title: "Three Spaces for a Short Guest List",
    answer: `Artistry has three spaces for a small wedding on Long Island. The Formal Library seats 40 for dinner, the Gazebo holds up to ${GAZEBO_MAX} and the Collection Gallery holds up to ${GALLERY_MAX}. Ceremony-only packages have no minimum guest count.`,
    body: [
      "A micro wedding can get lost in a ballroom. Here the small spaces are the interesting ones: a paneled library from the Frick estate, an art gallery upstairs, and an open-air brick gazebo.",
      "You also get the same grounds a large wedding gets. The Formal Garden, with its trellis and fountain, can be your ceremony or your photo hour.",
    ],
    image: `${EVENTS}/Social Events/H-24.jpg`,
    alt: "White tables and chairs with pink flowers around the fountain in the Tented Pavilion",
  },
  spaces: {
    title: "Where a Small Wedding Fits",
    description: "Each of these works alone, or you can pair one for the ceremony with one for dinner.",
    items: [
      {
        name: "Formal Library",
        capacity: "40 seated or 60 standing",
        body: "For a dinner where everyone can hear the toasts. It has a fireplace, a parquet floor and doors that open to the Tented Pavilion.",
        image: "/media/images/about/20221106_111631.jpg",
        alt: "Formal Library with parquet floor, red walls and small tables with white linens",
      },
      {
        name: "Gazebo",
        capacity: `Up to ${GAZEBO_MAX} guests`,
        body: "An open-air ceremony with a roof overhead. Brick arches look out over the grounds, and there is space afterward for a toast.",
        image: `${EVENTS}/wedding/location/Gazebo/4.jpg`,
        alt: "Bread, fruit and cheese display beside a brick arch at the Gazebo, with the lawn behind",
      },
      {
        name: "Collection Gallery",
        capacity: `Up to ${GALLERY_MAX} guests`,
        body: "An indoor ceremony or dinner surrounded by art, on the mansion's second floor. It seats 80 in rows facing the front.",
        image: `${SPACES}/Collection Gallery/4.jpg`,
        alt: "Gallery doorway framed by two topiary trees, looking down a bright hallway",
      },
    ],
  },
  planning: {
    label: "By Guest Count",
    title: "A Plan for Your Number",
    description: "Use these as a starting point. Every package can be adjusted.",
    items: [
      {
        title: "Up to 40 guests",
        body: "Marry at the trellis in the Formal Garden or in the Gazebo, then sit down to dinner in the Formal Library. This is below the reception package minimum, so ask for a custom quote.",
      },
      {
        title: "40 to 50 guests",
        body: "The smaller ceremony package fits well, since it comes with 50 chairs. Hold dinner in the Collection Gallery so there is room to move between tables.",
      },
      {
        title: "50 to 100 guests",
        body: "You meet the 50 guest minimum, so all four reception packages are open to you. Use the Collection Gallery, or take the Tented Pavilion if you want a larger dance floor.",
      },
      {
        title: "Ceremony only",
        body: "The one-hour ceremony package covers chairs, a two-speaker sound system, an audio technician, a wireless microphone and an aisle runner. Prosecco service, floral urns, a guitarist, a pianist or a harp, cello and violin trio can be added.",
      },
    ],
  },
  faqs: [
    {
      question: "What is the minimum guest count for a wedding at Artistry?",
      answer:
        "Ceremony-only packages have no minimum. Reception packages have a 50 guest minimum. If your list is shorter and you want dinner too, ask the team for a custom quote.",
      link: { label: "Ask about your date", href: "/#contact" },
    },
    {
      question: "Do you offer all-inclusive small wedding packages?",
      answer:
        "Reception packages cover the food, a 5-hour bar, tables, chairs, linens, china, glassware and the labor to set up and break down. They do not cover the venue rental fee, a 24% service charge or New York State sales tax, so add those when you compare venues.",
      link: { label: "See the reception packages", href: "/events/weddings#packages" },
    },
    {
      question: "Can we have a small wedding indoors?",
      answer: `Yes, the Formal Library and the Collection Gallery are both inside the mansion. The Library seats 40 for dinner and the Gallery holds up to ${GALLERY_MAX}.`,
    },
    {
      question: "Which space is best for a wedding of 50 guests?",
      answer: `The Gazebo holds up to ${GAZEBO_MAX} for the ceremony, and the Collection Gallery gives 50 guests comfortable room for dinner. Both are on the same estate, so no one has to drive between them.`,
    },
    {
      question: "Can a small wedding still use the Formal Garden?",
      answer:
        "Yes, the garden is not only for large weddings. The historic trellis gives a small group a clear place to stand, and the same garden works for photos.",
      link: { label: "Outdoor and garden weddings", href: "/events/weddings/outdoor-garden-weddings" },
    },
  ],
  related: [
    { label: "All weddings at Artistry", href: "/events/weddings" },
    { label: "How wedding pricing works", href: "/events/weddings#cost" },
    { label: "Outdoor and garden weddings", href: "/events/weddings/outdoor-garden-weddings" },
  ],
  cta: {
    title: "Plan a Small Wedding",
    description: "Come and stand in the rooms. It is the fastest way to know which one is yours.",
  },
};

export const outdoorWeddingGuide: EventGuide = {
  path: "/events/weddings/outdoor-garden-weddings",
  name: "Outdoor and Garden Weddings",
  parent: WEDDINGS,
  metaTitle: "Outdoor and Garden Wedding Venue Long Island | Artistry",
  metaDescription:
    "Garden ceremonies and tented receptions at Nassau County Museum of Art in Roslyn, NY. Five outdoor spaces, guest limits, rain plans and what a tent adds.",
  hero: {
    title: "Outdoor and Garden Wedding Venue on Long Island",
    description: `A formal English garden, two terraces, a gazebo and a lawn for up to ${LAWN_MAX} guests.`,
    image: `${SPACES}/Formal Gardens/2.jpg`,
    alt: "Formal Garden from above, with patterned hedges, long lawns and the trellis at the far end",
  },
  intro: {
    label: "Garden Ceremonies",
    title: "Marry at the Trellis, Dine on the Grounds",
    answer: `Artistry is an outdoor and garden wedding venue on Long Island with five open-air spaces at Nassau County Museum of Art in Roslyn, NY. The Formal Garden holds up to ${GARDEN_MAX} guests, and the Great Lawn holds up to ${LAWN_MAX} under a tent.`,
    body: [
      "Low hedges and brick paths lead through the Formal Garden to a tall historic trellis. It frames the ceremony without much added to it.",
      "Guests can walk from the ceremony to cocktails on a terrace and on to dinner. Nobody needs a shuttle, and the sculpture on the grounds gives them something to look at on the way.",
    ],
    image: `${EVENTS}/wedding/7.webp`,
    alt: "Bride walking up the garden aisle toward guests and the green trellis",
  },
  spaces: {
    title: "Four Places to Be Outside",
    description: `The fifth is the Gazebo, an open-air brick structure with a roof, for ceremonies of up to ${GAZEBO_MAX}.`,
    items: [
      {
        name: "Formal Garden",
        capacity: `Up to ${GARDEN_MAX} guests`,
        body: "Ceremonies, cocktails or dinner al fresco. It seats 200, and the layout is flexible.",
        image: `${EVENTS}/wedding/37.webp`,
        alt: "Bride and companion crossing the Formal Garden lawn toward the fountain",
      },
      {
        name: "North Terrace",
        capacity: `Up to ${TERRACE_MAX} guests`,
        body: "Grass beside the mansion's brick arches, with sculpture on the lawn. It suits a ceremony or a cocktail hour.",
        image: `${SPACES}/North Terrace/3.jpg`,
        alt: "Tables on the North Terrace lawn next to a black sculpture and brick arches",
      },
      {
        name: "East Terrace",
        capacity: `Up to ${TERRACE_MAX} guests`,
        body: "Open-air cocktails or dinner next to the mansion, with views of the pond and part of the sculpture collection.",
        image: `${SPACES}/East Terrace/3.jpg`,
        alt: "Round dinner tables with gold chairs on the East Terrace in afternoon sun",
      },
      {
        name: "Great Lawn",
        capacity: `Up to ${LAWN_MAX} guests`,
        body: "The place for a tent wedding. Our team arranges the tent, the flooring and the lighting.",
        image: `${SPACES}/Great Lawn/2.JPG`,
        alt: "Aerial view of a large white tent on the Great Lawn with the museum mansion behind",
      },
    ],
  },
  planning: {
    label: "Weather and Budget",
    title: "Plan for Rain Before You Plan the Flowers",
    description: "An outdoor wedding needs a covered plan from the first meeting. These are the points to settle.",
    items: [
      {
        title: `Up to ${PAVILION_MAX} guests`,
        body: "The Tented Pavilion is enclosed by glass walls and still looks onto the lawns. Ask your coordinator about holding it as your covered space when you book.",
      },
      {
        title: `More than ${PAVILION_MAX} guests`,
        body: "Plan the Great Lawn tent from the start. It is much easier than trying to add one in the last week.",
      },
      {
        title: "What a tent adds",
        body: "Tenting, flooring and lighting are arranged for each event and quoted with it. Package prices also leave out additional power, so ask about it for any outdoor dinner.",
      },
      {
        title: "Sound outside",
        body: "Both ceremony packages include a two-speaker system, an audio technician and a wireless microphone, so guests in the back row can hear the vows.",
      },
    ],
  },
  faqs: [
    {
      question: "How many guests can an outdoor wedding at Artistry have?",
      answer: `Up to ${LAWN_MAX} on the Great Lawn with a tent, up to ${GARDEN_MAX} in the Formal Garden, and up to ${TERRACE_MAX} on each terrace. The Gazebo holds up to ${GAZEBO_MAX}.`,
    },
    {
      question: "What happens if it rains on our garden wedding?",
      answer: `Agree on a covered space with your coordinator when you book, and move there if the weather turns. The Tented Pavilion is enclosed and holds up to ${PAVILION_MAX} guests. Larger weddings should plan a tent on the Great Lawn from the start.`,
    },
    {
      question: "Are chairs and sound included for an outdoor ceremony?",
      answer:
        "Yes, the ceremony packages include 50 or 100 white folding chairs, a two-speaker sound system, an audio technician, a wireless microphone with stand and an aisle runner. Ceremony packages have no minimum guest count.",
      link: { label: "Ceremony packages", href: "/events/weddings#packages" },
    },
    {
      question: "Can the reception be outdoors too?",
      answer:
        "Yes, the East Terrace, the North Terrace, the Formal Garden and the Great Lawn can all be set for dinner. Reception packages have a 50 guest minimum.",
    },
    {
      question: "Does an outdoor wedding cost more?",
      answer:
        "It can. Additional power is not part of the package price, and a lawn wedding also needs a tent, flooring and lighting. Ask for an outdoor and an indoor version when you request a quote.",
      link: { label: "How wedding pricing works", href: "/events/weddings#cost" },
    },
  ],
  related: [
    { label: "All weddings at Artistry", href: "/events/weddings" },
    { label: "Small and micro weddings", href: "/events/weddings/small-weddings" },
    { label: "Floor plans and venue map", href: "/about/site-map" },
  ],
  cta: {
    title: "Walk the Gardens With Us",
    description: "Visit at the time of day you plan to marry, so you can see where the light falls.",
  },
};

// ─── CORPORATE ───────────────────────────────────────────────────────────────

export const holidayPartyGuide: EventGuide = {
  path: "/events/corporate/holiday-parties",
  name: "Holiday Parties",
  parent: CORPORATE,
  metaTitle: "Holiday Party Venue on Long Island | Artistry, Roslyn NY",
  metaDescription:
    "Company holiday parties at Nassau County Museum of Art in Roslyn, NY. A library for 40, a gallery for 100, a glass-walled pavilion and free parking.",
  hero: {
    title: "Holiday Party Venue on Long Island",
    description: "Company dinners and cocktail parties at a museum mansion, just off Northern Boulevard.",
    image: "/media/images/about/IMG_9958.jpg",
    alt: "Tented Pavilion set for dinner with string lights and chandeliers in the evening",
  },
  intro: {
    label: "Company Holiday Parties",
    title: "From a Team Dinner to the Whole Company",
    answer: `Artistry is a holiday party venue on Long Island, inside Nassau County Museum of Art in Roslyn, NY. A small office can take the Formal Library for 40 seated or 60 standing, and the Tented Pavilion holds up to ${PAVILION_MAX}.`,
    body: [
      "A museum gives people something to talk about besides work. Guests can look at the art on exhibit, then settle in for dinner or drinks.",
      "Getting here is simple for a team that drives. The venue is off Northern Boulevard (Route 25A), about 30 minutes from Manhattan, with free parking on site.",
    ],
    image: `${EVENTS}/corporate/8.webp`,
    alt: "Art deco themed company gala table with gold chargers, feathers and printed programs",
  },
  spaces: {
    title: "Choose a Room by Headcount",
    description:
      "These three are the spaces to look at first in December. Two are rooms in the mansion, and the third connects to it.",
    items: [
      {
        name: "Formal Library",
        capacity: "40 seated or 60 standing",
        body: "The small office party. Dark wood, a fireplace and red walls already look right for December, so you can skip most of the decorating.",
        image: `${SPACES}/Formal Library/2.jpg`,
        alt: "Buffet table with bread, fruit and cheese in front of red walls in the Formal Library",
      },
      {
        name: "Collection Gallery",
        capacity: `Up to ${GALLERY_MAX} guests`,
        body: "A department party with art on every wall. It also seats 80 in rows if you want a short year-end presentation first.",
        image: `${SPACES}/Collection Gallery/1.jpg`,
        alt: "Collection Gallery with framed paintings, cream walls and an open floor",
      },
      {
        name: "Tented Pavilion",
        capacity: `Up to ${PAVILION_MAX} guests`,
        body: "The full party: round tables or cocktail tables, a bar, music and colored uplighting on a draped white ceiling.",
        image: `${EVENTS}/corporate/2.jpg`,
        alt: "Tented Pavilion with black cocktail tables, lounge seating and a bar",
      },
    ],
  },
  planning: {
    label: "Formats",
    title: "Four Ways to Run It",
    description: "Decide the format before the menu. It changes how many people fit and how long they stay.",
    items: [
      {
        title: "Cocktail party",
        body: "Passed hors d'oeuvres, a custom bar and lounge furniture. People mix more, and it is the easiest format if guests arrive at different times.",
      },
      {
        title: "Seated dinner",
        body: "Our corporate dinners start at 10 guests, with a custom prix-fixe menu. It suits a leadership team, a client dinner or an awards evening.",
      },
      {
        title: "Holiday lunch",
        body: "A daytime option that does not ask anyone to give up an evening. The Library seats 40 for a luncheon, and buffets or food stations can be planned for larger rooms.",
      },
      {
        title: "Awards and a thank you",
        body: "Add a podium, a microphone and screens to any of the above. A/V and lighting can be arranged with the event.",
      },
    ],
  },
  faqs: [
    {
      question: "Do you host small office holiday parties?",
      answer:
        "Yes, corporate dinners at Artistry start at 10 guests. The Formal Library seats 40 for dinner or holds 60 standing, which suits a small office or a single department.",
    },
    {
      question: "How many people can come to a holiday party at Artistry?",
      answer: `The Tented Pavilion holds up to ${PAVILION_MAX} guests and the Collection Gallery holds up to ${GALLERY_MAX}. For a bigger company, ask about combining spaces or adding a tent on the Great Lawn.`,
      link: { label: "Ask about your headcount", href: "/#contact" },
    },
    {
      question: "What food and drinks can we have?",
      answer:
        "Tardi's Catering is the exclusive caterer and plans each menu with you. Choose passed hors d'oeuvres, food stations, a buffet or a plated dinner. Vegan, vegetarian, gluten-free and kosher options are available, and the bar can be beer and wine or full spirits.",
      link: { label: "About Tardi's Catering", href: "/tardis-catering" },
    },
    {
      question: "What does a company holiday party cost?",
      answer:
        "Each event is quoted on request, based on the headcount, the room, the menu and the bar. The venue rental fee is separate, and a 24% service charge and New York State sales tax are added to packages.",
    },
    {
      question: "What should we have ready when we ask about a date?",
      answer:
        "Have your headcount, a first-choice date and one or two backup dates. The inquiry form has a field for extra dates, so list every evening or lunchtime that could work.",
    },
  ],
  related: [
    { label: "All corporate events", href: "/events/corporate" },
    { label: "Parking and directions", href: "/about/location" },
    { label: "Floor plans and venue map", href: "/about/site-map" },
  ],
  cta: {
    title: "Find a Date for Your Team",
    description: "Send the headcount and a few dates. We will tell you which rooms are open.",
  },
};
