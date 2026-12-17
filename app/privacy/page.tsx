import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy — Yehonatan Koritny" };

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function Privacy() {
  return (
    <LegalPage
      he={
        <>
          <h1>מדיניות פרטיות</h1>
          <p>האתר הזה הוא תיק עבודות. הוא לא אוסף עליכם מידע אישי, ואין בו טפסים, הרשמה או כלי מעקב ופרסום.</p>
          <ul>
            <li>
              הדפדפן שלכם שומר שתי הגדרות קטנות של האתר: אם כבר ראיתם את סרטון הפתיחה, ואם עצרתם את הסרטונים. המידע
              הזה נשאר אצלכם ולא נשלח לשום מקום.
            </li>
            <li>כמו בכל אתר, שרת האחסון רושם מידע טכני (כמו כתובת IP וסוג הדפדפן) לצורכי אבטחה ותפעול.</li>
            <li>
              הסרטונים מתנגנים מהאתר הזה. סרטון אחד (Odd or Pair) נטען מ-Vimeo, רק כשאתם פותחים אותו, ועליו חלה
              מדיניות הפרטיות של Vimeo. על הקישור לאינסטגרם בעמוד About חלה מדיניות הפרטיות של אינסטגרם.
            </li>
            <li>אם תכתבו לי במייל, אשתמש בפרטים רק כדי לענות לכם.</li>
          </ul>
          <p>לשאלות, או לבקשה לעיין במידע עליכם או למחוק אותו: {mail}</p>
        </>
      }
      en={
        <>
          <h1>Privacy</h1>
          <p>
            This site is a portfolio. It does not collect personal information, and has no forms, accounts,
            analytics or advertising trackers.
          </p>
          <ul>
            <li>
              Your browser keeps two small settings for this site: whether you have seen the intro, and whether you
              paused the videos. They stay on your device and are never sent anywhere.
            </li>
            <li>Like any website, the hosting provider logs technical data (such as IP address and browser) for security and operations.</li>
            <li>
              Videos play from this site. One (Odd or Pair) loads from Vimeo, only when you open it, under Vimeo’s
              privacy policy. The Instagram link on the About page is under Instagram’s.
            </li>
            <li>If you email me, I use your details only to reply.</li>
          </ul>
          <p>Questions, or a request to see or delete information about you: {mail}</p>
        </>
      }
    />
  );
}
