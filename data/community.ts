export type Faq = { q: string; a: string };
export type Partner = { name: string; logo?: string };
export type Photo = { src: string; alt: string };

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

// Add current sponsors and partners. Empty lists show a placeholder.
export const sponsors: Partner[] = [];
export const partners: Partner[] = [];

// Event photos live in public/images. An empty list shows placeholders.
export const photos: Photo[] = [
  { src: "/images/devfest-2025.jpg", alt: "Attendees and organizers pose in front of the DevFest Gurugram 2025 screen" },
  { src: "/images/devfest-community.jpg", alt: "A large DevFest group photo in a hall with chandeliers" },
  { src: "/images/devfest-2022.jpg", alt: "The DevFest 2022 Gurugram team and volunteers flash peace signs on stage" },
];
