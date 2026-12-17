import layout from "./layout.json";

// The works shown in the collage. To add a real work:
//   1. drop the video in scripts/source/<slug>.mp4 and run `npm run loops`
//   2. add an entry here with the same slug.
// The order, what is hidden and what is marked AI live in layout.json: run
// `npm run dev` and edit them at http://localhost:3000/arrange. A work missing
// from layout.json is shown last.
// `size` shapes the collage: "wide" spans 2 columns, "tall" spans 2 rows,
// "big" spans both, "small" is one cell. `category` is one of the ids in
// `categories` below; a category with no works is hidden from the bar.

export const categories = [
  { id: "mixtiles", label: "Mixtiles UGC" },
  { id: "clients", label: "Clients" },
  { id: "social", label: "Social" },
  { id: "films", label: "Films" },
  { id: "art", label: "Art Projects" },
] as const;

export type Category = (typeof categories)[number]["id"];

export const categoryLabel = (id: Category) => categories.find((c) => c.id === id)!.label;

export type Work = {
  slug: string;
  title: string;
  description: string;
  year: string;
  /** Which filter in the category bar this work belongs to. */
  category: Category;
  role?: string;
  size: "small" | "wide" | "tall" | "big";
  /** Full video, a file in /public made with scripts/make-full.sh. Falls back
   *  to the loop. Works always play on this site, so there is no way to link a
   *  tile to another one. A Vimeo URL also works, in a player that is locked
   *  from opening vimeo.com: only for when there is no file. */
  full?: string;
  /** Subtitles (.vtt in /public) for a full video in /public that has speech or
   *  lyrics. Accessibility law needs captions on videos with spoken words. */
  captions?: string;
  /** No loop file in /public/works: the tile shows only the poster (<slug>.jpg). */
  posterOnly?: boolean;
  /** Marks the one tile to watch first: a light that circles the tile's edge
   *  and a label in its top-left corner with this text, e.g. "Start here". */
  cue?: string;
  /** Always the biggest tile on the page, at every screen and slider size. One work only. */
  biggest?: boolean;
  /** The one number or win worth seeing before the click, shown as a small tag
   *  on the tile: views, an award, a fund. Keep it short: "151K views". */
  highlight?: { icon: "views" | "likes" | "award"; text: string };
};

// Mixtiles "likes" are the Facebook reactions on each post (read 2026-12-13).
const entries: Work[] = [
  { slug: "stacey-solomon-wedding", title: "Stacey Solomon × Mixtiles", description: "XL wedding tiles, from box to wall. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/stacey-solomon-wedding.mp4", highlight: { icon: "likes", text: "24.9K likes" } },
  { slug: "adrielaa-unboxing", title: "Adrielaa × Mixtiles", description: "Spanish-language unboxing. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/adrielaa-unboxing.mp4", highlight: { icon: "likes", text: "12K likes" } },
  { slug: "nyc-mom-studio", title: "Family Studio", description: "AI family portraits, told by an NYC mom. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/nyc-mom-studio.mp4", highlight: { icon: "likes", text: "23.2K likes" } },
  { slug: "tia-mowry-christmas", title: "Tia Mowry × Mixtiles Photobooks", description: "Christmas photobook with a narrator voiceover. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/tia-mowry-christmas.mp4" },
  { slug: "tammy-merecka-timelapse", title: "Tammy Merecka × Mixtiles", description: "Gallery wall timelapse. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/tammy-merecka-timelapse.mp4", highlight: { icon: "likes", text: "923 likes" } },
  { slug: "idea-dad-empty-wall", title: "The Idea Dad × Mixtiles", description: "A renter's empty wall, fixed without nails. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/idea-dad-empty-wall.mp4", highlight: { icon: "likes", text: "1K likes" } },
  { slug: "fiona-growing-up", title: "Fiona × Mixtiles Photobooks", description: "A mom's photobook of her kids growing up. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/fiona-growing-up.mp4" },
  { slug: "national-parks", title: "National Parks", description: "AI travel posters, for people who aren't photographers. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/national-parks.mp4" },
  { slug: "tia-mowry-god-vo", title: "This Is Tia Mowry", description: "God VO: a narrator talks about Tia, and she answers back. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/tia-mowry-god-vo.mp4" },
  { slug: "rebecca-judd-wall", title: "Rebecca Judd × Mixtiles", description: "Celebrity gallery wall, shot in Australia. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/rebecca-judd-wall.mp4" },
  { slug: "tammin-sursok-photobook", title: "This Is Tammin Sursok", description: "God VO for Photo Books, shot in Australia. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/tammin-sursok-photobook.mp4" },
  { slug: "homeinbloom-god-vo", title: "Home in Bloom × Mixtiles", description: "God VO with a trivia-show narrator, over a creator's gallery wall. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/homeinbloom-god-vo.mp4" },
  { slug: "grandma-recipes-god-vo", title: "Grandma's Recipes", description: "God VO for AI recipe art. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/grandma-recipes-god-vo.mp4" },
  { slug: "grandma-bailey", title: "Grandma Rita & Bailey", description: "Shot and edited for Shelly Dog.", year: "2026", category: "clients", size: "tall", full: "/works/full/grandma-bailey.mp4", highlight: { icon: "views", text: "151K views" } },
  { slug: "video-editor-promo", title: "I'm a Video Editor", description: "Self-promo reel.", year: "2026", category: "social", size: "tall", full: "/works/full/video-editor-promo.mp4", cue: "Start here", biggest: true, highlight: { icon: "views", text: "63.1K views" } },
  { slug: "yalla-relocation", title: "Yalla Relocation", description: "Paris relocation series, episode 3.", year: "2026", category: "social", size: "tall", full: "/works/full/yalla-relocation.mp4" },
  { slug: "pirate-catcalling", title: "In the End It Doesn't Matter", description: "A pirate on a motorbike, on catcalling.", year: "2026", category: "social", size: "tall", full: "/works/full/pirate-catcalling.mp4" },
  { slug: "omri-harari-brown", title: "Omri Harari: Brown Suit", description: "Groom styling look. 22.7K views on Instagram.", year: "2026", category: "clients", size: "tall", full: "/works/full/omri-harari-brown.mp4" },
  { slug: "omri-harari-blue", title: "Omri Harari: Light-Blue Suit", description: "Groom styling look. 22.5K views on Instagram.", year: "2026", category: "clients", size: "tall", full: "/works/full/omri-harari-blue.mp4" },
  { slug: "roomygo-vampire", title: "RoomyGo: Vampire", description: "From an ad series (Vampire, Pixie, Witch).", year: "2026", category: "clients", size: "tall", full: "/works/full/roomygo-vampire.mp4" },
  { slug: "ai-hackathon", title: "AI Templates Hackathon", description: "AI travel posters and AI voiceover.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/ai-hackathon.mp4" },
  { slug: "ninja-horse", title: "Ninja Horse", description: "Instagram reel.", year: "2025", category: "social", size: "tall", full: "/works/full/ninja-horse.mp4" },
  { slug: "save-the-date", title: "Save The Date", description: "Our wedding save-the-date reel.", year: "2025", category: "social", size: "tall", full: "/works/full/save-the-date.mp4" },
  { slug: "kiki", title: "Kiki", description: "Documentary.", year: "2023", category: "films", size: "big", full: "/works/full/kiki.mp4", highlight: { icon: "award", text: "Audience Choice · Doc-Aviv" } },
  { slug: "vacuum", title: "Vacuum", description: "Short film. One-minute excerpt.", year: "2024", category: "films", size: "wide", full: "/works/full/vacuum.mp4", highlight: { icon: "award", text: "New Fund for Cinema & TV" } },
  { slug: "odd-or-pair", title: "Odd or Pair", description: "Short documentary. Bezalel.", year: "2022", category: "films", size: "wide", full: "https://vimeo.com/691631811", posterOnly: true },
  { slug: "dont-be-a-fish", title: "Don't Be a Fish", description: "Short film. Written, directed and edited.", year: "2022", category: "films", size: "wide", full: "/works/full/dont-be-a-fish.mp4" },
  { slug: "society-of-spectacles", title: "Society of Spectacles", description: "Video art. Bezalel.", year: "2021", category: "art", size: "wide", full: "/works/full/society-of-spectacles.mp4" },
  { slug: "i-wish", title: "I WISH", description: "Video art. Bezalel.", year: "2021", category: "art", size: "wide", full: "/works/full/i-wish.mp4" },
  { slug: "love", title: "Love", description: "Video art. Love, through a partner's eyes. Bezalel.", year: "2023", category: "art", size: "wide", full: "/works/full/love.mp4" },
  { slug: "stream", title: "STREAM", description: "Video installation. Bezalel.", year: "2023", category: "art", size: "tall", full: "/works/full/stream.mp4" },
];

const place = (w: Work) => {
  const i = layout.order.indexOf(w.slug);
  return i < 0 ? Infinity : i;
};

/** Every work in the chosen order, hidden ones included (for the arrange page). */
export const allWorks = [...entries].sort((a, b) => (place(a) === place(b) ? 0 : place(a) - place(b)));

/** The works on the site, in the chosen order. Every filter keeps this order. */
export const works = allWorks.filter((w) => !(layout.hidden as string[]).includes(w.slug));

/** Shows the AI badge on the tile. */
export const usesAi = (slug: string) => layout.ai.includes(slug);
