// Everything that changes from one edition to the next lives here.
export const event = {
  edition: "2027-01",
  seriesName: "Pikinic Monthly Seminar",
  dateLong: "Saturday, 30 January 2027",
  dateShort: "Sat, 30 Jan 2027",
  timeStart: "11:00 AM WAT",
  venue: "Live on Zoom",
  // UTC. WAT is UTC+1, so this is 11:00 AM to 12:30 PM in Lagos.
  startUtc: "20270130T100000Z",
  endUtc: "20270130T113000Z",
  startIso: "2027-01-30T11:00:00+01:00",
  endIso: "2027-01-30T12:30:00+01:00",
  siteUrl: "https://webinar.pikinic.ng",
};

// Pikinic Edu Consult, as published on studyabroad.pikinic.ng.
export const eduConsult = {
  name: "Pikinic Edu Consult",
  site: "https://studyabroad.pikinic.ng",
  phone: "+234 902 252 5013",
  address: "Office 17, Block B, Ground Floor, Alausa Shopping Mall, 131 Awolowo Way, Ikeja, Lagos",
};

export const whatsappHref =
  "https://wa.me/2349022525013?text=" + encodeURIComponent("Hi Pikinic Edu Consult, I have a question about the monthly seminar.");

export const calendarHref =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(event.seriesName)}` +
  `&dates=${event.startUtc}/${event.endUtc}` +
  `&details=${encodeURIComponent("Free online seminar. We'll send your Zoom link by email and WhatsApp before the session.")}` +
  `&location=${encodeURIComponent("Zoom")}`;

export const shareHref =
  "https://wa.me/?text=" +
  encodeURIComponent(
    `I've saved my free seat for the ${event.seriesName}: getting mind, money and mission ready to study abroad. ${event.dateLong}, ${event.timeStart}, on Zoom. Join me: ${event.siteUrl}/?src=friend`
  );

export const parts = [
  {
    title: "Mind ready",
    summary: "Settle in without losing yourself.",
    points: ["Handling culture shock", "Coping with loneliness", "Knowing when to ask for help"],
  },
  {
    title: "Money ready",
    summary: "Know what it costs before you pay for it.",
    points: ["Budgeting for life abroad", "Proof of funds, done properly", "Staying out of debt"],
  },
  {
    title: "Mission ready",
    summary: "Go to grow, then come back and grow Nigeria.",
    points: ["Studying with a purpose", "Representing home well", "Bringing value back"],
  },
];

export const programme = [
  { time: "11:00", title: "Welcome", detail: "What the next 90 minutes will cover" },
  { time: "11:05", title: "Adeniyi Akitoye", detail: "Managing Director, Pikinic" },
  { time: "11:25", title: "Money ready", detail: "Budgets, proof of funds and avoiding debt" },
  { time: "11:45", title: "An alumnus story", detail: "Someone who has made the move. Speaker to be announced" },
  { time: "12:00", title: "Your questions", detail: "Answered live, including the ones you send when you register" },
  { time: "12:20", title: "The pledge", detail: "And how to book a free 1-on-1 consultation" },
];

export const faqs = [
  { q: "Is it really free?", a: "Yes. The seminar is free, and so is the 1-on-1 consultation afterwards if you want one." },
  { q: "How do I get the Zoom link?", a: "We send it by email and WhatsApp before the session, so use an address and number you check." },
  { q: "Can parents attend?", a: "Yes, it is for parents too. If you have more than one child planning to study abroad, you can register again for each of them." },
  { q: "I haven't applied anywhere yet. Is it for me?", a: "Yes. Come if you are still deciding, already applying, holding an offer or about to travel." },
  { q: "What if I can't make it on the day?", a: "Register anyway. We send the replay to everyone who registered." },
];

// Pikinic Edu Consult accounts, both checked on 22 December 2026.
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/pikiniceduconsult/" },
  { label: "TikTok", href: "https://www.tiktok.com/@pikiniceduconsult" },
] as const;
