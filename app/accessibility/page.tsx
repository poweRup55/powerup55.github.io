import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Accessibility statement — Yehonatan Koritny" };

const date = (lang: string) =>
  new Date(site.accessibilityChecked).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" });

function Contact({ he }: { he?: boolean }) {
  return (
    <ul>
      <li>{he ? `שם: ${site.ownerHe}` : `Name: ${site.owner}`}</li>
      <li>
        {he ? "דוא״ל: " : "Email: "}
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      {site.phone && (
        <li>
          {he ? "טלפון: " : "Phone: "}
          <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} dir="ltr">
            {site.phone}
          </a>
        </li>
      )}
    </ul>
  );
}

export default function Accessibility() {
  return (
    <LegalPage
      he={
        <>
          <h1>הצהרת נגישות</h1>
          <p>
            חשוב לי שכל אדם, כולל אנשים עם מוגבלות, יוכל לגלוש באתר הזה ולצפות בעבודות שבו בקלות ובנוחות.
          </p>

          <h2>רמת הנגישות</h2>
          <p>
            האתר נבנה במטרה לעמוד בתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013,
            ובתקן הישראלי ת״י 5568 ברמה AA, המבוסס על הנחיות WCAG של ארגון W3C.
          </p>
          <p>
            הבדיקה האחרונה נערכה ב-{date("he-IL")}: בדיקה עצמית, בכלי אוטומטי ובבדיקות ידניות בדפדפן. האתר לא
            נבדק על ידי מורשה נגישות, והבדיקה לא כללה את כל קוראי המסך והמכשירים.
          </p>

          <h2>מה נעשה באתר</h2>
          <ul>
            <li>אפשר לנווט בכל האתר באמצעות המקלדת בלבד, והרכיב שבפוקוס מסומן בבירור.</li>
            <li>בראש כל עמוד יש קישור ״דלג לתוכן״ (מופיע בלחיצה על Tab).</li>
            <li>כפתור ״Pause videos״ בעמוד העבודות ובעמוד About עוצר את הסרטונים וההנפשות שפועלים מעצמם, והבחירה נשמרת.</li>
            <li>אם במערכת ההפעלה מוגדרת ״הפחתת תנועה״, הסרטונים לא מתנגנים מעצמם וסרטון הפתיחה מדולג.</li>
            <li>סרטון הפתיחה קצר, ללא קול, ואפשר לדלג עליו בכפתור ״Skip״.</li>
            <li>לכל עבודה יש שם ותיאור טקסטואלי שקוראי מסך מקריאים.</li>
            <li>חלון הווידאו נסגר במקש Esc או בכפתור ״Close״, והפוקוס חוזר לעבודה שנפתחה.</li>
            <li>ברוב הסרטונים שיש בהם דיבור יש כתוביות צרובות, בעברית או באנגלית.</li>
            <li>הטקסטים שמעל תמונות וסרטונים מוצגים על רקע כהה כדי לשמור על ניגודיות, והאתר מתאים לתצוגה בנייד ולהגדלת טקסט.</li>
          </ul>

          <h2>סייגים לנגישות</h2>
          <p>למרות המאמצים, ייתכן שחלקים באתר עדיין אינם נגישים במלואם. אלה המגבלות הידועות:</p>
          <ul>
            <li>הכתוביות צרובות בתמונה, ולכן קוראי מסך לא מקריאים אותן ואי אפשר לשנות את הגודל או הצבע שלהן.</li>
            <li>בחלק מהסרטונים הכתוביות חלקיות או חסרות, ואין תיאור קולי או תמליל.</li>
            <li>הסרטון Odd or Pair מוצג בנגן של Vimeo, שהנגישות שלו אינה בשליטתי.</li>
            <li>תפריטי האתר ותיאורי העבודות כתובים באנגלית.</li>
          </ul>
          <p>אם אתם צריכים כתוביות, תמליל או תיאור של עבודה מסוימת, פנו אליי ואספק אותם ללא תשלום.</p>

          <h2>נתקלתם בבעיה? דברו איתי</h2>
          <p>
            אם נתקלתם בקושי בגלישה באתר או שיש לכם הצעה לשיפור, אשמח לשמוע. אטפל בפנייה בהקדם, ולא יאוחר מ-60 יום. כדאי לציין את
            העמוד, תיאור קצר של הבעיה ואת הדפדפן או הטכנולוגיה המסייעת שבה השתמשתם.
          </p>
          <Contact he />

          <p className="text-white/70">הצהרה זו עודכנה ב-{date("he-IL")}.</p>
        </>
      }
      en={
        <>
          <h1>Accessibility statement</h1>
          <p>
            I want everyone, including people with disabilities, to be able to use this site and watch the work on
            it.
          </p>

          <h2>Conformance</h2>
          <p>
            This site was built with the aim of meeting the Israeli Equal Rights for Persons with Disabilities
            (Service Accessibility Adjustments) Regulations, 2013, and Israeli Standard IS 5568 at level AA, which
            is based on the W3C Web Content Accessibility Guidelines (WCAG).
          </p>
          <p>
            It was last checked on {date("en-GB")}. This was a self-assessment, using an automated tool and manual
            checks in a browser. The site has not been audited by a licensed accessibility consultant, and the
            check did not cover every screen reader and device.
          </p>

          <h2>What is in place</h2>
          <ul>
            <li>The whole site works with a keyboard alone, with a clearly visible focus indicator.</li>
            <li>A “Skip to content” link at the top of every page (press Tab).</li>
            <li>A “Pause videos” button on the Work and About pages stops videos and animations that play by themselves, and remembers the choice.</li>
            <li>If your system asks for reduced motion, videos do not autoplay and the intro is skipped.</li>
            <li>The intro is short and silent, and can be skipped with the “Skip” button.</li>
            <li>Every work has a text title and description for screen readers.</li>
            <li>The video window closes with Esc or “Close”, and focus returns to the work you opened.</li>
            <li>Most videos with speech have subtitles in the picture, in Hebrew or English.</li>
            <li>Text over pictures and video sits on a dark background to keep its contrast, and the site works on mobile and with enlarged text.</li>
          </ul>

          <h2>Known limitations</h2>
          <p>Some parts of the site may still not be fully accessible. These are the limitations I know of:</p>
          <ul>
            <li>Subtitles are part of the picture, so screen readers cannot read them and their size and colour cannot be changed.</li>
            <li>Some videos have partial or no subtitles, and there are no audio descriptions or transcripts.</li>
            <li>Odd or Pair plays in Vimeo’s player, whose accessibility I do not control.</li>
            <li>The menus and work descriptions are in English only.</li>
          </ul>
          <p>If you need captions, a transcript or a description of any work, contact me and I will provide it free of charge.</p>

          <h2>Contact</h2>
          <p>If something on this site is hard to use, or you have a suggestion, please tell me which page it was and what browser or assistive technology you use. I will deal with it as soon as I can, and within 60 days at most.</p>
          <Contact />

          <p className="text-white/70">Last updated {date("en-GB")}.</p>
        </>
      }
    />
  );
}
