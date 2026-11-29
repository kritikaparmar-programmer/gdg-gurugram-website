// Add new events here. Pages sort them into upcoming and past by date (IST).
export type CommunityEvent = {
  slug: string;
  title: string;
  shortTitle: string;
  /** ISO date-time with the +05:30 offset. */
  start: string;
  end: string;
  venue: string;
  summary: string;
  topics: string[];
  /** Set when the event has its own page on this site. */
  page?: string;
};

export const events: CommunityEvent[] = [
  {
    slug: "devfest-2026",
    title: "DevFest Gurugram 2026",
    shortTitle: "DevFest",
    start: "2026-12-12T09:30:00+05:30",
    end: "2026-12-12T16:00:00+05:30",
    venue: "Google Office, Signature Towers, Gurugram",
    summary:
      "Our year-end conference, with a technology track and a creator track on what changed in 2026.",
    topics: ["AI", "Gemini", "Creator track"],
    page: "/events/devfest-2026/",
  },
  {
    slug: "vibe-lounge-after-hours",
    title: "Vibe Lounge: After Hours",
    shortTitle: "Vibe Lounge",
    start: "2026-11-21T11:00:00+05:30",
    end: "2026-11-21T16:00:00+05:30",
    venue: "Masters' Union, Udyog Vihar, Gurugram",
    summary:
      "A hands-on community meetup with talks, a build sprint using AI, and project demos on stage.",
    topics: ["AI", "Build with AI", "Workshop"],
  },
  {
    slug: "build-with-ai-abc",
    title: "Build with AI: ABC (Anybody Can Code)",
    shortTitle: "Anybody Can Code",
    start: "2026-10-24T10:00:00+05:30",
    end: "2026-10-24T18:00:00+05:30",
    venue: "Thoughtworks, International Tech Park, Gurugram",
    summary:
      "A one-day prototyping workshop with TechYuva. Teams turned ideas into working prototypes with Google AI Studio, Stitch and Antigravity, with no coding experience required.",
    topics: ["Prototyping", "Hackathon", "Beginner friendly"],
  },
  {
    slug: "code-for-communities",
    title: "Code for Communities",
    shortTitle: "Code for Communities",
    start: "2026-10-11T10:30:00+05:30",
    end: "2026-10-11T16:00:00+05:30",
    venue: "Paytm, One Skymark, Noida",
    summary:
      "A workshop and builder sprint on designing, testing and deploying apps with Google's AI tools, including a hands-on session on voice agents.",
    topics: ["Gemini", "Voice agents", "Workshop"],
  },
  {
    slug: "build-with-ai-may-2026",
    title: "Build with AI",
    shortTitle: "Build with AI",
    start: "2026-05-09T10:00:00+05:30",
    end: "2026-05-09T16:00:00+05:30",
    venue: "Masters' Union, Udyog Vihar, Gurugram",
    summary:
      "A hands-on workshop on building AI applications with Gemini and Vertex AI, with talks on Android, agentic AI and multi-agent systems.",
    topics: ["Gemini", "Vertex AI", "Agents"],
  },
  {
    slug: "devfest-2025",
    title: "DevFest Gurugram 2025",
    shortTitle: "DevFest 2025",
    start: "2025-09-27T10:00:00+05:30",
    end: "2025-09-27T16:00:00+05:30",
    venue: "University School of Information, Communication and Technology, Delhi",
    summary:
      "A full day of sessions on technology, career growth and community, held as an official pre-summit event of the AI Impact Summit 2026.",
    topics: ["DevFest", "AI", "Google Cloud"],
  },
  {
    slug: "io-extended-2025",
    title: "Google I/O Extended 2025, Gurugram Edition",
    shortTitle: "I/O Extended",
    start: "2025-07-20T10:30:00+05:30",
    end: "2025-07-20T15:30:00+05:30",
    venue: "Indraprastha Institute of Information Technology, Delhi",
    summary:
      "A community meetup on the announcements from Google I/O 2025, covering AI, cloud, web and mobile.",
    topics: ["AI", "Cloud", "Web and mobile"],
  },
];
