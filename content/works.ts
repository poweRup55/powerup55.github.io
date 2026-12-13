// The works shown in the collage. To add a real work:
//   1. drop the video in scripts/source/<slug>.mp4 and run `npm run loops`
//   2. add an entry here with the same slug.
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

/** The "Featured" filter: its own button in the bar, in this exact order (not
 *  shuffled), and pinned first in "All". A work keeps its normal category too. */
export const featuredSlugs = [
  "video-editor-promo",
  "grandma-bailey",
  "stacey-solomon-wedding",
  "tia-mowry-christmas",
  "tammin-sursok-photobook",
  "ninja-horse",
  "kiki",
  "vacuum",
];

export type Category = (typeof categories)[number]["id"];

export type Filter = Category | "featured";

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
  /** Full video: a Vimeo/YouTube URL or a file in /public. Falls back to the loop. */
  full?: string;
  /** Subtitles (.vtt in /public) for a full video in /public that has speech or
   *  lyrics. Accessibility law needs captions on videos with spoken words; for
   *  YouTube/Vimeo, upload the captions there instead. */
  captions?: string;
  /** A post on another site (Instagram, Facebook…). When set, the tile opens
   *  it in a new tab instead of the popup. YouTube/Vimeo go in `full`. */
  link?: string;
  /** No loop file in /public/works: the tile shows only the poster (<slug>.jpg). */
  posterOnly?: boolean;
  /** Marks the one tile to watch first: a light that circles the tile's edge
   *  and a label in its top-left corner with this text, e.g. "Start here". */
  cue?: string;
  /** The one number or win worth seeing before the click, shown as a small tag
   *  on the tile: views, an award, a fund. Keep it short: "151K views". */
  highlight?: { icon: "views" | "likes" | "award"; text: string };
  /** Only where AI is the craft itself, not every edit that touched an AI
   *  tool: short labels for the badges at the tile's bottom right, e.g. "AI voiceover"
   *  or ["AI voiceover", "AI visuals"]. */
  ai?: string | string[];
};

/** Name of the site a `link` goes to, shown on the tile ("Instagram ↗"). */
export function linkSite(url: string) {
  const host = new URL(url).hostname.replace(/^www\.|^m\./, "");
  const known: Record<string, string> = {
    "instagram.com": "Instagram",
    "facebook.com": "Facebook",
    "fb.watch": "Facebook",
    "tiktok.com": "TikTok",
    "youtube.com": "YouTube",
    "youtu.be": "YouTube",
    "vimeo.com": "Vimeo",
    "drive.google.com": "Google Drive",
  };
  return known[host] ?? host;
}

// Mixtiles "likes" are the Facebook reactions on each post (read 2026-12-13).
export const works: Work[] = [
  { slug: "stacey-solomon-wedding", title: "Stacey Solomon × Mixtiles", description: "XL wedding tiles, from box to wall. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1559817612846408/", highlight: { icon: "likes", text: "24.9K likes" } },
  { slug: "adrielaa-unboxing", title: "Adrielaa × Mixtiles", description: "Spanish-language unboxing. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1542953724532797/", highlight: { icon: "likes", text: "12K likes" } },
  { slug: "nyc-mom-studio", title: "Family Studio", description: "AI family portraits, told by an NYC mom. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1612913324203503/", highlight: { icon: "likes", text: "23.2K likes" }, ai: "AI visuals" },
  { slug: "tia-mowry-christmas", title: "Tia Mowry × Mixtiles Photobooks", description: "Christmas photobook with a narrator voiceover. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1735516971943137/", ai: "AI voiceover" },
  { slug: "tammy-merecka-timelapse", title: "Tammy Merecka × Mixtiles", description: "Gallery wall timelapse. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1454451430049694/", highlight: { icon: "likes", text: "923 likes" } },
  { slug: "idea-dad-empty-wall", title: "The Idea Dad × Mixtiles", description: "A renter's empty wall, fixed without nails. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1468526701975500/", highlight: { icon: "likes", text: "1K likes" } },
  { slug: "fiona-growing-up", title: "Fiona × Mixtiles Photobooks", description: "A mom's photobook of her kids growing up. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1669125638582271/" },
  { slug: "national-parks", title: "National Parks", description: "AI travel posters, for people who aren't photographers. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", link: "https://www.facebook.com/100064545526008/posts/1634810598680442/", ai: "AI visuals" },
  { slug: "tia-mowry-god-vo", title: "This Is Tia Mowry", description: "God VO: a narrator talks about Tia, and she answers back. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/tia-mowry-god-vo.mp4", ai: "AI voiceover" },
  { slug: "rebecca-judd-wall", title: "Rebecca Judd × Mixtiles", description: "Celebrity gallery wall, shot in Australia. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/rebecca-judd-wall.mp4" },
  { slug: "tammin-sursok-photobook", title: "This Is Tammin Sursok", description: "God VO for Photo Books, shot in Australia. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/tammin-sursok-photobook.mp4", ai: "AI voiceover" },
  { slug: "homeinbloom-god-vo", title: "Home in Bloom × Mixtiles", description: "God VO with a trivia-show narrator, over a creator's gallery wall. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/homeinbloom-god-vo.mp4", ai: "AI voiceover" },
  { slug: "grandma-recipes-god-vo", title: "Grandma's Recipes", description: "God VO for AI recipe art. Mixtiles ad.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/grandma-recipes-god-vo.mp4", ai: ["AI voiceover", "AI visuals"] },
  { slug: "grandma-bailey", title: "Grandma Rita & Bailey", description: "Shot and edited for Shelly Dog.", year: "2026", category: "clients", size: "tall", link: "https://www.instagram.com/reel/DYcdeSHsZxK/", highlight: { icon: "views", text: "151K views" } },
  { slug: "video-editor-promo", title: "I'm a Video Editor", description: "Self-promo reel.", year: "2026", category: "social", size: "tall", link: "https://www.instagram.com/reel/DTdZRukjdMk/", cue: "Start here", highlight: { icon: "views", text: "63.1K views" } },
  { slug: "yalla-relocation", title: "Yalla Relocation", description: "Paris relocation series, episode 3.", year: "2026", category: "social", size: "tall", link: "https://www.instagram.com/reel/DffVqN7M9Yx/" },
  { slug: "pirate-catcalling", title: "In the End It Doesn't Matter", description: "A pirate on a motorbike, on catcalling.", year: "2026", category: "social", size: "tall", link: "https://www.instagram.com/reel/DbZ_ttMtoDF/" },
  { slug: "omri-harari-brown", title: "Omri Harari: Brown Suit", description: "Groom styling look. 22.7K views on Instagram.", year: "2026", category: "clients", size: "tall", link: "https://www.instagram.com/reel/Dd8dSJ2Nc4k/" },
  { slug: "omri-harari-blue", title: "Omri Harari: Light-Blue Suit", description: "Groom styling look. 22.5K views on Instagram.", year: "2026", category: "clients", size: "tall", link: "https://www.instagram.com/reel/DaTLjk3gDQF/" },
  { slug: "roomygo-vampire", title: "RoomyGo: Vampire", description: "From an ad series (Vampire, Pixie, Witch).", year: "2026", category: "clients", size: "tall", full: "/works/full/roomygo-vampire.mp4" },
  { slug: "ai-hackathon", title: "AI Templates Hackathon", description: "AI travel posters and AI voiceover.", year: "2026", category: "mixtiles", size: "tall", full: "/works/full/ai-hackathon.mp4", ai: ["AI voiceover", "AI visuals"] },
  { slug: "ninja-horse", title: "Ninja Horse", description: "Instagram reel.", year: "2025", category: "social", size: "tall", link: "https://www.instagram.com/reel/DQTyVC3itMv/" },
  { slug: "save-the-date", title: "Save The Date", description: "Our wedding save-the-date reel.", year: "2025", category: "social", size: "tall", link: "https://www.instagram.com/reel/DMvMfz0tliP/" },
  { slug: "kiki", title: "Kiki", description: "Documentary.", year: "2023", category: "films", size: "big", full: "/works/full/kiki.mp4", highlight: { icon: "award", text: "Audience Choice · Doc-Aviv" } },
  { slug: "vacuum", title: "Vacuum", description: "Short film.", year: "2024", category: "films", size: "wide", link: "https://www.instagram.com/stories/highlights/17900926971014610/", highlight: { icon: "award", text: "New Fund for Cinema & TV" } },
  { slug: "odd-or-pair", title: "Odd or Pair", description: "Short documentary. Bezalel.", year: "2022", category: "films", size: "wide", full: "https://vimeo.com/691631811", posterOnly: true },
  { slug: "dont-be-a-fish", title: "Don't Be a Fish", description: "Short film. Written, directed and edited.", year: "2022", category: "films", size: "wide", link: "https://www.instagram.com/p/CltwA9ZgbXn/" },
  { slug: "society-of-spectacles", title: "Society of Spectacles", description: "Video art. Bezalel.", year: "2021", category: "art", size: "wide", full: "https://www.youtube.com/watch?v=t7yNxYiTgnE" },
  { slug: "i-wish", title: "I WISH", description: "Video art. Bezalel.", year: "2021", category: "art", size: "wide", full: "https://www.youtube.com/watch?v=15r3xEG008I" },
  { slug: "love", title: "Love", description: "Video art. Love, through a partner's eyes. Bezalel.", year: "2023", category: "art", size: "wide", full: "/works/full/love.mp4" },
  { slug: "stream", title: "STREAM", description: "Video installation. Bezalel.", year: "2023", category: "art", size: "tall", link: "https://www.instagram.com/reel/CtaOmVQoz4O/" },
];

export const featuredWorks = featuredSlugs.map((slug) => works.find((w) => w.slug === slug)!);
