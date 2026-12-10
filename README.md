# GDG Gurugram website

Next.js and Tailwind CSS, built as a static site.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # static site in out/
```

The first `npm install` creates `package-lock.json`. Commit it.

## Deploy

Vercel and Netlify can import this repo directly. Any static host can serve `out/`.
GitHub Pages on a `github.io/<repo>` address also needs `basePath` set in `next.config.ts`.

## Update content

| What | File |
|---|---|
| Name, member count, email, logo, social handles | `data/site.ts` |
| Browser-tab icon | `app/icon.png` and `app/apple-icon.png` |
| Events | `data/events.ts` |
| Organizers and volunteers | `data/team.ts` |
| FAQ, sponsors, partners, photos | `data/community.ts` |
| DevFest tickets, feedback form, agenda, speakers, venue | `data/devfest.ts` |

Images go in `public/images/`. Content does not sync from the GDG platform or Commudle.
The date and time in the DevFest page heading and FAQ are written as text, so change those too if they move.

## Date switching (IST)

| When | What changes |
|---|---|
| Before 12 Dec | DevFest is listed under "Coming up"; ticket button shows |
| 12 Dec | "Happening today" banner on Home and Events |
| 12 Dec, 9:30 AM | Ticket button is hidden |
| 12 Dec, after the event | Banner link changes to "Share your feedback" |
| 13 Dec | Banner goes away; DevFest moves to past events |

The feedback prompt on Home and the DevFest page appears once the event starts.

To preview a date, add it to a page address, for example
`/?now=2026-12-12T11:00:00+05:30`. Reload with the same ending on each page.

## Before launch

- [ ] Organizers approve the text, including the "What we do" and "What we care about" copy
- [ ] Confirm DevFest start time (sources say both 9:30 and 10:00) and Creator panelists
- [ ] Add volunteers and sponsor or partner logos
- [ ] Test the ticket button, map and video on the live site
