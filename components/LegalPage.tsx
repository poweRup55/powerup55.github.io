// Shared frame for the accessibility and privacy pages: Hebrew first (the
// statement Israeli law asks for), then English.
export default function LegalPage({ he, en }: { he: React.ReactNode; en: React.ReactNode }) {
  const prose =
    "max-w-2xl space-y-4 text-[15px] leading-relaxed text-white/85 [&_h1]:mb-6 [&_h1]:text-[clamp(1.5rem,3vw,2.2rem)] [&_h1]:leading-tight [&_h1]:text-white [&_h2]:mt-10 [&_h2]:text-[17px] [&_h2]:font-medium [&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:ps-5 [&_a]:underline [&_a]:underline-offset-4";
  return (
    <main id="main" className="mx-auto grid max-w-6xl gap-20 px-4 pb-16 pt-28 md:px-6 md:pt-40">
      <article lang="he" dir="rtl" className={prose}>
        {he}
      </article>
      <article lang="en" className={`${prose} border-t border-white/20 pt-16`}>
        {en}
      </article>
    </main>
  );
}
