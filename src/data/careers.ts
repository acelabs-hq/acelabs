/**
 * Open roles shown on /careers. Add an entry here and it gets its own page
 * at /careers/<slug>/ plus a card on the listing.
 */
export type Role = {
  slug: string;
  title: string;
  team: string;
  type: string;
  summary: string;
  about: string[];
  looking: string[];
};

export const roles: Role[] = [
  {
    slug: "software-engineer",
    title: "Software Engineer (open application)",
    team: "Engineering",
    type: "Open application · Remote-first",
    summary:
      "No fixed opening yet. If you build backend, cloud or applied AI systems and want to own a piece of the lab, tell us what you do best.",
    about: [
      "ACE Labs is a small, independent lab working across AI, cloud and engineering. You would work on real systems with a lead who sets one standard for the team.",
      "Every engineer who joins gets equity in the business.",
      "The team is remote-first and meets in person at international offsites.",
    ],
    looking: [
      "You have shipped something other people use and can talk about the trade-offs.",
      "You are comfortable with Python, Go or similar, plus a database like Postgres.",
      "You do what you say you will, and ask when you're stuck.",
      "You care about tests, documentation and details.",
    ],
  },
];
