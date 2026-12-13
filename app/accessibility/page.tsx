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
            האתר הונגש בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013,
            ולתקן הישראלי ת״י 5568 ברמה AA, המבוסס על הנחיות WCAG 2.0 של ארגון W3C.
          </p>

          <h2>מה נעשה באתר</h2>
          <ul>
            <li>אפשר לנווט בכל האתר באמצעות המקלדת בלבד, והרכיב שבפוקוס מסומן בבירור.</li>
            <li>בראש כל עמוד יש קישור ״דלג לתוכן״ (מופיע בלחיצה על Tab).</li>
            <li>כפתור ״Pause videos״ בראש עמוד העבודות עוצר את כל הסרטונים שמתנגנים מעצמם, והבחירה נשמרת.</li>
            <li>אם במערכת ההפעלה מוגדרת ״הפחתת תנועה״, הסרטונים לא מתנגנים מעצמם וסרטון הפתיחה מדולג.</li>
            <li>את סרטון הפתיחה אפשר לדלג בכפתור ״Skip״, והוא מוצג רק בביקור הראשון.</li>
            <li>לכל עבודה יש שם ותיאור טקסטואלי שקוראי מסך מקריאים.</li>
            <li>חלון הווידאו נסגר במקש Esc או בכפתור ״Close״, והפוקוס חוזר לעבודה שנפתחה.</li>
            <li>הטקסטים באתר עומדים בדרישות ניגודיות הצבעים, והאתר מתאים לתצוגה בנייד ולהגדלת טקסט.</li>
          </ul>

          <h2>סייגים לנגישות</h2>
          <p>
            למרות המאמצים, ייתכן שחלקים באתר עדיין אינם נגישים במלואם. בפרט, חלק מהעבודות הן סרטונים שהופקו
            עבור לקוחות, וייתכן שאין בהם עדיין כתוביות. סרטונים המוטמעים מ-YouTube או מ-Vimeo מוצגים בנגן
            של אותם אתרים. אם אתם צריכים כתוביות, תמליל או תיאור של עבודה מסוימת, פנו אליי ואשמח לספק אותם.
          </p>

          <h2>נתקלתם בבעיה? דברו איתי</h2>
          <p>
            אם נתקלתם בקושי בגלישה באתר או שיש לכם הצעה לשיפור, אשמח לשמוע ולטפל בהקדם. כדאי לציין את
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
            This site was built to meet the Israeli Equal Rights for Persons with Disabilities (Service
            Accessibility Adjustments) Regulations, 2013, and Israeli Standard IS 5568 at level AA, which is based
            on the W3C Web Content Accessibility Guidelines (WCAG) 2.0.
          </p>

          <h2>What is in place</h2>
          <ul>
            <li>The whole site works with a keyboard alone, with a clearly visible focus indicator.</li>
            <li>A “Skip to content” link at the top of every page (press Tab).</li>
            <li>A “Pause videos” button on the work page stops every autoplaying video, and remembers the choice.</li>
            <li>If your system asks for reduced motion, videos do not autoplay and the intro is skipped.</li>
            <li>The intro can be skipped with the “Skip” button, and is shown on the first visit only.</li>
            <li>Every work has a text title and description for screen readers.</li>
            <li>The video window closes with Esc or “Close”, and focus returns to the work you opened.</li>
            <li>Text meets colour contrast requirements, and the site works on mobile and with enlarged text.</li>
          </ul>

          <h2>Known limitations</h2>
          <p>
            Some works are client videos that may not have captions yet, and videos embedded from YouTube or Vimeo
            play in those sites’ players. If you need captions, a transcript or a description of any work, contact
            me and I will provide it.
          </p>

          <h2>Contact</h2>
          <p>If something on this site is hard to use, or you have a suggestion, please let me know:</p>
          <Contact />

          <p className="text-white/70">Last updated {date("en-GB")}.</p>
        </>
      }
    />
  );
}
