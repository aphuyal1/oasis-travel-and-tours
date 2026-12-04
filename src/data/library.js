export const company = {
  name: "Oasis Holidays Travels & Tours Pvt. Ltd.",
  short: "Oasis",
  city: "Kathmandu",
  country: "Nepal",
  email: "hello@oasistravelandtours.com",
  desk: "Kathmandu ticketing desk",
  address: "Naxal-01, Kathmandu, Nepal",
  hours: "Sunday–Friday, 9:30–6:00 NPT",
  tagline: "Your trusted partner for memorable travel experiences",
};

export const aboutContent = {
  tagline: company.tagline,
  story: [
    "Oasis Holidays Travels & Tours Pvt. Ltd. is a trusted travel and tourism company based in Naxal-01, Kathmandu, Nepal. We deliver reliable services, personalized solutions, and professional expertise for individuals, families, corporate clients, and international travelers.",
    "Every journey should feel comfortable, seamless, and memorable — whether it is a short domestic trip or a long international itinerary. Our mission is to make travel easier and more enjoyable with clear planning, transparent communication, and a customer-first desk.",
  ],
  services: [
    { title: "Domestic air ticketing", text: "Convenient flight bookings across Nepal." },
    { title: "International air ticketing", text: "Competitive worldwide airfare with clear fare rules." },
    { title: "Domestic holiday packages", text: "Custom trips across Nepal’s destinations." },
    { title: "International holiday packages", text: "Leisure, family, and group tours abroad." },
    { title: "Visa assistance", text: "Guidance and documentation support for international visas." },
    { title: "Hotel reservations", text: "Comfortable stays through to luxury rooms worldwide." },
    { title: "Trekking & tour packages", text: "Nepal’s nature, culture, and adventure — paced properly." },
    { title: "Vehicle rental", text: "Transport for individuals, families, and corporate groups with Sajilo Rental." },
    { title: "Corporate & group travel", text: "Business travel, delegations, and group movements." },
  ],
  why: [
    "Professional, customer-focused service",
    "Personalized travel planning",
    "Reliable domestic and international ticketing",
    "Competitive packages and hotel rates",
    "Dedicated visa documentation support",
    "Efficient corporate and group travel management",
    "Transparency, trust, and clear communication",
  ],
  vision:
    "To become a preferred travel management company in Nepal by delivering outstanding experiences, lasting relationships, and high professional standards.",
  mission:
    "To provide comprehensive, reliable, and value-driven travel services that make every journey convenient, comfortable, and memorable.",
  closing:
    "We do more than arrange trips — we create experiences and turn travel plans into journeys you can trust. Family holiday, international vacation, business trip, or group tour: the Oasis desk is ready to make the arrangements smooth and worry-free.",
};

export const siteDefaults = {
  key: "main",
  company_name: company.name,
  short_name: company.short,
  logo_url: "/logo.jpg",
  city: company.city,
  country: company.country,
  email: company.email,
  phone: "",
  address: company.address,
  hours: company.hours,
  hero_eyebrow: "Naxal · Kathmandu · Nepal",
  hero_title: "Book *international* and *Nepal* flights first.",
  hero_lede:
    "Ask the Kathmandu desk for worldwide tickets, or search domestic flights across Nepal and pay by bank QR. Add a Sajilo Rental car or a tour package whenever the trip needs it.",
  hero_image_url: "/places/hero.jpg",
  ticket_card_title: "Flights first.",
  ticket_card_text: "Worldwide quotes from the desk. Nepal domestic fares with easy QR payment.",
  footer_blurb:
    "Oasis Holidays Travels & Tours Pvt. Ltd. — your trusted partner in Naxal, Kathmandu for domestic and international ticketing, holiday packages, visas, hotels, trekking, and vehicle rental.",
  about_intro: aboutContent.story.join(" "),
  facebook_url: "",
  instagram_url: "",
  tiktok_url: "",
  google_reviews_url: "",
  google_maps_embed_url: "",
  reviews_heading: "What travelers say",
  reviews_intro:
    "Reviews from travelers who booked tickets, packages, and trips through the Kathmandu desk.",
  published: true,
};

export const starterGoogleReviews = [
  {
    author_name: "Priya Sharma",
    rating: 5,
    review_text:
      "Clear ticket options from Kathmandu and a trek plan that did not rush the altitude days. The desk answered every message before we flew.",
    review_date: "October 2025",
    sort_order: 1,
    published: true,
  },
  {
    author_name: "Daniel Reed",
    rating: 5,
    review_text:
      "Booked Bangkok and Dubai through Oasis. Hotels matched the flight times, and the fare rules were explained before payment.",
    review_date: "January 2026",
    sort_order: 2,
    published: true,
  },
  {
    author_name: "Anisha Thapa",
    rating: 5,
    review_text:
      "Family trip to Pokhara and Chitwan. Guides were gentle with the children and the office never left us guessing about the next transfer.",
    review_date: "November 2025",
    sort_order: 3,
    published: true,
  },
];

export const starterReviewVideos = [];

export const leaders = [
  {
    full_name: "Aarav Adhikari",
    role: "Founder",
    photo_url: "/team/founder.jpg",
    sort_order: 1,
    published: true,
    bio: "Aarav started Oasis after years of sending friends and families out of Tribhuvan with tickets that actually matched the trip they meant to take. He still reviews the harder Himalayan itineraries himself, and he believes a good journey leaves room for tea, weather, and the unexpected monastery around the bend.",
  },
  {
    full_name: "Sita Maharjan",
    role: "Chief Executive Officer",
    photo_url: "/team/ceo.jpg",
    sort_order: 2,
    published: true,
    bio: "Sita runs the Kathmandu desk and the partner network that carries Oasis guests into Thailand, Malaysia, Singapore, and Dubai. She came up through airline reservations and still treats a fare quote as a promise: clear rules, honest timing, and a person who answers when a connection slips.",
  },
];

const line = (items) => items.join("\n");

export const journeys = [
  {
    title: "Everest Base Camp",
    slug: "everest-base-camp",
    region: "nepal",
    place: "Khumbu",
    country: "Nepal",
    days: 14,
    season: "March–May and October–November",
    price_from: 1450,
    currency: "USD",
    featured: true,
    published: true,
    image_url: "/places/everest.jpg",
    summary: "A measured walk into the Khumbu, with acclimatization days built in and lodges chosen for warmth rather than haste.",
    story: "The trail begins with a flight to Lukla and a slower first valley than most brochures admit. We keep the walking days short enough that the altitude has time to become familiar, and we leave a spare day in Namche so weather, or simply the view of Ama Dablam, can change the plan without breaking it.\n\nTea-house nights, a local Sherpa crew, and permits are arranged before you leave Kathmandu. International flights are quoted separately by the ticketing desk, including the Kathmandu–Lukla sector when you want it on the same itinerary.",
    highlights: line([
      "Lukla flight and the classic Khumbu trail",
      "Acclimatization in Namche Bazaar",
      "Kala Patthar viewpoint, weather allowing",
      "Sherpa guide, porter support, and tea-house plan",
    ]),
    includes: line([
      "Kathmandu hotel night before and after the trek",
      "Domestic flights or a surface option when weather closes Lukla",
      "TIMS, Sagarmatha permit, guide, and porter",
      "Breakfasts on the trail and a Kathmandu briefing",
    ]),
  },
  {
    title: "Annapurna Sanctuary",
    slug: "annapurna-sanctuary",
    region: "nepal",
    place: "Annapurna",
    country: "Nepal",
    days: 12,
    season: "October–December and March–April",
    price_from: 1180,
    currency: "USD",
    featured: true,
    published: true,
    image_url: "/places/annapurna.jpg",
    summary: "Rhododendron forest, stone steps, and a high amphitheater of peaks, paced for first-time trekkers who still want the real trail.",
    story: "From Pokhara the road climbs toward Nayapul and the trail takes over. The sanctuary is a reward that should not be rushed, so the itinerary sleeps lower on the way up and keeps one flexible day near the base of the cirque.\n\nThis is the journey we suggest when someone wants mountains without the longer Khumbu commitment. The ticketing desk can pair it with a Kathmandu arrival and a Pokhara domestic ticket.",
    highlights: line([
      "Modi Khola valley and Gurung villages",
      "Annapurna Base Camp viewpoint",
      "Pokhara lakeside evening on either end",
      "Flexible weather day in the high camp",
    ]),
    includes: line([
      "Pokhara hotel nights",
      "Permits, guide, and porter",
      "Trail breakfasts and a route briefing",
      "Private transfer between Pokhara and the trailhead",
    ]),
  },
  {
    title: "Pokhara Lakes",
    slug: "pokhara-lakes",
    region: "nepal",
    place: "Pokhara",
    country: "Nepal",
    days: 5,
    season: "Year-round, clearest in autumn",
    price_from: 420,
    currency: "USD",
    featured: true,
    published: true,
    image_url: "/places/pokhara.jpg",
    summary: "Phewa Tal at dawn, a quiet boat, Sarangkot if the clouds lift, and enough unscheduled time to actually sit still.",
    story: "Pokhara is where many of our guests recover between a Kathmandu arrival and a trek, and it is also a complete trip on its own. We book a lakeside stay with a view that is worth the walk from the road, and we keep the days light: a boatman who knows the quiet side of the lake, a morning above the city, and one village walk that does not require boots.\n\nFlights between Kathmandu and Pokhara are arranged by the same desk that handles your international ticket.",
    highlights: line([
      "Sunrise over Phewa Tal",
      "Boat to the Tal Barahi temple",
      "Sarangkot or a World Peace Pagoda walk",
      "Lakeside stay with mountain outlook",
    ]),
    includes: line([
      "Four nights in Pokhara",
      "Daily breakfast",
      "Airport or bus transfers",
      "One guided lakeside morning",
    ]),
  },
  {
    title: "Chitwan Wildlife",
    slug: "chitwan-wildlife",
    region: "nepal",
    place: "Chitwan",
    country: "Nepal",
    days: 4,
    season: "October–March",
    price_from: 480,
    currency: "USD",
    featured: false,
    published: true,
    image_url: "/places/chitwan.jpg",
    summary: "A lowland pause in Chitwan National Park: river, grassland, and a chance of rhino without turning the trip into a checklist.",
    story: "After the hills, the Terai feels like another country. We use a lodge that sits close enough to the park for dawn departures and far enough from the road to stay quiet at night. Jeep and walking safaris are led by naturalists, and the canoe is offered when the river is calm.\n\nThis pairs cleanly with Kathmandu or Lumbini. Tell the desk if you want both on one ticket and one private vehicle.",
    highlights: line([
      "Dawn jeep safari in the park",
      "Walking safari with a naturalist",
      "Canoe on the Rapti when conditions allow",
      "Tharu village visit by request",
    ]),
    includes: line([
      "Three nights at a jungle lodge",
      "Park fees and scheduled activities",
      "Meals at the lodge",
      "Road transfer from Kathmandu or Pokhara",
    ]),
  },
  {
    title: "Kathmandu Valley",
    slug: "kathmandu-valley",
    region: "nepal",
    place: "Kathmandu",
    country: "Nepal",
    days: 4,
    season: "October–April for clear light",
    price_from: 340,
    currency: "USD",
    featured: false,
    published: true,
    image_url: "/places/kathmandu.jpg",
    summary: "Durbar squares, quiet courtyards, and the great stupas, with a guide who knows when to skip the crowd and when to stay for the ritual.",
    story: "Most visitors rush the valley on the way to a trek. This journey does the opposite. Three days move between Kathmandu, Patan, and Bhaktapur, with Boudhanath timed for late afternoon when the kora fills with neighbors rather than tour groups.\n\nIt is also the right first chapter if you are only changing planes through Nepal and want the city to feel like a place, not a layover.",
    highlights: line([
      "Patan and Bhaktapur with a historian guide",
      "Swayambhunath at opening",
      "Boudhanath in the late afternoon",
      "A courtyard lunch, not a buffet",
    ]),
    includes: line([
      "Three nights in a Thamel or Lazimpat hotel",
      "Private guide and vehicle",
      "Monument entries",
      "Breakfasts and one welcome dinner",
    ]),
  },
  {
    title: "Upper Mustang",
    slug: "upper-mustang",
    region: "nepal",
    place: "Mustang",
    country: "Nepal",
    days: 15,
    season: "May–October",
    price_from: 2100,
    currency: "USD",
    featured: false,
    published: true,
    image_url: "/places/mustang.jpg",
    summary: "The walled kingdom above the Kali Gandaki: restricted-area permits, cave shrines, and a landscape that looks older than the weather.",
    story: "Upper Mustang is a permit journey, and we treat the paperwork as part of the hospitality. The trail is high and dry, the lodges are simpler than on the Annapurna circuit, and the reward is Lo Manthang’s mud-brick streets and the painted caves nearby.\n\nBecause the season is short and the group size is limited by the permit, we ask for dates early. The ticketing desk holds the Pokhara or Jomsom flights until the permit is confirmed.",
    highlights: line([
      "Restricted-area permit handled in Kathmandu",
      "Lo Manthang and the nearby caves",
      "High desert trail along the Kali Gandaki",
      "Small group, local Mustang crew",
    ]),
    includes: line([
      "Special permit and conservation fees",
      "Guide, support crew, and lodges",
      "Kathmandu and Pokhara hotel nights",
      "Domestic flights as the itinerary requires",
    ]),
  },
  {
    title: "Lumbini Pilgrimage",
    slug: "lumbini-pilgrimage",
    region: "nepal",
    place: "Lumbini",
    country: "Nepal",
    days: 3,
    season: "October–March",
    price_from: 280,
    currency: "USD",
    featured: false,
    published: true,
    image_url: "/places/lumbini.jpg",
    summary: "The birthplace of the Buddha, visited slowly: the garden, the monastic zone, and a night quiet enough to hear the place.",
    story: "Lumbini rewards an unhurried day more than a photo stop. We overnight nearby so the Maya Devi Temple can be seen in the morning, then leave the afternoon for the international monasteries you actually want, not all of them.\n\nMany guests continue to Chitwan or return to Kathmandu the same week. Say which, and we draw the road and the ticket together.",
    highlights: line([
      "Maya Devi Temple at a quiet hour",
      "A chosen set of monasteries, not a rush",
      "Sacred garden walk",
      "Easy link to Chitwan or Kathmandu",
    ]),
    includes: line([
      "Two nights near the sacred garden",
      "Private vehicle from Kathmandu or Chitwan",
      "Guide and site entries",
      "Breakfasts",
    ]),
  },
  {
    title: "Bangkok and the Gulf",
    slug: "thailand-bangkok-gulf",
    region: "world",
    place: "Thailand",
    country: "Thailand",
    days: 7,
    season: "November–February",
    price_from: 890,
    currency: "USD",
    featured: true,
    published: true,
    image_url: "/places/thailand.jpg",
    summary: "Three nights in Bangkok and three on a quieter gulf beach, with flights from Kathmandu arranged as one ticket conversation.",
    story: "Thailand is the journey our Kathmandu guests ask for when they want warmth, food, and a city that stays up late. We split the week: temples and the river in Bangkok, then a beach that does not require a party to justify itself.\n\nThe land package covers hotels, a few well-chosen transfers, and a private half day in the city. Airfare, including baggage rules, is quoted by the ticketing desk so the fare and the hotels agree with each other.",
    highlights: line([
      "River and temple morning in Bangkok",
      "Three nights on the gulf",
      "Hotels we have stayed in, not a blind allotment",
      "One fare conversation for the whole route",
    ]),
    includes: line([
      "Six nights of accommodation",
      "Airport transfers",
      "Private Bangkok half day",
      "Breakfasts",
    ]),
  },
  {
    title: "Kuala Lumpur and the Coast",
    slug: "malaysia-kl-coast",
    region: "world",
    place: "Malaysia",
    country: "Malaysia",
    days: 6,
    season: "December–March and June–August",
    price_from: 820,
    currency: "USD",
    featured: true,
    published: true,
    image_url: "/places/malaysia.jpg",
    summary: "A short city chapter in Kuala Lumpur, then the coast, planned for travelers coming straight from Nepal.",
    story: "Malaysia works beautifully as a first international trip from Kathmandu: direct-feeling connections, food that travels well across tastes, and a city you can enjoy without a car. We keep Kuala Lumpur to two or three nights and give the rest of the week to the water.\n\nTell us if the group includes elders or children. The hotel and the connection time change, and the ticketing desk would rather know before the fare is issued.",
    highlights: line([
      "Kuala Lumpur old town and a modern skyline evening",
      "Coastal nights with an easy beach",
      "Connection times checked against the Kathmandu departure",
      "Family pacing available",
    ]),
    includes: line([
      "Five nights of accommodation",
      "Inter-city transfer or domestic ticket",
      "City orientation",
      "Breakfasts",
    ]),
  },
  {
    title: "Singapore, Unhurried",
    slug: "singapore-unhurried",
    region: "world",
    place: "Singapore",
    country: "Singapore",
    days: 5,
    season: "February–April and July–September",
    price_from: 980,
    currency: "USD",
    featured: false,
    published: true,
    image_url: "/places/singapore.jpg",
    summary: "Gardens, hawker tables, and a hotel that is actually near the neighborhood you will walk. Five days is enough if nobody tries to see all of it.",
    story: "Singapore is compact, which tempts people into packing every district into a single afternoon. We do not. The plan picks two neighborhoods a day, books the gardens when the light is kind, and leaves one evening with no reservation except a hawker centre we trust.\n\nIt also connects cleanly with Malaysia or a Dubai stopover. Ask the desk for a multi-city ticket if that is the real trip.",
    highlights: line([
      "Gardens by the Bay without the midday rush",
      "Two neighborhoods on foot each day",
      "Hawker dinner chosen with you, not at random",
      "Easy to combine with Malaysia or Dubai",
    ]),
    includes: line([
      "Four nights in a walkable hotel",
      "Airport transfer",
      "One guided morning",
      "Breakfasts",
    ]),
  },
  {
    title: "Dubai Desert and Skyline",
    slug: "dubai-desert-skyline",
    region: "world",
    place: "Dubai",
    country: "United Arab Emirates",
    days: 6,
    season: "November–March",
    price_from: 1150,
    currency: "USD",
    featured: true,
    published: true,
    image_url: "/places/dubai.jpg",
    summary: "A winter escape from Kathmandu: one desert evening, a creek-side walk, and a skyline that is better at dusk than at noon.",
    story: "Dubai is more than a mall and a fountain show. We book a stay that can reach the creek and the newer promenades without an hour in traffic, add a single desert evening rather than a string of them, and leave a day with nothing booked so the city can be wandered.\n\nVisas, fare rules, and the Kathmandu departure time are handled together. If you are continuing to Europe or returning via another Gulf city, say so before we issue the ticket.",
    highlights: line([
      "One desert evening, not a packed excursion list",
      "Creek and skyline at the right hour",
      "Winter sun when Kathmandu is in mist",
      "Visa and fare guidance from the same desk",
    ]),
    includes: line([
      "Five nights of accommodation",
      "Airport transfers",
      "Desert evening with dinner",
      "Breakfasts",
    ]),
  },
];

export const stories = [
  {
    kind: "news",
    title: "The Kathmandu desk now tickets the long way around",
    slug: "kathmandu-desk-worldwide-tickets",
    author: "Oasis desk",
    published: true,
    archived: false,
    image_url: "/places/kathmandu.jpg",
    summary: "Oasis can issue air tickets from Kathmandu to cities across Asia, the Gulf, Europe, and onward, with the fare rules explained before anyone pays.",
    body: "Oasis Travel and Tours began as a Kathmandu house for people who wanted both a ticket and someone to call when the ticket changed. The desk now handles worldwide routings: one-way, return, and multi-city, including the Nepal domestic sectors that have to match a trek date.\n\nA quote includes the baggage, the change rule, and the connection time. If a fare is cheap because the layover is cruel, we say so. Groups, students, and families can be held on the same booking when the airline allows it.\n\nWrite to the desk with your cities and dates. We reply with two or three honest options, not a page of fares that disappear while you are still reading.",
  },
  {
    kind: "news",
    title: "Autumn departures for Thailand, Malaysia, Singapore, and Dubai",
    slug: "autumn-departures-abroad",
    author: "Oasis desk",
    published: true,
    archived: false,
    image_url: "/places/dubai.jpg",
    summary: "Winter sun seats from Kathmandu go early. The four international journeys are open for booking, with land and air quoted as one plan.",
    body: "From November, Kathmandu travelers look for warmth. Oasis is holding hotel space on four journeys: Bangkok and the gulf of Thailand, Kuala Lumpur and the coast, a slower Singapore week, and Dubai in the months when the desert is walkable.\n\nAir and hotels are planned together so a morning arrival is not paired with an evening-only hotel. If you want two countries on one ticket, the desk builds the routing before the first fare is issued.\n\nDates inside school holidays and around Dashain’s return rush should be requested first.",
  },
  {
    kind: "news",
    title: "Trekking seasons, written without the usual hurry",
    slug: "trekking-seasons-note",
    author: "Oasis desk",
    published: true,
    archived: false,
    image_url: "/places/everest.jpg",
    summary: "Everest, Annapurna, and Mustang dates for the coming season, and the reason we will sometimes tell you to wait a week.",
    body: "The clear weeks in the Khumbu and on the Annapurna trail book up, and so do the Lukla flights that feed them. Oasis is taking Everest Base Camp and Annapurna Sanctuary departures for the next dry season, with acclimatization days left intact.\n\nUpper Mustang remains a permit trip. We do not promise Lo Manthang until the permit is in hand.\n\nIf your only free week sits against a forecast we do not trust, we will say so. A later date is a better journey than a rushed one.",
  },
  {
    kind: "article",
    title: "How to choose your first Nepal trek",
    slug: "choose-a-first-nepal-trek",
    author: "Aarav Adhikari",
    published: true,
    archived: false,
    image_url: "/places/annapurna.jpg",
    summary: "Everest, Annapurna, or a valley that asks less of your knees. A plain way to decide before you ask for dates.",
    body: "Start with the number of days you truly have, not the number you wish you had. Everest Base Camp wants about two weeks if the altitude is respected. The Annapurna Sanctuary fits into twelve days and still feels like a mountain journey. If you have less than a week, Pokhara and a day walk will treat you better than a truncated trek.\n\nThen ask about your knees and your sleep. Stone steps punish a rushed Annapurna itinerary. Altitude punishes a rushed Khumbu one. Neither is a character test. Both are scheduling.\n\nFinally, decide what you want to remember. Prayer flags and a high camp. A forest that changes with every hour of climbing. A lake in the morning with nothing else on the page. Tell us that sentence. The itinerary should be able to answer it.",
  },
  {
    kind: "article",
    title: "Four days in the Kathmandu Valley, without the sprint",
    slug: "four-days-kathmandu-valley",
    author: "Oasis journal",
    published: true,
    archived: false,
    image_url: "/places/kathmandu.jpg",
    summary: "A valley plan that leaves the squares before the tour buses settle and keeps one afternoon for getting slightly lost.",
    body: "Give the first morning to Patan. The square is kinder early, and the museum is the right introduction to the metal and the wood you will notice everywhere afterward.\n\nUse the second day for Swayambhunath at opening and then a long lunch. Bhaktapur deserves a day of its own, with the car dismissed once you are inside the square. Walk out through the brick streets rather than back through the ticket gate.\n\nKeep Boudhanath for late light. Walk the kora once without photographing it, then again if you want pictures. Leave the fourth morning unplanned. The valley is full of courtyards that do not appear in a four-stop tour, and they are the reason to have a guide who is allowed to change the plan.",
  },
  {
    kind: "article",
    title: "What to pack when the week includes a beach and a Gulf city",
    slug: "pack-for-thailand-malaysia-singapore-dubai",
    author: "Sita Maharjan",
    published: true,
    archived: false,
    image_url: "/places/thailand.jpg",
    summary: "One suitcase can cover Thailand, Malaysia, Singapore, and a winter week in Dubai if you stop packing for every photograph you have seen.",
    body: "Kathmandu departures in the cool months tempt people to travel in boots and then suffer in Bangkok. Pack the mountain layer you will wear to the airport, and put the warm clothes away after check-in if the rest of the trip is tropical.\n\nFor Thailand, Malaysia, and Singapore, breathable shirts, a light scarf for temples, shoes you can slip off, and one smarter evening outfit are enough. Singapore’s indoors are cold. A thin layer matters more than a second pair of jeans.\n\nDubai in winter still wants sun protection and a modest option for religious sites. The desert evening is cooler than the afternoon. A jacket you already own for a Kathmandu night is the right one.\n\nCarry medicines in their boxes, and keep a photo of your passport off the phone, on paper, in the bag you do not check. The desk can reissue a ticket more easily than it can replace a document.",
  },
];

export function normalizeCurrency(currency) {
  const value = String(currency || "USD").toUpperCase();
  if (value === "NPR" || value === "NRS" || value === "RS" || value === "NRS.") return "NPR";
  return "USD";
}

export function money(amount, currency = "USD") {
  if (amount == null || amount === "") return "";
  const code = normalizeCurrency(currency);
  if (code === "NPR") {
    return `NRs ${new Intl.NumberFormat("en-NP", { maximumFractionDigits: 0 }).format(Number(amount))}`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

export function renderEmphasized(title) {
  const parts = String(title || "").split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return { text: part.slice(1, -1), em: true };
    }
    return { text: part, em: false };
  });
}

export function lines(value) {
  return String(value || "")
    .split("\n")
    .map((lineItem) => lineItem.trim())
    .filter(Boolean);
}

export function paragraphs(value) {
  return String(value || "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export function youtubeEmbedId(url) {
  const value = String(url || "").trim();
  if (!value) return "";
  try {
    const parsed = new URL(value);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "").split("/")[0];
    }
    if (parsed.searchParams.get("v")) return parsed.searchParams.get("v");
    const parts = parsed.pathname.split("/").filter(Boolean);
    const embedIndex = parts.indexOf("embed");
    if (embedIndex >= 0 && parts[embedIndex + 1]) return parts[embedIndex + 1];
    const shortsIndex = parts.indexOf("shorts");
    if (shortsIndex >= 0 && parts[shortsIndex + 1]) return parts[shortsIndex + 1];
  } catch {
    const match = value.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
    return match?.[1] || "";
  }
  return "";
}

export function stars(rating) {
  const count = Math.max(0, Math.min(5, Number(rating) || 0));
  return "★".repeat(count) + "☆".repeat(5 - count);
}
