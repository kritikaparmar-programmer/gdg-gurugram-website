export type Faq = { q: string; a: string };
export type Partner = { name: string; logo?: string; url?: string };
export type Photo = { src: string; alt: string; width: number; height: number };

export const activities = [
  { title: "Workshops and codelabs", text: "Bring a laptop and build something with guidance from people who have done it before." },
  { title: "Tech talks", text: "Speaker sessions on AI, cloud, Android, the web and more, from people working with them." },
  { title: "Hackathons and build sprints", text: "Form a team, turn an idea into a prototype and show it to the room." },
  { title: "Study jams and DevFest", text: "Learn a topic together over time, and meet the wider community at our annual conference." },
];

export const faqs: Faq[] = [
  { q: "What is GDG Gurugram?", a: "A Google Developer Group: a community of developers, designers, cloud professionals and curious people who learn Google and open-source technologies together." },
  { q: "Who can join?", a: "Anyone interested in discussing and learning about software development. Students, professionals and beginners are all welcome." },
  { q: "Do I need to be a developer?", a: "No. Designers, product people, creators and learners take part too." },
  { q: "Does it cost anything?", a: "Joining the group is free. Some events, such as DevFest, have a paid ticket. Each event page or listing has its own details." },
  { q: "How do I join?", a: "Use the Join button. It opens our page on the Google Developer Groups platform, where you can become a member." },
];

// From the chapter page on the GDG platform. Names come from each site's address,
// so check the spelling. Add `logo: "/images/name.png"` once you have a logo file.
export const sponsors: Partner[] = [
  { name: "Rezoomex", url: "https://www.rezoomex.com/" },
];
export const partners: Partner[] = [
  { name: "Commudle", url: "https://www.commudle.com/" },
  { name: "JetBrains", url: "https://www.jetbrains.com/" },
  { name: "FuturixAI", url: "https://www.futurixai.com/" },
  { name: "The Sharp Token", url: "https://thesharptoken.com/" },
  { name: "C# Corner", url: "https://www.c-sharpcorner.com/" },
  { name: "Web3 Universe", url: "https://web3universe.today/" },
  { name: "Hiked", url: "https://hiked.in/" },
  { name: "IndiaAI Impact", url: "https://impact.indiaai.gov.in" },
  { name: "TechYuva", url: "https://www.techyuva.org" },
];

// Event photos live in public/images. An empty list shows placeholders.
export const photos: Photo[] = [
  { src: "/images/devfest-2025.jpg", width: 1400, height: 812, alt: "Attendees and organizers pose in front of the DevFest Gurugram 2025 screen" },
  { src: "/images/io-extended-crowd.jpg", width: 1400, height: 1050, alt: "A full lecture hall of attendees cheering at Google I/O Extended Gurugram" },
  { src: "/images/devfest-ballroom-group.jpg", width: 1400, height: 933, alt: "A packed ballroom group photo in front of DevFest banners with Gemini branding" },
  { src: "/images/devfest-community.jpg", width: 1400, height: 991, alt: "A large DevFest group photo in a hall with chandeliers" },
  { src: "/images/io-extended-stage.jpg", width: 1400, height: 1050, alt: "Organizers and attendees on stage in front of the Google I/O Extended Gurugram thank-you screen" },
  { src: "/images/meetup-coworking-group.jpg", width: 1400, height: 788, alt: "Community members gather for a group photo at a meetup in a coworking space" },
  { src: "/images/devfest-2025-organizers.jpg", width: 1400, height: 933, alt: "Five organizers in red DevFest Gurugram 2025 t-shirts pose with thumbs up" },
  { src: "/images/io-extended-volunteers.jpg", width: 1400, height: 933, alt: "Four volunteers in blue Google I/O Extended Gurugram 2025 t-shirts" },
  { src: "/images/ballroom-audience.jpg", width: 1400, height: 1050, alt: "Attendees watch a session in a ballroom with crystal chandeliers" },
  { src: "/images/devfest-2022.jpg", width: 1400, height: 815, alt: "The DevFest 2022 Gurugram team and volunteers flash peace signs on stage" },
  { src: "/images/devfest-2025-stage.jpg", width: 1400, height: 933, alt: "Speakers and organizers on stage at DevFest Gurugram 2025 while attendees take photos" },
  { src: "/images/meetup-coworking-talk.jpg", width: 1000, height: 1333, alt: "A speaker presents on a screen to a small audience at a meetup in a coworking space" },
  { src: "/images/io-lineup.jpg", width: 1000, height: 565, alt: "Volunteers stand in a line on stage in front of the Google I/O screen" },
  { src: "/images/meetup-thumbs-up.jpg", width: 1400, height: 1050, alt: "Organizers and community members give thumbs up at a meetup" },
  { src: "/images/ballroom-session.jpg", width: 1400, height: 933, alt: "Attendees listen to a session in a ballroom with a red carpet" },
  { src: "/images/meetup-coworking-audience.jpg", width: 1000, height: 1333, alt: "Attendees sit at tables and watch a session at a meetup in a coworking space" },
];
