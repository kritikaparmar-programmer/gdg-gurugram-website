// Put photos in public/images and set `photo`, for example "/images/gaurav.jpg".
export type Person = { name: string; role: string; company?: string; photo?: string; profile?: string };

export const organizers: Person[] = [
  { name: "Gaurav Kumar", role: "Organizer", company: "Bounteous x Accolite" },
  { name: "Sourav Das", role: "Co-Organizer", company: "Appypie LLP" },
];

// Add volunteers here. An empty list shows a placeholder.
export const volunteers: Person[] = [];
