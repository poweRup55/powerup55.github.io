import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy policy — Yehonatan Koritny" };

// Every statement here describes what the site really does. Adding a form,
// analytics, an embed or anything kept in the browser means updating this page
// and `privacyUpdated` in content/site.ts.

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
const phone = (
  <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} dir="ltr">
    {site.phone}
  </a>
);
const github = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const vimeo = "https://vimeo.com/privacy";
const google = "https://policies.google.com/privacy";

const date = (lang: string) =>
  new Date(site.privacyUpdated).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" });

export default function Privacy() {
  return (
    <LegalPage
      he={
        <>
          <h1>מדיניות פרטיות</h1>
          <p>
            האתר הזה הוא תיק עבודות. אין בו טפסים, הרשמה, רכישות, כלי סטטיסטיקה או פרסום, והוא לא שומר עוגיות
            (cookies) משלו. אני לא מוכר מידע על אף אחד.
          </p>

          <h2>מי אחראי על האתר</h2>
          <p>
            {site.ownerHe}. דוא״ל: {mail}, טלפון: {phone}.
          </p>

          <h2>איזה מידע נאסף, ולמה</h2>
          <ul>
            <li>
              <strong>אחסון האתר.</strong> האתר מאוחסן ב-GitHub Pages. ‏GitHub רושמת ושומרת את כתובת ה-IP של
              המבקרים לצורכי אבטחה, לפי <a href={github}>מדיניות הפרטיות שלה</a>. אין לי גישה לרישומים האלה.
            </li>
            <li>
              <strong>הגדרה אחת בדפדפן שלכם.</strong> אם לחצתם על ״Pause videos״ או על ״Play videos״, הדפדפן זוכר
              את הבחירה (local storage, בשם motion-paused). היא נשארת במכשיר שלכם, לא נשלחת אליי, ואפשר למחוק
              אותה דרך הגדרות הדפדפן.
            </li>
            <li>
              <strong>פנייה אליי.</strong> אם תכתבו או תתקשרו, אקבל את הפרטים שתבחרו למסור, ואשתמש בהם כדי לענות
              לכם ולנהל את הקשר בינינו. תיבת הדואר שלי היא של Gmail, ולכן המיילים נשמרים אצל{" "}
              <a href={google}>Google</a>.
            </li>
          </ul>
          <p>
            אינכם חייבים על פי חוק למסור לי מידע, והדבר תלוי ברצונכם בלבד. אם לא תמסרו פרטי קשר, פשוט לא אוכל
            לחזור אליכם.
          </p>

          <h2>סרטונים וקישורים של אחרים</h2>
          <ul>
            <li>
              הסרטונים מתנגנים מהאתר הזה, חוץ מאחד: Odd or Pair נטען מ-Vimeo, ורק כשאתם פותחים אותו. אז Vimeo
              מקבלת את כתובת ה-IP ופרטים על הדפדפן שלכם. הנגן מוגדר במצב ״ללא מעקב״, ובמצב הזה Vimeo מצהירה שהיא
              שומרת רק עוגיות שנחוצות לאבטחת הנגן. עוגיות מביקורים קודמים שלכם ב-Vimeo עדיין עשויות להישלח אליה.
              ראו את <a href={vimeo}>מדיניות הפרטיות של Vimeo</a>.
            </li>
            <li>הקישור לאינסטגרם בעמוד About מוביל לאתר אחר, שחלה עליו מדיניות הפרטיות שלו.</li>
          </ul>

          <h2>למי המידע עובר</h2>
          <p>
            רק לספקים שהוזכרו כאן (GitHub, ‏Google ו-Vimeo), לפי התפקיד של כל אחד מהם, או לרשויות אם החוק מחייב
            אותי. הספקים האלה עשויים לשמור מידע מחוץ לישראל, כולל בארצות הברית.
          </p>

          <h2>כמה זמן המידע נשמר</h2>
          <p>
            התכתבויות נשמרות כל עוד הן נחוצות לטיפול בפנייה, לעבודה משותפת או לחובה חוקית. אפשר לבקש ממני למחוק
            אותן קודם.
          </p>

          <h2>הזכויות שלכם</h2>
          <p>
            לפי חוק הגנת הפרטיות, התשמ״א-1981, יש לכם זכות לעיין במידע שאני מחזיק עליכם, ולבקש לתקן או למחוק מידע
            שאינו נכון, שלם, ברור או מעודכן. אם דין אחר חל עליכם, למשל ה-GDPR באירופה, ייתכן שיש לכם זכויות
            נוספות. כדי לממש אותן כתבו אל {mail}. אפשר גם לפנות לרשות להגנת הפרטיות במשרד המשפטים.
          </p>

          <h2>מופיעים באחד הסרטונים?</h2>
          <p>
            אם אתם מופיעים בעבודה שבאתר, או מחזיקים בזכויות על משהו שמופיע בה, ויש לכם בקשה או התנגדות, כתבו לי
            עם שם העבודה ואבדוק את הפנייה בהקדם.
          </p>

          <p className="text-white/70">
            המדיניות עודכנה ב-{date("he-IL")}. אם האתר ישתנה, אעדכן את העמוד הזה ואת התאריך.
          </p>
        </>
      }
      en={
        <>
          <h1>Privacy policy</h1>
          <p>
            This site is a portfolio. It has no forms, accounts, purchases, analytics or advertising, and sets no
            cookies of its own. I do not sell anyone’s information.
          </p>

          <h2>Who is responsible</h2>
          <p>
            {site.owner}. Email: {mail}, phone: {phone}.
          </p>

          <h2>What is collected, and why</h2>
          <ul>
            <li>
              <strong>Hosting.</strong> The site is hosted on GitHub Pages. GitHub logs and stores visitors’ IP
              addresses for security purposes, under <a href={github}>its privacy statement</a>. I have no access to
              those logs.
            </li>
            <li>
              <strong>One setting in your browser.</strong> If you press “Pause videos” or “Play videos”, your browser
              remembers the choice (local storage, named motion-paused). It stays on your device, is not sent to me,
              and can be cleared in your browser settings.
            </li>
            <li>
              <strong>Contacting me.</strong> If you write or call, I receive the details you choose to give, and use
              them to reply and to manage our contact. My mailbox is on Gmail, so emails are stored with{" "}
              <a href={google}>Google</a>.
            </li>
          </ul>
          <p>
            You have no legal duty to give me any information; it is entirely up to you. Without contact details I
            simply cannot get back to you.
          </p>

          <h2>Other companies’ videos and links</h2>
          <ul>
            <li>
              Videos play from this site, except one: Odd or Pair loads from Vimeo, and only when you open it. Vimeo
              then receives your IP address and browser details. The player is set to “do not track”, in which Vimeo
              says it sets only the cookies needed to keep the player secure. Cookies from your earlier visits to
              Vimeo may still be sent to it. See <a href={vimeo}>Vimeo’s privacy policy</a>.
            </li>
            <li>The Instagram link on the About page leads to another site, with its own privacy policy.</li>
          </ul>

          <h2>Who receives it</h2>
          <p>
            Only the providers named here (GitHub, Google and Vimeo), each for its own part, or the authorities if the
            law requires it. These providers may store information outside Israel, including in the United States.
          </p>

          <h2>How long it is kept</h2>
          <p>
            I keep correspondence for as long as it is needed to handle your message, our work together or a legal
            duty. You can ask me to delete it sooner.
          </p>

          <h2>Your rights</h2>
          <p>
            Under Israel’s Protection of Privacy Law, 1981, you may see the information I hold about you, and ask me to
            correct or delete information that is not accurate, complete, clear or up to date. If another law applies
            to you, such as the GDPR in Europe, you may have further rights. To use them, write to {mail}. You can also
            contact the Israeli Privacy Protection Authority.
          </p>

          <h2>Are you in one of the videos?</h2>
          <p>
            If you appear in a work on this site, or hold rights in something shown in it, and have a request or an
            objection, email me the name of the work and I will look into it promptly.
          </p>

          <p className="text-white/70">
            Last updated {date("en-GB")}. If the site changes, I will update this page and the date.
          </p>
        </>
      }
    />
  );
}
