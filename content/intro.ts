// Intro settings. While `video` is null, a hand-made SVG clay head plays
// instead (placeholder).
//
// With a video, the clip plays centered on black (never cropped). If `packed`
// is set (picture on the top half, mouth mask on the bottom half, built by
// scripts/mouth-mask.py), the open mouth becomes a see-through window onto the
// site, which is already rendered underneath from `siteUnderAt` seconds.
// Without WebGL it falls back to `src` with a plain fade.
export type IntroVideo = {
  src: string;
  packed?: string;
  aspect: number; // width / height of the picture
  siteUnderAt: number; // s: start rendering the site under the intro
  // Push in on the mouth: starts at `from` s, and by `at` s the clip covers the
  // whole screen (it keeps growing after). `mouth` = where to push in, 0–1.
  pushIn: { from: number; at: number; mouth: { x: number; y: number } };
};

export const intro: { video: IntroVideo | null } = {
  // Take B, Seedance 2.5 final, 3s at 12fps, with sound (room tone, blink, inhale).
  video: {
    src: "/intro/head.mp4",
    packed: "/intro/head-packed.mp4",
    aspect: 936 / 1248,
    siteUnderAt: 0.6,
    pushIn: { from: 1.85, at: 2.5, mouth: { x: 0.5, y: 0.56 } },
  },
};
