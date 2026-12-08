// Put photos in public/images and set `photo`, for example "/images/gaurav.jpg".
export type Person = { name: string; role: string; company?: string; photo?: string; profile?: string };

export const organizers: Person[] = [
  { name: "Gaurav Kumar", role: "Organizer", company: "Bounteous x Accolite", photo: "/images/gaurav-kumar.jpg" },
  { name: "Sourav Das", role: "Co-Organizer", company: "Appypie LLP", photo: "/images/sourav-das.jpg" },
];

// Add volunteers here. An empty list shows a placeholder.
export const volunteers: Person[] = [];
