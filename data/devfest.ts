export const devfest = {
  slug: "devfest-2026",
  ticketUrl: "https://www.commudle.com/fill-form/5355",
  price: "₹699",
  // Shown after the event starts. Set to "" to hide the feedback prompts.
  feedbackUrl: "https://www.commudle.com/fill-form/5395",
  venueName: "Google Office, Signature Towers",
  address:
    "Signature Towers III, Tower B, Sector 15 Part 2, Silokhera, Gurugram, Haryana 122001",
  mapEmbed: "https://maps.google.com/?cid=7764621802503689443&output=embed",
};

export type Slot = { time: string; title: string; people?: string };

const opening: Slot[] = [
  { time: "9:30 – 10:15", title: "Security check-in and welcome high tea" },
  { time: "10:15 – 10:30", title: "Welcome note and opening remarks", people: "Gaurav Kumar, Sourav Das" },
  { time: "10:30 – 11:15", title: "Opening keynote", people: "Anuj Duggal" },
];

const closing: Slot[] = [
  { time: "3:20 – 3:30", title: "Everyone gathers in the main auditorium" },
  { time: "3:30 – 3:45", title: "Speaker mementos, community recognition and group photo" },
  { time: "3:45 – 4:00", title: "Open networking and swag collection" },
];

export const tracks: { name: string; slots: Slot[] }[] = [
  {
    name: "Technology",
    slots: [
      ...opening,
      { time: "11:15 – 11:25", title: "Hall transition break" },
      { time: "11:25 – 12:05", title: "Session", people: "Jatin Kumar" },
      { time: "12:10 – 12:50", title: "Session", people: "Anmol Arora" },
      { time: "12:50 – 1:40", title: "Panel discussion", people: "Shivank Awasthi, Wasim Khan, Lokesh" },
      { time: "1:40 – 2:30", title: "Lunch" },
      { time: "2:30 – 3:20", title: "Session", people: "Vipul Gupta" },
      ...closing,
    ],
  },
  {
    name: "Creator",
    slots: [
      ...opening,
      { time: "11:15 – 11:25", title: "Move to Hall B" },
      { time: "11:25 – 12:05", title: "AI-powered storytelling for creators", people: "Pooja Bhaumik" },
      { time: "12:10 – 12:50", title: "Session", people: "Abhijeet Singh" },
      { time: "12:50 – 1:40", title: "Lunch" },
      { time: "1:40 – 2:30", title: "Panel discussion 1", people: "Panelists to be announced" },
      { time: "2:30 – 3:20", title: "Panel discussion 2", people: "Panelists to be announced" },
      ...closing,
    ],
  },
];

export const speakers = [
  { name: "Anuj Duggal", part: "Opening keynote" },
  { name: "Jatin Kumar", part: "Technology track" },
  { name: "Anmol Arora", part: "Technology track" },
  { name: "Vipul Gupta", part: "Technology track" },
  { name: "Shivank Awasthi", part: "Technology panel" },
  { name: "Wasim Khan", part: "Technology panel" },
  { name: "Lokesh", part: "Technology panel" },
  { name: "Pooja Bhaumik", part: "Creator track" },
  { name: "Abhijeet Singh", part: "Creator track" },
];

export const devfestFaqs = [
  { q: "When is DevFest Gurugram 2026?", a: "Saturday, 12 December 2026, from 9:30 AM to 4:00 PM IST." },
  { q: "Where is it?", a: "At the Google Office in Signature Towers III, Tower B, Gurugram." },
  { q: "How much is a ticket?", a: "The attendee ticket is ₹699. Payment happens on Commudle, and ticket sales on this site close when the event starts." },
  { q: "Who should come?", a: "Software engineers, AI builders, content creators and anyone who wants to learn and meet the community." },
];
