import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About — Yehonatan Koritny" };

const links = [
  { label: "Email", href: `mailto:${site.email}`, text: site.email },
  { label: "Phone", href: "tel:+972546545448", text: site.phone },
  { label: "Instagram", href: "https://instagram.com/yonatan_koritny", text: "@yonatan_koritny" },
];

const clients = [
  "Mixtiles",
  "June AI",
  "RoomyGo",
  "Agora",
  "Kan News (social)",
  "Omri Harari, stylist",
  "Shelly Dog Trainer",
  "Camp Barney Medintz",
  "The Secular Yeshiva",
  "Shakuf & The Seventh Eye",
  "Labor Party",
];

export default function About() {
  return (
    <main id="main" className="mx-auto grid min-h-dvh max-w-6xl grid-cols-1 gap-12 px-4 pb-16 pt-28 text-[15px] leading-relaxed tracking-tight md:grid-cols-12 md:px-6 md:pt-40">
      <section className="animate-[rise_0.9s_cubic-bezier(0.16,1,0.3,1)_both] md:col-span-7">
        <h1 className="text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.15] tracking-[-0.02em]">
          I&apos;m Yonatan, a video editor and content creator. I make social videos, ads and short
          films, and I like a cut that moves fast and still feels human.
        </h1>
        <div className="mt-8 max-w-xl space-y-4 text-white/60">
          <p>
            I have a double B.A. in Computer Science and Media, and more than seven years behind
            the timeline. I started with short films and documentaries at Bezalel, then moved into
            social content, where most of my work lives today.
          </p>
          <p>
            I edit, shoot, grade and design sound. I also use AI tools where they help: graphics,
            voiceover, fast variations. I like being involved from the first idea to the final
            export, so the video works for the platform it&apos;s made for.
          </p>
          <p>
            I work with brands, creators, nonprofits and filmmakers. Available for selected
            freelance projects.
          </p>
        </div>
      </section>

      <section className="grid content-start gap-10 text-[13px] [animation-delay:120ms] animate-[rise_0.9s_cubic-bezier(0.16,1,0.3,1)_both] md:col-span-4 md:col-start-9">
        <div className="-mb-2 w-44 md:w-52" aria-hidden>
          <video
            className="w-full mix-blend-screen motion-reduce:hidden"
            src="/about/head-float.mp4"
            poster="/about/head-float.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hidden w-full mix-blend-screen motion-reduce:block" src="/about/head-float.jpg" alt="" />
        </div>
        <div>
          <h2 className="mb-3 text-white/60">Selected clients</h2>
          <ul>{clients.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div>
          <h2 className="mb-3 text-white/60">Contact</h2>
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.label} className="flex gap-4">
                <span className="w-20 text-white/60">{l.label}</span>
                <a href={l.href} className="underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white">
                  {l.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
