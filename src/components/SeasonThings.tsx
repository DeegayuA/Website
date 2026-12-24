import type { CSSProperties, ReactNode } from "react";

/* The things that hang on the cable, or stand on it, on Sri Lankan festival
   days. Hanging things touch the cable at (0, 0) and go down, standing ones have
   their feet at y = 0. One unit is a sixteenth of an em, so the font size of the
   line sets the size of all of them. The colours --s1 to --s4 belong to the
   festival (globals.css) and outlines follow the theme. What is white, black or
   brown in real life has a fixed colour, so it looks the same on both pages. */

function Drawing({ box, children }: { box: string; children: ReactNode }) {
  const [, top, width, height] = box.split(" ").map(Number);
  return (
    <svg
      viewBox={box}
      style={{ width: `${width / 16}em`, height: `${height / 16}em`, "--feet": `${top / 16}em` } as CSSProperties}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const things = {
  "avurudu-sun": () => (
    <Drawing box="-48 0 96 118">
      <path d="M0 0v23" strokeWidth="1.2"/>
      <g className="season-spin">
      <path d="M2.8 43.6 12.4 32l.9 15Zm15 6.7 14.6-3.8-8.1 12.7ZM26 64.5 40 70l-14 5.5Zm-1.7 16.3 8.1 12.7-14.6-3.8ZM13.3 93l-.9 15-9.6-11.6Zm-16.1 3.4-9.6 11.6-.9-15Zm-15-6.7-14.6 3.8 8.1-12.7ZM-26 75.5-40 70l14-5.5Zm1.7-16.3-8.1-12.7 14.6 3.8Zm11-12.2 .9-15 9.6 11.6Z" fill="var(--s4)" strokeWidth="1.3"/>
      <path d="M-7 43c-2-7 7-10 7-20 4 4 9 11 7 20Zm17.2 1c2.5-6.8 12.4-3.3 18.2-11.4 .9 5.6 0 13.6-6.9 19.7Zm13.3 11c6.1-4.1 12 4.5 21.5 1.4-2.6 5.1-8 11-17.2 11.9Zm4.3 16.7c7.3.2 7.1 10.7 16.6 13.8-5 2.5-12.9 4.2-20.9-.5Zm-6.3 16c5.8 4.5-.6 12.8 5.3 20.9-5.6-.9-12.9-4.2-16.6-12.6ZM7 97c2 7-8 10-8 20-4-4-8-11-6-20Zm-17.2-1c-2.5 6.8-12.4 3.3-18.2 11.4-.9-5.6 0-13.6 6.9-19.7Zm-13.3-11c-6.1 4.1-12-4.5-21.5-1.4 2.6-5.1 8-11 17.2-11.9Zm-4.3-16.7c-7.3-.2-7.1-10.7-16.6-13.8 5-2.5 12.9-4.2 20.9.5Zm6.3-16c-5.8-4.5.6-12.8-5.3-20.9 5.6.9 12.9 4.2 16.6 12.6Z" fill="var(--s1)" strokeWidth="1.5"/>
      </g>
      <circle cx="0" cy="70" r="28" fill="var(--panel)"/>
      <circle cx="0" cy="70" r="24.8" stroke="var(--s1)" strokeWidth="2.6" strokeDasharray="0 5.2"/>
      <circle cx="0" cy="70" r="22" fill="var(--s2)"/>
      <g stroke="#2B323A" strokeWidth="1.3">
      <path d="M-15 65c3-5 9-5 12.5-1 .5 4 0 7-1 10 0 3 2.5 3 3.5 2 1 1 3.5 1 3.5-2m-1-10C6 60 12 60 15 65"/>
      <path d="M-14 69q4.5-4.5 9.5 0-5 3-9.5 0Zm28 0q-4.5-4.5-9.5 0 5 3 9.5 0Z" fill="#FBF6EE"/>
      <path d="M-9.3 68.4h0m18.6 0h0" strokeWidth="3"/>
      <path d="M-6 81q3-2 6-.7Q3 79 6 81q-6 5.5-12 0Z" fill="var(--s1)"/>
      </g>
      <path d="M0 53c2 3 2 6 0 7-2-1-2-4 0-7Z" fill="var(--s1)" stroke="none"/>
    </Drawing>
  ),
  "bilva-leaf": () => (
    <Drawing box="-20 0 40 60">
      <path d="M0 0V26"/>
      <path d="M0 15C6 10 18 15.5 17.5 36.5C14 33 2 27.5 0 15zM0 15C-6 10-18 15.5-17.5 36.5C-14 33-2 27.5 0 15zM0 25C-5 27-8.5 32.5-8.5 39.5-8.5 47.5-3.5 52.5 0 58.6 3.5 52.5 8.5 47.5 8.5 39.5 8.5 32.5 5 27 0 25z" fill="var(--s3)"/>
      <path d="M0 15C2 27.5 14 33 17.5 36.5C15 26 9 18 0 15zM0 15C-2 27.5-14 33-17.5 36.5C-15 26-9 18 0 15zM0 25V58.6C3.5 52.5 8.5 47.5 8.5 39.5 8.5 32.5 5 27 0 25z" fill="currentColor" stroke="none" opacity=".14"/>
      <path d="M2 16.5Q11 20 16 33M10.8 17.8L6 19.2L6 24.2M14.6 21.8L10 22.6L8.8 27M15.8 26.6L12.8 26.6L11.8 29.6M-2 16.5Q-11 20-16 33M-10.8 17.8L-6 19.2L-6 24.2M-14.6 21.8L-10 22.6L-8.8 27M-15.8 26.6L-12.8 26.6L-11.8 29.6M0 28V55.5M-5 35.5L0 31l5 4.5M-5.7 42.5L0 37.8l5.7 4.7M-4.3 49L0 45l4.3 4" stroke="var(--panel)" strokeWidth=".9"/>
      <path d="M-2.4 6h4.8M-2.4 8.6h4.8" stroke="var(--s1)"/>
    </Drawing>
  ),
  "brass-lamp": () => (
    <Drawing box="-32 -130 64 130">
      <g className="season-glow" fill="var(--s2)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="-82" r="33.6"/><circle cy="-82" r="28.2"/><circle cy="-82" r="22.8"/></g>
      <g fill="var(--s2)">
      <path d="M0-128c1.5 6 5.5 9 5.5 14 0 4-2.9 6-3.3 8h2.2c1.6 0 1.6 3.4 0 3.4l-2 .6.2 7c4 1 4 7 .4 8h3c1.8 0 1.8 3.6 0 3.6l-2 .4c.6 4 4 7 9 9l-5 5.5h-16l-5-5.5c5-2 8.4-5 9-9l-2-.4c-1.8 0-1.8-3.6 0-3.6h3c-3.6-1-3.6-7 .4-8l.2-7-2-.6c-1.6 0-1.6-3.4 0-3.4h2.2c-.4-2-3.3-4-3.3-8 0-5 4-8 5.5-14zM0-66h6l-2 2.5 2.4.5c1.6 0 1.6 3.4 0 3.4l-3 .6c.2 3 4.2 5 4 10-.2 4-3.4 5-3.8 7h2c1.6 0 1.6 3.4 0 3.4l-2.6.6.4 12h3.2c1.8 0 1.8 3.6 0 3.6l-1.6.4c1 7 8 9.5 13 10h7c1.6 0 1.6 3 0 3-1 4-4 4.5-6 4.6l2 3.5h-42l2-3.5c-2-.1-5-.6-6-4.6-1.6 0-1.6-3 0-3h7c5-.5 12-3 13-10l-1.6-.4c-1.8 0-1.8-3.6 0-3.6h3.2l.4-12-2.6-.6c-1.6 0-1.6-3.4 0-3.4h2c-.4-2-3.6-3-3.8-7-.2-5 3.8-7 4-10l-3-.6c-1.6 0-1.6-3.4 0-3.4l2.4-.5-2-2.5h6z"/>
      <path d="M0-69.4c2-2.6 5-4.8 10-5.2 6 .2 13-1.4 17.6-6.4-1.6 10-9.6 14-19.6 15h-16c-10-1-18-5-19.6-15 4.6 5 11.6 6.6 17.6 6.4 5 .4 8 2.6 10 5.2z"/>
      <g strokeWidth="1.2">
      <path className="season-flame" d="M-14-75c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M14-75c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M-25.5-80c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M25.5-80c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M0-73c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      </g>
      </g>
      <path d="M-10-74.5q1 5 5 8M10-74.5q-1 5-5 8M-18-12h36M-19-4.5h38" strokeWidth="1.2"/>
      <path d="M-20-73q2 3 5.5 4M-4-52c-.4 2 0 4 1 5.5M-2.5-117c-.6 1.5-.6 3-.2 4.5" stroke="#FBF6EE" strokeWidth="1.2"/>
      <path d="M-14-76.6c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM14-76.6c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM-25.5-81.6c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM25.5-81.6c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM0-74.6c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6Z" fill="#FBF6EE" stroke="none"/>
    </Drawing>
  ),
  "bulb-1": () => (
    <Drawing box="-14 0 28 38">
      <circle cx="2.2" cy="22" r="11.2" fill="var(--s1)" stroke="none" opacity=".25" className="season-blink"/>
      <g transform="rotate(-6)">
        <path d="M0 0V4" strokeWidth="1.2"/>
        <path d="M-3.6 10.5C-6.6 12.6-8 15.6-7.8 19.2-7.5 24.8-4.6 29.4-1.6 32.4Q0 33.8 1.6 32.4C4.6 29.4 7.5 24.8 7.8 19.2 8 15.6 6.6 12.6 3.6 10.5z" fill="var(--s1)"/>
        <circle cy="21" r="6" fill="#FBF6EE" stroke="none" opacity=".3" className="season-blink"/>
        <path d="M-4.4 15.4C-5.7 18.4-5 22-3.2 25" stroke="#FBF6EE" strokeWidth="1.5"/>
        <path d="M-3.6 4.4H3.6V10.5H-3.6z" fill="currentColor"/>
        <path d="M-3.2 7.4H3.2" stroke="var(--panel)" strokeWidth="1"/>
      </g>
    </Drawing>
  ),
  "bulb-2": () => (
    <Drawing box="-14 0 28 38">
      <circle cx="-1.5" cy="22" r="11.2" fill="var(--s2)" stroke="none" opacity=".25" className="season-blink"/>
      <g transform="rotate(4)">
        <path d="M0 0V4" strokeWidth="1.2"/>
        <path d="M-3.6 10.5C-6.6 12.6-8 15.6-7.8 19.2-7.5 24.8-4.6 29.4-1.6 32.4Q0 33.8 1.6 32.4C4.6 29.4 7.5 24.8 7.8 19.2 8 15.6 6.6 12.6 3.6 10.5z" fill="var(--s2)"/>
        <circle cy="21" r="6" fill="#FBF6EE" stroke="none" opacity=".3" className="season-blink"/>
        <path d="M-4.4 15.4C-5.7 18.4-5 22-3.2 25" stroke="#FBF6EE" strokeWidth="1.5"/>
        <path d="M-3.6 4.4H3.6V10.5H-3.6z" fill="currentColor"/>
        <path d="M-3.2 7.4H3.2" stroke="var(--panel)" strokeWidth="1"/>
      </g>
    </Drawing>
  ),
  "bulb-3": () => (
    <Drawing box="-14 0 28 38">
      <circle cx="1.1" cy="22" r="11.2" fill="var(--s3)" stroke="none" opacity=".25" className="season-blink"/>
      <g transform="rotate(-3)">
        <path d="M0 0V4" strokeWidth="1.2"/>
        <path d="M-3.6 10.5C-6.6 12.6-8 15.6-7.8 19.2-7.5 24.8-4.6 29.4-1.6 32.4Q0 33.8 1.6 32.4C4.6 29.4 7.5 24.8 7.8 19.2 8 15.6 6.6 12.6 3.6 10.5z" fill="var(--s3)"/>
        <circle cy="21" r="6" fill="#FBF6EE" stroke="none" opacity=".3" className="season-blink"/>
        <path d="M-4.4 15.4C-5.7 18.4-5 22-3.2 25" stroke="#FBF6EE" strokeWidth="1.5"/>
        <path d="M-3.6 4.4H3.6V10.5H-3.6z" fill="currentColor"/>
        <path d="M-3.2 7.4H3.2" stroke="var(--panel)" strokeWidth="1"/>
      </g>
    </Drawing>
  ),
  "bulb-4": () => (
    <Drawing box="-14 0 28 38">
      <circle cx="-2.6" cy="22" r="11.2" fill="var(--s4)" stroke="none" opacity=".25" className="season-blink"/>
      <g transform="rotate(7)">
        <path d="M0 0V4" strokeWidth="1.2"/>
        <path d="M-3.6 10.5C-6.6 12.6-8 15.6-7.8 19.2-7.5 24.8-4.6 29.4-1.6 32.4Q0 33.8 1.6 32.4C4.6 29.4 7.5 24.8 7.8 19.2 8 15.6 6.6 12.6 3.6 10.5z" fill="var(--s4)"/>
        <circle cy="21" r="6" fill="#FBF6EE" stroke="none" opacity=".3" className="season-blink"/>
        <path d="M-4.4 15.4C-5.7 18.4-5 22-3.2 25" stroke="#FBF6EE" strokeWidth="1.5"/>
        <path d="M-3.6 4.4H3.6V10.5H-3.6z" fill="currentColor"/>
        <path d="M-3.2 7.4H3.2" stroke="var(--panel)" strokeWidth="1"/>
      </g>
    </Drawing>
  ),
  "christmas-star": () => (
    <Drawing box="-38 0 76 116">
      <g className="season-glow" fill="var(--s3)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="48" r="38.1"/><circle cy="48" r="32"/><circle cy="48" r="25.8"/></g>
      <g className="season-tail" strokeWidth="2.6" strokeLinecap="butt">
      <path d="M-7.2 60c-1.8 14 .5 28-1.4 42M0 60c-1.4 14 1.2 28 0 53M7.2 60c-1 14 1.9 28 1.4 43" stroke="var(--s1)"/>
      <path d="M-3.6 60c-1.6 14 .8 28-.7 47M3.6 60c-1.2 14 1.6 28 .7 48" stroke="var(--s2)"/>
      </g>
      <path d="M0 0V12" strokeWidth="1.2"/>
      <g className="season-turn">
      <path d="M0 12l8.8 23.9 25.4 1-19.9 15.7 6.9 24.5-21.2-14.1-21.2 14.1 6.9-24.5-19.9-15.7 25.4-1z" fill="#FBF6EE"/>
      <path d="M0 15.1l8.1 21.8 23.2 .9-18.2 14.4 6.3 22.4-19.4-12.9-19.4 12.9 6.3-22.4-18.2-14.4 23.2-.9z" fill="var(--s3)" stroke="none" opacity=".68"/>
      <path d="M0 48l-8.1-11.1 8.1-21.8zM0 48l8.1-11.1 23.2 .9zM0 48l13.1 4.2 6.3 22.4zM0 48l0 13.7-19.4 12.9zM0 48l-13.1 4.2-18.2-14.4z" fill="var(--s3)" stroke="none"/>
      <path d="M0 29.9L0 12M17.2 42.4L34.2 36.9M10.6 62.6L21.2 77.1M-10.6 62.6L-21.2 77.1M-17.2 42.4L-34.2 36.9" strokeWidth="1.2"/>
      <path d="M0 46Q-5.4 37.6 0 31.5Q5.4 37.6 0 46zM1.9 47.4Q8.2 39.6 15.7 42.9Q11.6 49.9 1.9 47.4zM1.2 49.6Q10.5 53.2 9.7 61.3Q1.8 59.6 1.2 49.6zM-1.2 49.6Q-1.8 59.6-9.7 61.3Q-10.5 53.2-1.2 49.6zM-1.9 47.4Q-11.6 49.9-15.7 42.9Q-8.2 39.6-1.9 47.4z" fill="var(--s1)" stroke="#FBF6EE" strokeWidth="1.2"/>
      <circle cy="48" r="3.3" fill="var(--s3)" stroke="#FBF6EE" strokeWidth="1.2"/>
      </g>
    </Drawing>
  ),
  "clay-lamp-1": () => (
    <Drawing box="-31 -48 62 48">
      <g className="season-glow" fill="var(--s2)" fillOpacity=".4" stroke="none" opacity=".45"><circle cx="17" cy="-32" r="15.1"/><circle cx="17" cy="-32" r="12.7"/><circle cx="17" cy="-32" r="10.3"/></g>
      <path d="M-27-18C-22-24-3-25 8-21.5 12-20.3 16-20 20.5-21 15.5-16 7-13.5-4-13.5-16-13.5-25-14.5-27-18z" fill="var(--s2)"/>
      <path d="M-27-18C-28-8-20-1-12-.9H3C11-2 17-10 20.5-21 15.5-16 7-13.5-4-13.5-16-13.5-25-14.5-27-18z" fill="var(--s1)"/>
      <path d="M20.5-21C17-10 11-2 3-.9H-4C4-3 9-8 11.5-15 15-16.6 18-18.5 20.5-21z" fill="currentColor" stroke="none" opacity=".14"/>
      <path d="M-21.5-9.5h.1M-15-7.5h.1M-7.5-6.8h.1M0-7.2h.1M7-9.3h.1" stroke="var(--s2)" strokeWidth="2.6"/>
      <path d="M3-18c5 .3 10-.6 14-3" strokeWidth="1.2"/>
      <g className="season-flame"><path d="M17.5-21.5c-5.5 0-7.5-5.5-5.5-10.5 1.6-4 5-6.5 5.5-12.5 3.5 4 7 8.5 6.8 14.5-.1 5-2.6 8.5-6.8 8.5z" fill="var(--s2)"/><path d="M17.5-23.3c-2.5 0-3-3-2-5.5.8-1.8 2-2.8 2.3-5 1.5 2 2.8 3.8 2.7 6.5-.1 2.5-1.2 4-3 4z" fill="#FBF6EE" stroke="none"/></g>
    </Drawing>
  ),
  "clay-lamp-2": () => (
    <Drawing box="-31 -48 62 48">
      <g className="season-glow" fill="var(--s2)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="-29" r="15.7"/><circle cy="-29" r="13.2"/><circle cy="-29" r="10.6"/></g>
      <path d="M-26-18C-21-24-9-25 0-25S21-24 26-18C21-13.5 11-12.7 7-12.7 5-8.5-5-8.5-7-12.7-11-12.7-21-13.5-26-18z" fill="var(--s2)"/>
      <path d="M-26-18C-27-8-18-1-10-.9H10C18-1 27-8 26-18 21-13.5 11-12.7 7-12.7 5-8.5-5-8.5-7-12.7-11-12.7-21-13.5-26-18z" fill="var(--s1)"/>
      <path d="M26-18C27-8 18-1 10-.9H1C10-2 17-7 18-14.3 21-15 24-16.2 26-18z" fill="currentColor" stroke="none" opacity=".14"/>
      <path d="M-21-9q3 4.5 6.5 1.5 3 4.5 7 1.5 3.5 3.5 7.5 .4 4 3 7.5-.4 4 2.9 7-1.5 3.5 2.9 6.5-1.5" stroke="var(--s2)" strokeWidth="1.3"/>
      <path d="M0-12v-3" strokeWidth="1.4"/>
      <g className="season-flame"><path d="M0-15.5c-5.5 0-7.5-5.5-5.5-10.5 1.6-4 5-6.5 5.5-12.5 3.5 4 7 8.5 6.8 14.5-.1 5-2.6 8.5-6.8 8.5z" fill="var(--s2)"/><path d="M0-17.3c-2.5 0-3-3-2-5.5.8-1.8 2-2.8 2.3-5 1.5 2 2.8 3.8 2.7 6.5-.1 2.5-1.2 4-3 4z" fill="#FBF6EE" stroke="none"/></g>
    </Drawing>
  ),
  "crescent": () => (
    <Drawing box="-39 0 78 116">
      <g className="season-glow" fill="var(--s2)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="77" r="47"/><circle cy="77" r="39.5"/><circle cy="77" r="31.9"/></g>
      <path d="M0 0v41m10 2 .5 16" strokeWidth="1.2"/>
      <path d="M9.2 42.2a36 36 0 1 0 26.7 38.1A28.5 28.5 0 1 1 9.2 42.2Z" fill="var(--s2)"/>
      <path d="M-7.6 46.2a29.8 29.8 0 1 0 33.9 48.5" strokeWidth=".9"/>
      <path d="M-28.9 66.1a33.2 33.2 0 0 0 32.1 41.8" stroke="#FBF6EE" strokeWidth="3" strokeDasharray="0 6.7"/>
      <path d="M-25.7 59.8a32.8 32.8 0 0 1 10.5-12.3m25.3 59a32.8 32.8 0 0 0 14.6-7" stroke="#FBF6EE" strokeWidth="1.9" strokeDasharray="0 5.6"/>
      <path d="M10.5 59l-2.6 7.4-7.9.2 6.2 4.8L4 78.9l6.5-4.4 6.5 4.4-2.2-7.5 6.2-4.8-7.8-.2Z" fill="var(--s1)" strokeWidth="1.5"/>
      <path d="M10.5 70V59l2.7 7.4Zm0 0L21 66.6l-6.2 4.8Zm0 0 6.5 8.9-6.5-4.4Zm0 0L4 78.9l2.2-7.5Zm0 0L0 66.6l7.9-.2Z" fill="currentColor" fillOpacity=".25" stroke="none"/>
    </Drawing>
  ),
  "drummer": () => (
    <Drawing box="-28 -75 56 75">
      <g className="season-beat"><path d="M-6-52l-11 5-5 9M6-52l11 5 7-5" strokeWidth="4.4"/><path d="M-6-52l-11 5-5 9M6-52l11 5 7-5" stroke="#A4683F" strokeWidth="2"/></g>
      <path d="M-8-6v3c-2 0-5.5.5-6 2.2h9.5V-6M5-6l2 2.5L3.5-1C5 0 7-1 10-3L9-5.5M3-56.5l6.5 3C9.5-48 7-44 7-38H-7c0-6-2.5-10-2.5-15.5l7.5-3v-1c-1.5 0-3.4-.7-3.2-3.4l-1.6-.6L-5-65h9c.5 2 .5 4-1 6Z" fill="#A4683F" strokeWidth="1.5"/>
      <path d="M-7-38H7c1.5 11 4 21 4 31-4 1.5-8 .5-11-.5C-4-6-9-6-12.5-7-12-18-9-28-7-38Z" fill="#FBF6EE" strokeWidth="1.5"/>
      <path d="M-1-29c-2 9-4 16-5 21.5M5-29c1 9 1 16 1 21.5" stroke="var(--rule)" strokeWidth="1.2"/>
      <path d="M-11.7-10.5c4 1 7.7 1 11.7-.5 4 1 7.5 1.5 10.5.5" stroke="var(--s1)" strokeWidth="1.7"/>
      <path d="M-6-54c3 3 9 3 12 0" stroke="var(--s2)" strokeWidth="2"/>
      <path d="M-6.5-63.5c-3-2.5-2-7.5 1.5-9 4-2 9-1.5 11.5 2 2 3 1 6-.5 8-3-3-9-3.5-12.5-1Z" fill="#FBF6EE" strokeWidth="1.5"/>
      <path d="M-3.5-71.8c4 0 7.5 1.8 9.5 4.3" stroke="var(--rule)" strokeWidth="1.2"/>
      <path d="M-6.8-67.5C-3-69.5 2-68.5 5.8-64.5" stroke="var(--s1)" strokeWidth="1.9"/>
      <path d="M-3.3-62v.3" stroke="#2B323A" strokeWidth="1.5"/>
      <path d="M-6-30-7.5-18-3-17l2-13" fill="var(--s1)" strokeWidth="1.3"/>
      <path d="M-19-41c10-6.5 28-8 38-3q3 5.5 0 11c-10 5-28 6.5-38 3Z" fill="var(--s2)"/>
      <path d="M-17.5-38.5Q0-44 20-41m-36.8 5.5Q0-38 21-38.5m-38.5 6q17.5 1 37.5-3" strokeWidth=".9"/>
      <path d="M0-47q2.5 9.5 0 18.5" stroke="var(--s1)" strokeWidth="2.2"/>
      <path d="M-19-41q2.5 5.5 0 11-2.5-5.5 0-11Z" fill="#FBF6EE" strokeWidth="1.5"/>
    </Drawing>
  ),
  "eid-star": () => (
    <Drawing box="-13 0 26 64">
      <path d="M0 0v46" strokeWidth="1.2"/>
      <circle cx="0" cy="29" r="2.2" fill="var(--s1)" strokeWidth="1.2"/>
      <g className="season-twinkle">
      <path d="M0 39.5l3.4 3.4h4.7v4.7l3.4 3.4-3.4 3.4v4.7H3.4L0 62.5l-3.4-3.4h-4.7v-4.7l-3.4-3.4 3.4-3.4v-4.7h4.7Z" fill="var(--s2)"/>
      <path d="M3.4 42.9-8.1 54.4m16.2-6.8-11.5 11.5m0-16.2L8.1 54.4m-16.2-6.8L3.4 59.1" strokeWidth=".9"/>
      </g>
    </Drawing>
  ),
  "elephant": () => (
    <Drawing box="-65 -100 130 100">
      <path d="M-14-40c5 14 7 26 4 39H5C2-14 4-26 5-36m21 0c0 12-6 20-7 35h16c-1-15 5-25 7-35" fill="var(--rule)" fillOpacity=".6"/>
      <path d="M52-68c10 6 7 20 9 32"/>
      <path d="M-27-40c-2 10-7 18-8 28 0 5-2 8-2 11h15c0-4-1-7 0-12 2-9 8-15 12-23m44 0c4 10 7 16 7 24 0 6-1 8-1 11h16c0-4-1-8-1-12-1-9 1-17 1-27m-82-44c-3-9-11-13-17-10-7 3-9 11-10 18-4 7-7 16-7 26 0 16 4 32 14 33 6 0 9-5 8-10-1-2.5-4-2.5-5 0s-3 2.5-4 1c-3-5-3-12 2-20 3 4 8 2 10-1 4-3 7-6 10-8" fill="var(--rule)"/>
      <path d="M-28-84c10-4 24-7 36-6 20 1 34 6 42 17 7 10 9 23 7 37-25 5-55 5-84 0-5-14-5-34-1-48Zm2 0c-3-9-11-13-17-10-7 3-9 11-10 18-4 7-7 16-7 26 0 8 1 14 3 20 4-6 3-20 13-29 5-5 7-13 8-21" fill="var(--s3)"/>
      <path d="M-8-89c0 11 2 23 5 32 6 2 10 5 13 10 3-5 7-8 13-10 3-9 5-19 5-29q-18-5-36-3Z" fill="var(--s1)" strokeWidth="1.2"/>
      <g stroke="var(--s2)" className="season-lights">
      <path d="M-24-32.5c26 5 56 5 79 0" strokeWidth="2.8" strokeDasharray="0 6.6"/>
      <path d="M-26-41c28 5 58 5 79 1 1-12-1-22-7-30-4-6-8-9-14-12m-36-6c0 10 1 20 4 27.5 5 2 8 4.5 10 8 2-3.5 5-6 10-8C23-68 24-78 24-86m-36 1.5c-3 .5-6 1.5-9 2.5m-35.5 44C-54-48-52-56-46-62c4-4 5-8 5.5-13" strokeWidth="2.2" strokeDasharray="0 4.5"/>
      <path d="M16-74a6 6 0 1 0-12 0 6 6 0 1 0 12 0m-6 0h.1" strokeWidth="4" strokeDasharray="0 4.7"/>
      </g>
      <path d="M-34-3h8m19 0h8m21 0h8m13 0h8" stroke="#E9E1CF" strokeWidth="2.6" strokeDasharray="0 3.9"/>
      <path className="season-ear" d="M-38-83c5-7 15-7 21 1 5 8 2 18-3 23-2 4-3 8-5 12-7-4-13-12-14-22Z" fill="var(--rule)"/>
      <path d="M-33-82c6-2 11 3 13 10m-30.5 1q3.5-3.5 6.5 0-3.5 2.5-6.5 0ZM-56-27.5q2.5 0 4.5-2m-2 8q2.5-.5 4.5-3" strokeWidth="1.2"/>
      <path d="M-47.5-71.5h0M61-36c2 3 2 6 0 9-2-3-2-6 0-9Z" fill="currentColor" strokeWidth="2.6"/>
    </Drawing>
  ),
  "erabadu": () => (
    <Drawing box="-28 0 56 76">
      <path d="M0 0v18" strokeWidth="1.2"/>
      <path d="M0 19C-2 11-7 6-16 5c0 7 6 14 16 14Zm0 0C2 11 7 6 16 5c0 7-6 14-16 14Z" fill="var(--s3)" strokeWidth="1.4"/>
      <g fill="var(--s1)" strokeWidth="1.4" className="season-bloom">
      <path d="M2 24.6C11.7 29.9 24.3 25.7 24.7 12.9 21.9 19.4 8.4 18.4 2 24.6ZM-2 24.6C-11.7 29.9 -24.3 25.7 -24.7 12.9 -21.9 19.4 -8.4 18.4 -2 24.6Z"/>
      <path d="M1.9 25.7C7.3 34.9 19.8 37.7 26.5 27.3 20.9 31.3 10.3 23.7 1.9 25.7ZM-1.9 25.7C-7.3 34.9 -19.8 37.7 -26.5 27.3 -20.9 31.3 -10.3 23.7 -1.9 25.7Z"/>
      <path d="M1.3 26.5C1.5 36.7 10.8 44.8 20.9 39.6 14.6 40 9.2 28.7 1.3 26.5ZM-1.3 26.5C-1.5 36.7 -10.8 44.8 -20.9 39.6 -14.6 40 -9.2 28.7 -1.3 26.5Z"/>
      <path d="M.7 39.9C-2.2 48.5 2.8 58.9 12.7 58.4 7.4 56.2 6.4 44.6 .7 39.9ZM-.7 39.9C2.2 48.5 -2.8 58.9 -12.7 58.4 -7.4 56.2 -6.4 44.6 -.7 39.9Z"/>
      <path d="M0 73.5c-5.5-8-5.5-19 0-27 5.5 8 5.5 19 0 27Z"/>
      <path d="M0 19c-6 6-7 18 0 29 7-11 6-23 0-29Z"/>
      </g>
      <path d="M3 25.1Q16.7 28.6 26.4 19.4M-3 25.1Q-16.7 28.6 -26.4 19.4M2.5 26.6Q14.2 36.8 25.7 34.4M-2.5 26.6Q-14.2 36.8 -25.7 34.4M1.5 27.6Q8.6 41.5 17.2 47.8M-1.5 27.6Q-8.6 41.5 -17.2 47.8" stroke="var(--s2)" strokeWidth="1.2"/>
      <path d="M26.4 19.4h0M-26.4 19.4h0M25.7 34.4h0M-25.7 34.4h0M17.2 47.8h0M-17.2 47.8h0" stroke="var(--s2)" strokeWidth="2.8"/>
    </Drawing>
  ),
  "fanous": () => (
    <Drawing box="-25 0 50 112">
      <g className="season-glow" fill="var(--s2)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="69" r="26.9"/><circle cy="69" r="22.6"/><circle cy="69" r="18.2"/></g>
      <path d="M0 0v11m0 6v5" strokeWidth="1.2"/>
      <circle cx="0" cy="14" r="3" strokeWidth="1.5"/>
      <path className="season-tail" d="M0 101v3m-2.5 6 1.5-6h2l1.5 6M0 104v7" strokeWidth="1.2"/>
      <path d="M0 20c1 9 5 10 11 13.5 7 4 6.5 8.5 4.5 12.5H18l3.5 5H17l-4.5 34 3.5 5H9c-1 6-6 6-9 12-3-6-8-6-9-12h-7l3.5-5-4.5-34h-4.5l3.5-5h2.5c-2-4-2.5-8.5 4.5-12.5C-5 30-1 29 0 20Z" fill="var(--s1)"/>
      <path d="M-15.5 46h31M-17 51h34m-29.5 34h25M-9 90H9M0 25c-1 8-7 11-6 20.5M0 25c1 8 7 11 6 20.5" strokeWidth="1.1"/>
      <path d="M-7.4 82.5-9 63c0-4-2.5-5-3.3-8.5-1 3.5-3 4.5-2.5 8.5l3.4 19.5Zm14.8 0L9 63c0-4 2.5-5 3.3-8.5 1 3.5 3 4.5 2.5 8.5l-3.4 19.5Z" fill="var(--s2)" strokeWidth="1.1"/>
      <path d="M-4.8 82.5-6 63c0-4 4-5 6-8.5C2 58 6 59 6 63L4.8 82.5Z" fill="var(--panel)" strokeWidth="1.1"/>
      <path d="M0 73v3.5M-2.2 82.5v-5.5h4.4v5.5" fill="#FBF6EE" strokeWidth="1.1"/>
      <g className="season-flame"><path d="M0 60.5c3.2 4.7 4.5 7.5 3.1 10.5-1.5 2.5-4.7 2.5-6.2 0-1.3-3 2-6 3.1-10.5Z" fill="var(--s2)" strokeWidth="1.1"/><path d="M.2 66c1.4 2.2 1.9 3.7 1.3 5-.7 1.1-2.2 1.1-2.9 0-.5-1.4 1.2-2.7 1.6-5Z" fill="#FBF6EE" stroke="none"/></g>
    </Drawing>
  ),
  "full-moon": () => (
    <Drawing box="-100 -200 200 200">
      <g className="season-glow" stroke="var(--s2)" strokeWidth="7" opacity=".28">
      <circle cy="-100" r="81.5"/>
      <circle cy="-100" r="88.5" opacity=".6"/>
      <circle cy="-100" r="95.5" opacity=".3"/>
      </g>
      <circle cy="-100" r="78" fill="var(--s1)" stroke="var(--s2)" strokeWidth="1.2"/>
      <g fill="var(--s2)" stroke="none" fillOpacity=".42">
      <path d="M17-170c5-.5 6.5 5 3 9-6 6.5-13.5 11-18.5 16.5-1 1.5 0 1.5 1.5.8C11-148 20-152.5 28-152c7 1 7.5 8 2 11-9 4.5-19 6-25.5 11.5C1-125-1.5-119.5-5-114.5c-3 4.5-3 7.5 1 9C2-103.5 12-101 19-94c11 10 15 24 11 37-5 15-22 24-40 23s-36-16-43-34c-5-14 1-29 9-40 3-4 2-8 0-12-4-4-3-11 2-15 6-6 12-11 20-16 12-8 26-17.5 39-19Z"/>
      <path d="M-48-150c1-3 4-6.5 6.5-7.5s5.5 0 6 2-1 6-3 8.5-5.5 4-7.5 3-3-3-2-6ZM43-116c3.5-1.5 9 1 11.5 5s3 11 1 14.5-7 6-10.5 4.5-7-7-7.5-11.5 2-11 5.5-12.5ZM48-79c3-1 7-.5 8.5 2s0 8-2 10-6 2.5-8.5 1.2-3.5-4.5-3-7.2 2.5-5.5 5-6Z"/>
      <path d="M-42-84c3-6 9-9.5 15.5-9s13 5 16.5 11 5 14.5 2 20.5-9.5 10-15.5 9.5-12-6-15.5-12.5-6-13.5-3-19.5Z" fillOpacity=".28"/>
      </g>
      <path d="M-27-135h.1M6-74h.1M15-58h.1M0-46h.1" stroke="var(--s1)" strokeWidth="4.2"/>
      <path className="season-drift" d="M-104-50h84c5 0 5-8-1-9-1-8-12-10-16-4-4-11-21-12-25-1-6-5-15-1-15 6-7-2-14 1-17 3-9 0-15 5-10 5ZM4-112h74c5 0 4-7-1-8-1-6-9-7-12-3-3-9-17-10-21-1-5-4-12-1-12 5-6-1-11 0-14 2-8 0-19 5-14 5Z" fill="var(--panel)" stroke="var(--rule)" strokeWidth="1.2" opacity=".9"/>
    </Drawing>
  ),
  "hanging-lamp": () => (
    <Drawing box="-28 0 56 140">
      <g className="season-glow" fill="var(--s2)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="88" r="30.2"/><circle cy="88" r="25.4"/><circle cy="88" r="20.5"/></g>
      <path d="M0 0v3m0 7v7m0 7v7m0 7v6M0 2c-3.6 0-3.6 9 0 9s3.6-9 0-9m0 14c-3.6 0-3.6 9 0 9s3.6-9 0-9m0 14c-3.6 0-3.6 9 0 9s3.6-9 0-9" strokeWidth="1.5"/>
      <g fill="var(--s1)">
      <path d="M0 43c-7 0-7 11 0 11s7-11 0-11Zm0 2.8c3.2 0 3.2 5.4 0 5.4s-3.2-5.4 0-5.4Z"/>
      <path d="M0 54c3.8 0 4 5.4 1.5 6 4.3.8 7.1 4.3 6.7 8.8-.4 4.8-3.8 7.5-4.5 11.7.2 7 3.6 13 8.8 17.5l-6 6h-13l-6-6c5.2-4.5 8.6-10.5 8.8-17.5-.7-4.2-4.1-6.9-4.5-11.7-.4-4.5 2.4-8 6.7-8.8-2.5-.6-2.3-6 1.5-6Z"/>
      <path d="M0 105.6h6c-1.6 3.4-1 7 4 9h10.4c1.8 0 1.8 3.4 0 3.4-2.4 5-8.4 7.6-15.4 8 2 2 1 5-2.4 5.6-1 1.4-1.8 3.4-2.6 6-.8-2.6-1.6-4.6-2.6-6-3.4-.6-4.4-3.6-2.4-5.6-7-.4-13-3-15.4-8-1.8 0-1.8-3.4 0-3.4h10.4c5-2 5.6-5.6 4-9Z"/>
      <path d="M0 102.4c2-2.4 5-4.8 10-5.2 5 .2 10-1.2 14.4-6.2-1 9-8.4 13.4-17.4 14.6H-7c-9-1.2-16.4-5.6-17.4-14.6 4.4 5 9.4 6.4 14.4 6.2 5 .4 8 2.8 10 5.2Z"/>
      </g>
      <path d="M-10 97.5q1 5 5 8M10 97.5q-1 5-5 8M-20 114.7h40M-4 80.5h8" strokeWidth="1.2"/>
      <path d="M-18.5 98q2 3.2 5.5 4.5M-16 120.5q3 2 6.5 2.5M-5 66.5q-.8 2.5.3 4.8" stroke="#FBF6EE" strokeWidth="1.3"/>
      <g fill="var(--s2)" strokeWidth="1.2">
      <path className="season-flame" d="M-13 96.8c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M13 96.8c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M-22.5 92c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M22.5 92c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      <path className="season-flame" d="M0 99c-6 0-4-7 .6-15 3.6 7 5 15-.6 15Z"/>
      </g>
      <path d="M-13 95.2c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM13 95.2c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM-22.5 90.4c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM22.5 90.4c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6ZM0 97.4c-3 0-1.4-4 .2-6.6 1.6 2.6 2.8 6.6-.2 6.6Z" fill="#FBF6EE" stroke="none"/>
    </Drawing>
  ),
  "koha": () => (
    <Drawing box="-46 -56 92 90">
      <g className="season-bob">
      <path d="M-26-42.5-34-46.5-32.5-41Z" fill="var(--s1)" stroke="none"/>
      <path d="M-25-49.5C-31-53.5-38.5-53-43.5-47.5c6-.5 12.5 1 17.5 5-4.5-.7-9 .7-12 5 4 1.5 8 1.3 11.5 0" fill="#C3D0AC" strokeWidth="1.5"/>
      <path d="M-25.5-48.5C-22-54.5-15-55-9-53-1 -50 8-41 14-34 21-26 28-15 32-7 38 4 44 16 43.5 27 41 34 33 31 31 22 28 11 24 3 18.5-4.4 12-3 5-2.7-1-3-13-3.5-22-10-23.5-21c-.5-5-4.5-7-4.5-12 0-3 .7-6 2-9.5Z" fill="#2B323A"/>
      <path d="M-10.5-33C-5-39 7-34 16-25 23-18 29-11 33-3.5 20-3.5 6-8-2-14-8.5-19.5-12.5-27-10.5-33Z" fill="var(--rule)" fillOpacity=".35" stroke="none"/>
      <path d="M33-3.5C20-3.5 6-8-2-14-8.5-19.5-12.5-27-10.5-33M-6-28.5c5-1 9 1 11.5 6m-7 1.5c3 1.5 6 1.5 9 .5m0-6.5C16-21 22-14 26.5-7M8.5-15.5c4 3.5 8.5 6 13.5 8M28 1c5 8 8.5 16 10.5 25m-6-26c3.5 6 6 12 7.5 18" stroke="var(--rule)" strokeWidth="1.2"/>
      <circle cx="-18.5" cy="-45" r="2.9" fill="var(--s1)" stroke="none"/>
      <path d="M-18.5-45h0" stroke="#2B323A" strokeWidth="2.2"/>
      <path d="M-6-3-7-.5M-10.3 2.2c.2-1.8 1.6-2.7 3.3-2.7s3.1.9 3.3 2.7m-3.3-2.7v3.2M5-3 4-.5M.7 2.2C.9.4 2.3-.5 4-.5s3.1.9 3.3 2.7M4-.5v3.2" strokeWidth="1.4"/>
      </g>
      <path className="season-call" d="M-49-53q-4 5-1.500 11M-55-57q-7 9-2.500 19" stroke="var(--s1)"/>
    </Drawing>
  ),
  "kolam": () => (
    <Drawing box="-45 -37 90 37">
      <path d="M0-30.2C2.9-28.6 5.8-27 9-25.2S15.3-21.7 18.7-19.8S23.6-14 29.1-14S38.1-16.7 37.3-19.8S32-25.2 27-25.2S21.6-21.7 18.7-19.8S12.9-16 9.7-14S3.4-9.9 0-7.7S-4.6-.9 -10.5-.9S-20.6-4 -20.2-7.7S-13.1-11.9 -9.7-14S-3.2-17.9 0-19.8S6.1-23.4 9-25.2S17.7-27.5 17.4-30.2S13.1-34.9 8.4-34.9S2.9-31.9 0-30.2S-5.8-27 -9-25.2S-15.3-21.7 -18.7-19.8S-23.6-14 -29.1-14S-38.1-16.7 -37.3-19.8S-32-25.2 -27-25.2S-21.6-21.7 -18.7-19.8S-12.9-16 -9.7-14S-3.4-9.9 0-7.7S4.6-.9 10.5-.9S20.6-4 20.2-7.7S13.1-11.9 9.7-14S3.2-17.9 0-19.8S-6.1-23.4 -9-25.2S-17.7-27.5 -17.4-30.2S-13.1-34.9 -8.4-34.9S-2.9-31.9 0-30.2Z" strokeWidth="1.75" pathLength="1" className="season-draw"/>
      <path d="M-8.7-30.2h.1M8.7-30.2h.1M-28-19.8h.1M-9.3-19.8h.1M9.3-19.8h.1M28-19.8h.1M-10.1-7.7h.1M10.1-7.7h.1" stroke="var(--s3)" strokeWidth="3.6"/>
    </Drawing>
  ),
  "lotus-1": () => (
    <Drawing box="-36 0 72 92">
      <path d="M0 0v34" strokeWidth="1.2"/>
      <path d="M0 80c1.5 5 0 7.5-3 9.7" strokeWidth="4.2"/><path d="M0 80c1.5 5 0 7.5-3 9.7" stroke="var(--s2)" strokeWidth="1.7"/>
      <g fill="#FBF6EE" stroke="#2B323A" strokeWidth="1.5" className="season-bloom">
      <path d="M-6 72c-17-2-25-14-23-27 12 2 22 13 23 27Zm12 0c17-2 25-14 23-27C17 47 7 58 6 72Z"/>
      <path d="M-4 72c-14-8-18-24-12-36C-5 42 1 56-4 72Zm8 0c14-8 18-24 12-36C5 42-1 56 4 72Z"/>
      <path d="M0 72c-13-10-12-28 0-39 12 11 13 29 0 39Z"/>
      </g>
      <path d="M-13 63c0-16 26-16 26 0m-22.5 0C-9 52 9 52 9.5 63" stroke="var(--s3)" strokeWidth="2.2" strokeDasharray="0 3.3"/>
      <path d="M-6 59c0-4 12-4 12 0s-2 7-3 10h-6c-1-3-3-6-3-10Z" fill="var(--s3)" stroke="#2B323A" strokeWidth="1.2"/>
      <g fill="#FBF6EE" stroke="#2B323A" strokeWidth="1.5">
      <path d="M-3 80c-13 4-27-3-32-16 13-4 27 2 32 16Zm6 0c13 4 27-3 32-16-13-4-27 2-32 16Z"/>
      <path d="M-1 81c-13 0-19-9-19-20 10 1 18 9 19 20Zm2 0c13 0 19-9 19-20-10 1-18 9-19 20Z"/>
      <path d="M0 82c-10-4-11-13 0-21 11 8 10 17 0 21Z"/>
      </g>
      <path d="M0 36v10m-3-6-1.5 7M3 40l1.5 7m-19-7 4.5 9m-5.5-6 2.5 8m27.5-11-4.5 9m5.5-6-2.5 8m-39-3 8 7m-9-4 6 7m47-10-8 7m9-4-6 7m-53 7.5 10 3m-8 0 7 3m55-6-10 3m8 0-7 3m-40.5-8L-11 69m28.5-5.5L11 69M0 64v7m-3-4-.5 4.5M3 67l.5 4.5" stroke="var(--s1)" strokeWidth="1.2"/>
    </Drawing>
  ),
  "lotus-2": () => (
    <Drawing box="-24 0 48 84">
      <path d="M0 0v32" strokeWidth="1.2"/>
      <path d="M0 73c1.5 4 0 6.5-2.5 8.7" strokeWidth="4.2"/><path d="M0 73c1.5 4 0 6.5-2.5 8.7" stroke="var(--s2)" strokeWidth="1.7"/>
      <g fill="#FBF6EE" stroke="#2B323A" strokeWidth="1.5" className="season-bloom">
      <path d="M0 60c-9-8-8-20 0-29 8 9 9 21 0 29Z"/>
      <path d="M-1 74c-16-4-19-24-9-39 7 8 12 23 9 39Zm2 0c16-4 19-24 9-39-7 8-12 23-9 39Z"/>
      <path d="M0 75c-13-7-13-24 0-35 13 11 13 28 0 35Z"/>
      <path d="M-1 76c-10 1-18-6-20.5-17C-12 60-4 66-1 76Zm2 0c10 1 18-6 20.5-17C12 60 4 66 1 76Z"/>
      </g>
      <path d="M0 43v10m-3.2-6-1.5 7m7.9-7 1.5 7m-15.2-15 1 7m-3-3 .5 7m22.5-11-1 7m3-3-.5 7m-30.5 12 7.5 5.5M18.5 62 11 67.5" stroke="var(--s1)" strokeWidth="1.2"/>
    </Drawing>
  ),
  "palm-tassel": () => (
    <Drawing box="-20 0 40 110">
      <path d="M0 0v10" strokeWidth="1.2"/>
      <path className="season-tail" d="M-1.5 74c-.5 11-9.5 16-12 24l1.5 5 2.8-4.5 1.4 7.5 3.1-5.5 2.1 8.5 2.6-7 2.6 7 2.1-8.5 3.1 5.5 1.4-7.5L12 103l1.5-5C11 90 2 85 1.5 74Zm-7.7 24.5C-7.5 93-3 89-1.5 84m-3.2 16.5C-4 95-1.5 91-.7 87m.7 15V88m4.7 12.5C4 95 1.5 91 .7 87m8.5 11.5C7.5 93 3 89 1.5 84" fill="var(--s3)" strokeWidth="1.2"/>
      <path d="M0 40c4.6-5 15.5-2.3 15.5 4.6C13.2 50.5 4.6 47.8 0 40m0 0c-4.6-5-15.5-2.3-15.5 4.6C-13.2 50.5-4.6 47.8 0 40m0 11c4.2-4.5 14-2.1 14 4.2C11.9 60.5 4.2 58 0 51m0 0c-4.2-4.5-14-2.1-14 4.2 2.1 5.3 9.8 2.8 14-4.2m0 10c3.6-3.8 12-1.8 12 3.6C10.2 69.2 3.6 67 0 61m0 0c-3.6-3.8-12-1.8-12 3.6 1.8 4.6 8.4 2.4 12-3.6m0 9c3-3.2 10-1.5 10 3-1.5 3.8-7 2-10-3m0 0c-3-3.2-10-1.5-10 3 1.5 3.8 7 2 10-3" strokeWidth="3.8"/><path d="M0 40c4.6-5 15.5-2.3 15.5 4.6C13.2 50.5 4.6 47.8 0 40m0 0c-4.6-5-15.5-2.3-15.5 4.6C-13.2 50.5-4.6 47.8 0 40m0 11c4.2-4.5 14-2.1 14 4.2C11.9 60.5 4.2 58 0 51m0 0c-4.2-4.5-14-2.1-14 4.2 2.1 5.3 9.8 2.8 14-4.2m0 10c3.6-3.8 12-1.8 12 3.6C10.2 69.2 3.6 67 0 61m0 0c-3.6-3.8-12-1.8-12 3.6 1.8 4.6 8.4 2.4 12-3.6m0 9c3-3.2 10-1.5 10 3-1.5 3.8-7 2-10-3m0 0c-3-3.2-10-1.5-10 3 1.5 3.8 7 2 10-3" stroke="var(--s4)" strokeWidth="1.8"/>
      <path d="M0 9.5l3.2 5.7 6.3-1.7-1.7 6.3 5.7 3.2-5.7 3.2 1.7 6.3-6.3-1.7L0 36.5l-3.2-5.7-6.3 1.7 1.7-6.3L-13.5 23l5.7-3.2-1.7-6.3 6.3 1.7Z" fill="var(--s4)" strokeWidth="1.3"/>
      <path d="M0 19v-5.5m2.8 6.7 3.7-3.7M4 23h5.5m-6.7 2.8 3.7 3.7M0 27v5.5m-2.8-6.7-3.7 3.7M-4 23h-5.5m6.7-2.8-3.7-3.7" strokeWidth=".8"/>
      <circle cx="0" cy="23" r="3" fill="var(--s3)" strokeWidth="1.1"/>
    </Drawing>
  ),
  "pennant-1": () => (
    <Drawing box="-23 0 46 62">
        <path d="M-16.5 6L0 0L16.5 5.5" strokeWidth="1.2"/>
        <g className="season-wave">
      <path d="M-17 6.5C-11 8.5-5 5.5 1 7S11 8.5 17 6C15 22 18.5 38 14 59.5L3.5 48-7.5 60.5C-7 44-17.5 28-17 6.5z" fill="var(--s1)"/>
        <path d="M-7 7C-7.5 20-5 32 .5 43 0 30-2.5 18-1.5 6.5zM7 7.9C7.5 24 10.5 38 7 51.8L10.5 55.7C15 38 11.5 22 13 7.4z" fill="currentColor" stroke="none" opacity=".2"/>
        <path d="M1 18c2.2-3.6 9.2-3.3 9.2 3.2 0 6-5.8 8.4-7.7 12.8-.9 2.4-1.1 4.6-2.5 7.2.3-2.7.3-4.8-.5-7.2-1.7-4.4-7.7-6.8-7.7-12.8C-8.2 14.7-1.2 14.4 1 18Z" fill="var(--s4)" stroke="none"/>
        <path d="M1 18.5c.2 5.5.3 11 0 16.5M1.2 24.8c2.3-.5 4-1.7 5.3-3.6M1.2 29c1.6-.4 2.8-1.3 3.8-2.6M1.2 24.8c-2.3-.4-4.2-1.5-5.6-3.3M1.2 29c-1.7-.3-3.1-1.1-4.2-2.3" stroke="var(--s1)" strokeWidth=".9"/>
        <path d="M-7 7q-.2 4 .1 7.5M7 7.9q.1 4 .5 7" strokeWidth="1"/>
        <path d="M-14.2 11C-13.5 28-5.5 42-5 53.8L3.5 44.3L12 53.5C15.5 36 12.5 24 14.1 10.5" stroke="var(--s4)" strokeWidth="1" strokeDasharray="1.3 2"/>
      </g>
    </Drawing>
  ),
  "pennant-2": () => (
    <Drawing box="-23 0 46 62">
        <path d="M-16.5 6L0 0L16.5 5.5" strokeWidth="1.2"/>
        <g className="season-wave">
      <path d="M17 6.5C11 8.5 5 5.5-1 7S-11 8.5-17 6C-16 20-15.5 31-10 42-7 48.5-6.5 55-8.5 61-1.5 56.5 3 49 6.5 40 10 30 17.5 22 17 6.5z" fill="var(--s2)"/>
        <path d="M7 7C7.5 21 2 33-2 46-2 32 3 20 1.5 6.5zM-7 7.9C-8.5 24-5 38-5 50.5-6.5 40-13.5 24-13 7.4z" fill="currentColor" stroke="none" opacity=".2"/>
        <path d="M7 7C7.3 18 4 27 1 36M-7 7.9C-8 19-6.5 29-5.5 38.5" strokeWidth="1"/>
        <path d="M14.2 11C13.5 23 7 31 4 39.5 1.5 46-1.5 51-5 54.8-5 49.5-5.5 45.5-7.5 41-12.5 31-13.4 21-14.1 10.5" stroke="#FBF6EE" strokeWidth=".9" strokeDasharray="1.3 2"/>
      </g>
    </Drawing>
  ),
  "pennant-3": () => (
    <Drawing box="-23 0 46 62">
        <path d="M-16.5 6L0 0L16.5 5.5" strokeWidth="1.2"/>
        <g className="season-wave">
      <path d="M17 6C12 8 7 8 1 6.5S-11 5.5-17 7C-18 24-12.5 40-16 58.5L-4 49.5 6 61C9.5 46 13.5 26 17 6z" fill="var(--s3)"/>
        <path d="M9 7.6C7 22 6 36 1.8 53.5L-1.5 50C1.5 36 4.5 22 3.5 7.1zM-6 6.1C-8 20-5.5 32-6.5 45-9.5 32-13 20-11.5 6.2z" fill="currentColor" stroke="none" opacity=".2"/>
        <path d="M9 7.6C7.7 18 6.7 28 5 38M-6 6.1C-7.3 15-6.5 24-6.2 33" strokeWidth="1"/>
        <path d="M13.8 10.5C11 27 7.5 42 4.7 54.5L-3.8 45.5L-13 52.5C-10.8 38-15 25-14.8 11" stroke="#FBF6EE" strokeWidth=".9" strokeDasharray="1.3 2"/>
      </g>
    </Drawing>
  ),
  "pennant-4": () => (
    <Drawing box="-23 0 46 62">
        <path d="M-16.5 6L0 0L16.5 5.5" strokeWidth="1.2"/>
        <g className="season-wave">
      <path d="M-17 6C-12 8-7 8-1 6.5S11 5.5 17 7C17 23 10 32 6 41 2.5 49 .5 55.5-4.5 61-4 53-7 46-10 37-13.5 27-16 18-17 6z" fill="var(--s4)"/>
        <path d="M-9 7.6C-8 21-5 34-3 49-1.5 35-4 21-3.5 7.1zM6 6.1C7 19 2.5 30 1 42 5.5 31 12.5 19 11.5 6.2z" fill="currentColor" stroke="none" opacity=".2"/>
        <path d="M-9 7.6C-8.4 17-7 26-5.3 34.5M6 6.1C6.5 15 4.5 23 2.8 31" strokeWidth="1"/>
        <path d="M-14 10.5C-12.8 20-10.2 28-7.2 36.5-4.8 43-3 48-2.4 53 .5 48.5 2 44.5 3.7 40 7.5 31 13.6 23.5 14.3 11" stroke="#FBF6EE" strokeWidth=".9" strokeDasharray="1.3 2"/>
      </g>
    </Drawing>
  ),
  "pongal-pot": () => (
    <Drawing box="-45 -96 90 96">
      <path d="M-13-51c-9-11-16-27-15-42 9 7 16 25 15 42zc-12-5-25-15-30-30 13 2 25 13 30 30zc-9-10-24-11-31-1 11 3 22 6 31 1zM13-51c-1-17 5-34 14-43 2 15-4 31-14 43zc4-17 16-29 29-32-3 16-16 27-29 32zc9-11 24-13 31-3-10 5-22 8-31 3z" fill="var(--s2)"/>
      <path d="M-15-55q-9-14-12-33M-17-55q-13-9-23-23M-17-53q-12-5-24-1M15-55q2-16 11-34M17-55q7-14 22-25M17-53q12-6 24-2" stroke="var(--panel)" strokeWidth=".9"/>
      <path d="M-31-.9v-10h23v10zM8-.9v-10h23v10z" fill="var(--s4)" fillOpacity=".7"/>
      <path d="M-15-50c-8 3-13 12-13 21 0 13 12 21 28 21s28-8 28-21c0-9-5-18-13-21z" fill="var(--s4)"/>
      <path d="M15-50c8 3 13 12 13 21 0 13-12 21-28 21 14-5 21-13 21-23 0-8-2-15-6-19z" fill="currentColor" stroke="none" opacity=".14"/>
      <path d="M-17-57.5c1 3 1 5 2 7.5h30c1-2.5 1-4.5 2-7.5zM-20-62h40c2.5 0 2.5 4.5 0 4.5h-40c-2.5 0-2.5-4.5 0-4.5z" fill="var(--s4)"/>
      <path d="M-15-52q15 3.5 30 0M-19.8-26.6h.1M-10.3-25h.1M0-24.5h.1M10.3-25h.1M19.8-26.6h.1" stroke="var(--s3)" strokeWidth="2.5"/>
      <path className="season-boil" d="M-19-62c-2.5-6 4-11.5 10.5-10 3-5 13-4.5 15.5 0 7-1.5 14 4 12 10h-16c.5 3 .3 6-.5 9-.8 2.5-3.7 2.5-4.3 0-.5-2.5-.3-4-1.2-6-1 2-.9 4.5-1 7.5 0 4.5.6 8 0 12-.8 3.6-5 3.6-5.8 0-.8-7 .3-15-1.2-22.5z" fill="#FBF6EE" stroke="#2B323A"/>
      <g stroke="var(--rule)" strokeWidth="1.6"><path className="season-steam" d="M-5-79c-3-4 3-6 0-11"/><path className="season-steam" d="M6-80c-3-4 3-6 0-11"/></g>
      <path d="M-26.2-38.8q26.2 9.4 52.4 0M-26.2-35.8q3.2 10.3 6.4 2.7 4.8 9.8 9.5 1.6 5.1 9.2 10.3 .5 5.2 8.7 10.3-.5 4.7 8.2 9.5-1.6 3.2 7.6 6.4-2.7" stroke="var(--s3)" strokeWidth="1.2"/>
      <g className="season-flame"><path d="M0-1c-6 0-8-5-5.5-9.5 1 1.5 2 1.5 2.7.5 1-3.5 2.6-5 2.8-8 3.5 3.5 7 8 5.5 12.5-1 3-3 4.5-5.5 4.5z" fill="var(--s1)"/><path d="M.2-2.5c-2.6 0-2.9-2.6-1.5-4.7.9-1.3 1.5-2.2 1.7-3.6 1.6 1.7 2.7 3.5 2.5 5.5-.1 1.8-1.2 2.8-2.7 2.8Z" fill="#FBF6EE" stroke="none"/></g>
    </Drawing>
  ),
  "rain-drop": () => (
    <Drawing box="-8 0 16 24">
      <path d="M0 0v3"/>
      <path d="M0 3c3 6 6.5 8.5 6.5 13a6.5 6.5 0 0 1-13 0C-6.5 11.5-3 9 0 3Z" fill="var(--s2)"/>
      <path d="M-3.2 15.5c0 2 1.2 3.5 3 3.8" stroke="#FBF6EE" strokeWidth="1.5"/>
    </Drawing>
  ),
  "spark-1": () => (
    <Drawing box="-24 0 48 74">
      <g className="season-burst">
      <path d="M1.5 39.6q1.2-4.2 2.4-7.2M-1.5 39.6q-1.2-4.2-2.4-7.2M4.1 40.4q3.4-3.5 6.7-5.9M-4.1 40.4q-3.4-3.5-6.7-5.9M5.6 42.8q4.6-1.5 9.3-1.9M-5.6 42.8q-4.6-1.5-9.3-1.9M6.5 45.5q5.4 .8 10.8 2.7M-6.5 45.5q-5.4 .8-10.8 2.7M5.5 48.2q4.6 3 9.1 7.1M-5.5 48.2q-4.6 3-9.1 7.1M3.8 50.8q3.2 5.2 6.3 11.5M-3.8 50.8q-3.2 5.2-6.3 11.5M0 51.7q0 5.9 0 13" stroke="var(--s2)" strokeWidth="1.4"/>
      <path d="M4.8 30.1h.1M-4.8 30.1h.1M13.5 32.8h.1M-13.5 32.8h.1M18.6 40.8h.1M-18.6 40.8h.1M21.6 49.9h.1M-21.6 49.9h.1M18.3 58.8h.1M-18.3 58.8h.1M12.6 67.5h.1M-12.6 67.5h.1M0 70.5h.1" stroke="var(--s2)" strokeWidth="3.4"/>
      <path d="M2.8 40q1.4-2.2 2.9-3.9M-2.8 40q-1.4-2.2-2.9-3.9M5.7 41.1q2.9-1.7 5.7-2.8M-5.7 41.1q-2.9-1.7-5.7-2.8M6.4 44.2q3.2-.1 6.3 .3M-6.4 44.2q-3.2-.1-6.3 .3M7 47.3q3.5 1.4 7.1 3.5M-7 47.3q-3.5 1.4-7.1 3.5M4.9 49.8q2.5 2.7 4.9 6M-4.9 49.8q-2.5 2.7-4.9 6M2.2 52.2q1.1 3.9 2.1 8.4M-2.2 52.2q-1.1 3.9-2.1 8.4" stroke="var(--s1)" strokeWidth="1.3"/>
      </g>
      <path d="M0 0V45" strokeWidth="1.2"/>
      <path d="M0 45h.1" strokeWidth="3.6"/>
    </Drawing>
  ),
  "spark-2": () => (
    <Drawing box="-24 0 48 74">
      <g className="season-burst season-burst--top">
      <g stroke="var(--s3)" strokeWidth="1.4">
        <path d="M3.6 24.6C10 18 21.6 24 21.8 43M-3.6 24.6C-10 18-21.6 24-21.8 43M4 27.4C9 23.4 14.6 30 14.8 50M-4 27.4C-9 23.4-14.6 30-14.8 50M2.6 30.4C5.4 30 7.4 37 7.6 56M-2.6 30.4C-5.4 30-7.4 37-7.6 56"/>
        <path d="M21.8 47.6v9.5M-21.8 47.6v9.5M14.8 54.6v9.5M-14.8 54.6v9.5M7.6 60.6v9.5M-7.6 60.6v9.5" strokeWidth="2.8" strokeDasharray=".1 4.5"/>
      </g>
      <g stroke="var(--s1)" strokeWidth="1.4">
        <path d="M0 32V50"/>
        <path d="M0 54.8v9.5" strokeWidth="2.8" strokeDasharray=".1 4.5"/>
      </g>
      </g>
      <path d="M0 0V26" strokeWidth="1.2"/>
      <path d="M0 26h.1" strokeWidth="3.6"/>
    </Drawing>
  ),
  "spark-3": () => (
    <Drawing box="-24 0 48 74">
        <g className="season-burst">
      <path d="M0 53.8q0 5.9 0 12.4M-5.2 57.8q-1.4 3.1-2.8 6.4M-5.3 51q-4.4 3.5-8.9 7.7M-11.2 49.2q-3 .8-6 1.8M-6.1 45q-5-1.5-10.1-2.2M-7.4 39.4q-2-1.8-4.1-3.4M-1.6 41q-1.3-4.8-2.5-8.9M2.7 36.9q.7-2.5 1.4-4.8M4.3 42.4q3.6-3.6 7.2-6.4M10.5 43.8q2.8-.6 5.7-1M6.4 48.1q5.4 1.1 10.8 2.9M9.2 54.2q2.5 2.2 5 4.5M3 53q2.5 5.2 5 11.2" stroke="var(--s4)" strokeWidth="1.4"/>
        <path d="M0 71.6h.1M-10 69.1h.1M-17.8 62.3h.1M-21.4 52.6h.1M-20.2 42.3h.1M-14.3 33.8h.1M-5.2 29h.1M5.2 29h.1M14.3 33.8h.1M20.2 42.3h.1M21.4 52.6h.1M17.8 62.3h.1M10 69.1h.1" stroke="var(--s4)" strokeWidth="3.4"/>
        <path d="M-3.6 63.1h.1M-9.9 59.7h.1M-14 53.8h.1M-14.9 46.7h.1M-12.3 40h.1M-7 35.2h.1M7 35.2h.1M12.3 40h.1M14.9 46.7h.1M14 53.8h.1M9.9 59.7h.1M3.6 63.1h.1" stroke="var(--s1)" strokeWidth="2.2"/>
      </g>
      <path d="M0 0V47" strokeWidth="1.2"/>
        <path d="M0 47h.1" strokeWidth="3.6"/>
    </Drawing>
  ),
  "temple-flag": () => (
    <Drawing box="-20 0 40 56">
      <g className="season-wave">
      <path d="M-16.5 1h33c-2.5 12-7 22-10 31C4 40 1.5 47-4 54c0-8 0-14-2.5-22-3-10-8-19-10-31Z" fill="#FBF6EE" stroke="#2B323A" strokeWidth="1.5"/>
      <g stroke="none">
      <path d="M-15.7 1.7h5.8l1 6.3h-5.3Z" fill="#2F62B5"/>
      <path d="M-9.9 1.7h6.6l.3 6.3h-5.9Z" fill="#F2BE1A"/>
      <path d="M-3.3 1.7h6.6L3 8h-6Z" fill="#D8342F"/>
      <path d="M9.9 1.7h5.8L14.2 8H8.9Z" fill="#EB7400"/>
      </g>
      <path d="M-14.4 8.2h28.8" stroke="#2B323A" strokeWidth="1.2"/>
      <path d="M0 15c2-3 8.6-2.7 8.6 3.3 0 5.2-5.4 7.2-7.3 11.7-1 2.7-1.3 5.5-2.6 8.5.2-3.5.3-6-.3-8.5C-3.2 25.5-8.6 23.5-8.6 18.3-8.6 12.3-2 12 0 15Z" fill="var(--s3)" stroke="#2B323A" strokeWidth="1.2"/>
      <path d="M0 15.5c0 5 .2 10-.2 14.5M0 20c2-.5 3.7-1.5 5-3M.2 24.3c1.5-.5 2.8-1.3 4-2.6M0 20c-2-.5-3.7-1.5-5-3M.2 24.3c-1.7-.5-3-1.3-4.2-2.6" stroke="#2B323A" strokeWidth=".8"/>
      </g>
    </Drawing>
  ),
  "torch-bearer": () => (
    <Drawing box="-20 -93 40 93">
      <g className="season-glow" fill="var(--s4)" fillOpacity=".4" stroke="none" opacity=".45"><circle cx="-5.5" cy="-79" r="14.6"/><circle cx="-5.5" cy="-79" r="12.2"/><circle cx="-5.5" cy="-79" r="9.9"/></g>
      <path d="M6.5-47l-5 4-5-5" strokeWidth="4.4"/><path d="M6.5-47l-5 4-5-5" stroke="#A4683F" strokeWidth="2"/>
      <path d="M2.5-6v3c-2 0-5 .5-5.5 2.2h9v-5.7m6.5.5 2 2.5L11-1c1.5 1 3.5 0 6.5-2l-1-3m-9-44.5c-1 0-1.5.2-2 .5-3 5-2.5 12-2 18h10c0-6 3-12 1-17-1-1-2-1.3-3.5-1.5m-3.5 0v-1.3c-2 0-3.5-.7-3.3-3.4l-1.5-.6L4.5-59H13c.5 2 0 4-2 6v2.5" fill="#A4683F" strokeWidth="1.5"/>
      <path d="M3-33h11c1 9 3 18 3 26-3.5 1.5-6.5 0-9-.5C5.5-7 1.5-6-.5-7c.5-9 2-17 3.5-26Z" fill="var(--s1)" strokeWidth="1.5"/>
      <path d="M10-31c0 8-2.5 16-4.5 23" strokeWidth="1"/>
      <path d="M3-32.5h11M9.5-31l1.5 7" stroke="var(--s2)" strokeWidth="2"/>
      <path d="M3-58c-2.5-2-2-6.5 1.5-8 3-2 8-1.5 10 1.5 2 2.5 1 6-.5 7.5-2.5-2.5-7.5-3-11-1Z" fill="#FBF6EE" strokeWidth="1.5"/>
      <path d="M3-61.5c4-2 8 0 10.5 3M6-65.5c3.5 0 6.5 2 8 4.5" stroke="var(--rule)" strokeWidth="1.2"/>
      <path d="M6-56.5v.3" stroke="#2B323A" strokeWidth="1.5"/>
      <path d="M1-16-5.5-70" strokeWidth="2"/>
      <path d="M11.5-45l-2 8-11 2" strokeWidth="4.4"/><path d="M12-48 9.5-37l-11 2" stroke="#A4683F" strokeWidth="2"/>
      <g className="season-flame"><path d="M-10.5-75c-5-7 3-10 4-16.5C-.5-88 3.5-81-.5-75Z" fill="var(--s4)" strokeWidth="1.5"/><path d="M-7.5-76c-1-4 2-5 2.5-9 3 3 3.5 6 1.5 9Z" fill="#FBF6EE" stroke="none"/></g>
      <path d="M-12.5-76h14c-1 5-4 7-7 7s-6-2-7-7Zm5 0 1 6.5m3-6.5-1 6.5" fill="var(--s1)" strokeWidth="1.3"/>
    </Drawing>
  ),
  "tusker": () => (
    <Drawing box="-85 -150 170 150">
      <g className="season-glow" fill="var(--s2)" fillOpacity=".4" stroke="none" opacity=".45"><circle cx="11" cy="-125" r="26.9"/><circle cx="11" cy="-125" r="22.6"/><circle cx="11" cy="-125" r="18.2"/></g>
      <path d="M-36-46c-3 14-12 22-14 45h17c0-19 8-29 15-41m72 0c6 16 7 28 5 41h17c-4-13-2-29-6-45" fill="var(--rule)" fillOpacity=".6"/>
      <path d="M-27-46c1 20 1 34-2 45h18c-2-14-1-27 4-41m48 0c2 15-6 26-7 41h18c-2-17 7-27 13-43M-70-60c0 16 3 30 1 43-1 6-4 9-8 9-2 2-1 5 1 5 9 1 15-5 16-15 1-16 2-26 7-34 3 4 9 2 11-2 4-4 8-8 12-10v-30" fill="var(--rule)"/>
      <path d="M-34-100c12-4 28-6 42-6 22 0 42 5 53 18 9 10 13 28 10 47-31 5-71 5-105-1-6-14-6-40 0-58-4-10-11-14-18-10s-10 12-11 20c-4 8-7 18-7 30 0 10 1 18 2 26 5-8 6-28 16-36 5-5 8-14 10-22" fill="var(--s1)"/>
      <g stroke="var(--s2)" className="season-lights">
      <path d="M-32-38.7C0-33 40-33 70-37.7" strokeWidth="4" strokeDasharray="1.2 2.4" strokeLinecap="butt"/>
      <path d="M-32-47c32 6 72 6 98 1 2-14-1-30-9-39-11-12-31-16-49-16-10 0-18 1-26 2m-49 57c3-14 6-26 13-31 4-4 5-9 5.5-15M34-72a15 15 0 1 0-30 0 15 15 0 1 0 30 0" strokeWidth="2.3" strokeDasharray="0 4.7"/>
      <circle cx="19" cy="-72" r="8.4" strokeWidth="5.5" strokeDasharray="0 6.6"/>
      </g>
      <path d="M19-72h0M-47-3h9m12 0h9m54 0h9m16 0h9" stroke="#E9E1CF" strokeWidth="2.8" strokeDasharray="0 4.2"/>
      <path d="M-70-44.5c-5 2.5-10 .5-14-3.5 1 4 3.5 7 7 8.5M-59-57c-3 14-13 21-25 16 7 11 27 8 31-15q-3-5-6-1Z" fill="#FBF6EE" stroke="#2B323A"/>
      <path className="season-ear" d="M-45-98c5-8 17-8 24 1 6 9 3 21-3 27-2 5-3 10-6 14-8-4-15-14-16-26Z" fill="var(--rule)"/>
      <path d="M-40-97c7-2 13 3 15 11m-43 60q3 2 7 1m-7 5q3 2 7 1m1-65q4-4 8 0-4 3-8 0Z" strokeWidth="1.2"/>
      <path d="M-57-84.8h1v.6h-1ZM66-79c13 6 9 23 12 39 4 4 4 8 1 11-4-3-4-7-1-11-3-16 1-33-12-39" fill="currentColor"/>
      <path d="M-15-105c0-4 3-5 5-5h42c4 0 5 4 5 8-15-6-37-5-52-3Z" fill="var(--s4)"/>
      <path d="M-7-110v-3h36v3m-33-3v-15h4v15m22 0v-15h4v15m-24 0c4-2 1-9 9-11 8 2 5 9 9 11m-9-11v-2m-21-2h42v-3h-4c0-9-8-12-17-15-9 3-17 6-17 15h-4Zm21-18v-3" fill="var(--s2)"/>
    </Drawing>
  ),
  "vesak-bucket-1": () => (
    <Drawing box="-17 0 34 66">
      <g className="season-glow" fill="var(--s3)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="31" r="18.5"/><circle cy="31" r="15.5"/><circle cy="31" r="12.5"/></g>
      <g className="season-tail" strokeWidth="2" strokeLinecap="butt"><path d="M-6 44c-1.4 5 .6 9-.6 14M0 44v20M6 44c1.4 5-.6 9 .6 14" stroke="var(--s4)"/><path d="M-3 44c-1 6 .6 11-.4 17M3 44c1 6-.6 11 .4 17" stroke="var(--s3)"/></g>
      <path d="M0 0V8M-11.5 17.5C-11.5 11.5-6 8 0 8S11.5 11.5 11.5 17.5" strokeWidth="1.2"/>
      <path d="M-11.5 17.5Q0 14 11.5 17.5L13.2 20.3 11.5 23.1 13.2 25.9 11.5 28.7 13.2 31.5 11.5 34.3 13.2 37.1 11.5 39.9 13.2 42.7 11.5 45.5Q0 49.5-11.5 45.5L-13.2 42.7-11.5 39.9-13.2 37.1-11.5 34.3-13.2 31.5-11.5 28.7-13.2 25.9-11.5 23.1-13.2 20.3z" fill="var(--panel)"/>
      <path d="M-10.4 18.4q10.4-3.2 20.8 0l1.2 2.1-1.2 2.1q-10.4-3.2-20.8 0l-1.2-2.1zM-10.4 29.6q10.4-3.2 20.8 0l1.2 2.1-1.2 2.1q-10.4-3.2-20.8 0l-1.2-2.1zM-10.4 40.8q10.4-3.2 20.8 0l1.2 2.1-1.2 2.1q-10.4-3.2-20.8 0l-1.2-2.1z" fill="var(--s4)" stroke="none"/>
      <path d="M-10.4 24q10.4-3.2 20.8 0l1.2 2.1-1.2 2.1q-10.4-3.2-20.8 0l-1.2-2.1zM-10.4 35.2q10.4-3.2 20.8 0l1.2 2.1-1.2 2.1q-10.4-3.2-20.8 0l-1.2-2.1z" fill="var(--s3)" stroke="none"/>
      <path d="M-11.5 45.5Q0 42 11.5 45.5" strokeWidth="1.2"/>
    </Drawing>
  ),
  "vesak-bucket-2": () => (
    <Drawing box="-17 0 34 66">
      <g className="season-glow" fill="var(--s3)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="31" r="18.5"/><circle cy="31" r="15.5"/><circle cy="31" r="12.5"/></g>
      <g className="season-tail" strokeWidth="2" strokeLinecap="butt"><path d="M-6 44c-1.4 5 .6 9-.6 14M0 44v20M6 44c1.4 5-.6 9 .6 14" stroke="var(--s1)"/><path d="M-3 44c-1 6 .6 11-.4 17M3 44c1 6-.6 11 .4 17" stroke="var(--s3)"/></g>
      <path d="M0 0V7.5M-14 18C-13 11-6.5 7.5 0 7.5S13 11 14 18" strokeWidth="1.2"/>
      <path d="M-14.5 18.5Q0 14.5 14.5 18.5L10 45.5Q0 49-10 45.5z" fill="var(--panel)"/>
      <path d="M-12.5 19.6Q0 16.4 12.5 19.6L12 22.7Q0 19.6-12 22.7z" fill="var(--s1)" stroke="none"/>
      <path d="M-11.7 24.5Q0 21.4 11.7 24.5L8.8 43.4Q0 40.8-8.8 43.4z" fill="var(--s3)" stroke="none"/>
      <path d="M0 39.4C-3.6 35.4-3.4 30.6 0 26.4 3.4 30.6 3.6 35.4 0 39.4zM-1.6 39.4C-5.4 37.4-6.4 33.6-5.4 29.8-4.4 30.4-3.8 31-3.4 31.6-3.8 34.6-3.2 37.2-1.6 39.4zM1.6 39.4C5.4 37.4 6.4 33.6 5.4 29.8 4.4 30.4 3.8 31 3.4 31.6 3.8 34.6 3.2 37.2 1.6 39.4zM-3.2 39.4C-6.6 39.4-8.6 37.6-9 34.6-8.2 34.4-7.4 34.5-6.6 34.8-6 36.8-4.8 38.4-3.2 39.4zM3.2 39.4C6.6 39.4 8.6 37.6 9 34.6 8.2 34.4 7.4 34.5 6.6 34.8 6 36.8 4.8 38.4 3.2 39.4z" fill="var(--s1)" stroke="none"/>
      <path d="M-10 45.5Q0 42.4 10 45.5" strokeWidth="1.2"/>
    </Drawing>
  ),
  "vesak-lantern-1": () => (
    <Drawing box="-42 0 84 170">
        <g className="season-glow" fill="var(--s3)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="58" r="44.8"/><circle cy="58" r="37.6"/><circle cy="58" r="30.4"/></g>
        <g className="season-tail" strokeWidth="3.2" strokeLinecap="butt">
          <path d="M-12.9 82c-3.1 20-.1 37-2.4 60M-4.3 82c-2.1 25 .9 47-.8 76M4.3 82c-1.1 25 1.9 47 .8 75M12.9 82c-.1 20 2.9 38 2.4 62" stroke="var(--s1)"/>
          <path d="M-8.6 82c-2.6 23 .4 43-1.6 69M0 82c-1.6 27 1.4 51 0 82M8.6 82c-.6 23 2.4 43 1.6 70" stroke="var(--s3)"/>
        </g>
        <g className="season-turn">
      <path d="M-24.1 30.8L0 11V0M0 11L24.1 33.8" strokeWidth="1.2"/>
        <path d="M-33.8 60.2l9.7-29.4 33.8-2.3 14.4 5.3 9.7 22-9.7 29.4-33.8 2.3-14.4-5.3z" fill="var(--panel)"/>
        <g stroke="none">
          <path d="M9.7 31l21.8 24.7-21.7 21.7-21.8-24.6zM-23.9 35.5l7.7 17.3-8.1 24.6-7.7-17.2z" fill="var(--s1)"/>
          <path d="M15.5 32.5l7.3 2.7 5 11.2zM12.8 79.2l17.2-17.2-7 21zM-21.6 32.3l26.9-1.8-19.1 19.3zM-21.7 80.3l8-24.3 19.9 22.4z" fill="var(--s3)"/>
          <path d="M9.7 50.9q-3.8-7.2 0-13.6q3.9 6.9 0 13.6zM12.9 54.4q6.5-3.7 12.8 .8q-6.3 3.7-12.8-.8zM9.7 57.6q3.9 7.1 0 13.6q-3.8-6.9 0-13.6zM6.6 54q-6.5 3.7-12.8-.8q6.3-3.7 12.8 .8z" fill="#FBF6EE"/>
        </g>
        <path d="M13.8 50.1l2.8-2.7M13.8 58.8l2.8 3.1M5.6 58.3l-2.7 2.8M5.6 49.6l-2.7-3.1" stroke="#FBF6EE" strokeWidth="2"/>
        <path d="M9.7 28.5l24.1 27.3-24.1 24.1-24.1-27.2zM9.7 79.9l14.4 5.3M-14.4 52.7l-9.7-21.9M-24.1 82.2l9.7-29.5M-24.1 82.2l33.8-2.3" strokeWidth="1.2"/>
        <g strokeWidth="2" strokeLinecap="butt">
          <path d="M-37.4 64.2c-.7 6 .5 10-.3 15M-32.2 64.2c.7 6-.5 10 .3 15M32.2 59.8c-.7 6 .5 10-.3 15M37.4 59.8c.7 6-.5 10 .3 15" stroke="var(--s1)"/>
          <path d="M-34.8 62.2v20M34.8 57.8v20" stroke="var(--s3)"/>
        </g>
        <path d="M-33.8 60.2h.1M33.8 55.8h.1" strokeWidth="4.4"/>
      </g>
    </Drawing>
  ),
  "vesak-lantern-2": () => (
    <Drawing box="-42 0 84 170">
        <g className="season-glow" fill="var(--s3)" fillOpacity=".4" stroke="none" opacity=".45"><circle cy="58" r="44.8"/><circle cy="58" r="37.6"/><circle cy="58" r="30.4"/></g>
        <g className="season-tail" strokeWidth="3.2" strokeLinecap="butt">
          <path d="M-12.9 82c-3.1 20-.1 37-2.4 60M-4.3 82c-2.1 25 .9 47-.8 76M4.3 82c-1.1 25 1.9 47 .8 75M12.9 82c-.1 20 2.9 38 2.4 62" stroke="var(--s2)"/>
          <path d="M-8.6 82c-2.6 23 .4 43-1.6 69M0 82c-1.6 27 1.4 51 0 82M8.6 82c-.6 23 2.4 43 1.6 70" stroke="var(--s4)"/>
        </g>
        <g className="season-turn">
      <path d="M-24.1 33.8L0 11V0M0 11L24.1 30.8" strokeWidth="1.2"/>
        <path d="M-33.8 55.8l9.7-22 14.4-5.3 33.8 2.3 9.7 29.4-9.7 22-14.4 5.3-33.8-2.3z" fill="var(--panel)"/>
        <g stroke="none">
          <path d="M-9.7 31l21.7 21.8-21.8 24.6-21.7-21.7zM23.9 35.5l8.1 24.7-7.7 17.2-8.1-24.6z" fill="var(--s2)"/>
          <path d="M-5.3 30.5l26.9 1.8-7.8 17.5zM-6.2 78.4l19.9-22.4 8 24.3zM-22.8 35.2l7.3-2.7-12.3 13.9zM-23 83l-7-21 17.2 17.2z" fill="var(--s4)"/>
          <path d="M-9.7 50.9q-3.9-6.7 0-13.6q3.8 6.4 0 13.6zM-6.6 54q6.5-4.5 12.8-.8q-6.3 4.5-12.8 .8zM-9.7 57.6q3.8 6.7 0 13.6q-3.9-6.5 0-13.6zM-12.9 54.4q-6.5 4.5-12.8 .8q6.3-4.5 12.8-.8z" fill="#FBF6EE"/>
        </g>
        <path d="M-5.6 49.6l2.7-3.1M-5.6 58.3l2.7 2.8M-13.8 58.8l-2.8 3.1M-13.8 50.1l-2.8-2.7" stroke="#FBF6EE" strokeWidth="2"/>
        <path d="M-9.7 28.5l24.1 24.2-24.1 27.2-24.1-24.1zM14.4 52.7l9.7-21.9M24.1 82.2l-9.7-29.5M-9.7 79.9l33.8 2.3M-24.1 85.2l14.4-5.3" strokeWidth="1.2"/>
        <g strokeWidth="2" strokeLinecap="butt">
          <path d="M-37.4 59.8c-.7 6 .5 10-.3 15M-32.2 59.8c.7 6-.5 10 .3 15M32.2 64.2c-.7 6 .5 10-.3 15M37.4 64.2c.7 6-.5 10 .3 15" stroke="var(--s2)"/>
          <path d="M-34.8 57.8v20M34.8 62.2v20" stroke="var(--s4)"/>
        </g>
        <path d="M-33.8 55.8h.1M33.8 60.2h.1" strokeWidth="4.4"/>
      </g>
    </Drawing>
  ),
  "year-card": (digit?: string) => (
    <Drawing box="-22 0 44 78">
      <path d="M-14.6 21.6L18.4 19.6 20.6 71.6-12.6 73.8z" fill="var(--s1)" strokeWidth="1.2"/>
      <path d="M-17 21.5Q-17 20-15.5 20H15.5Q17 20 17 21.5V70.5Q17 72 15.5 72H-15.5Q-17 72-17 70.5z" fill="var(--panel)"/>
      <path d="M-11.5 26L0 0 11.5 26" strokeWidth="1.2"/>
      <path d="M-11.5 26h.1M11.5 26h.1" strokeWidth="3.6"/>
      <text className="season-digit season-flip" x="0" y="60.6" textAnchor="middle" stroke="none" fill="currentColor" fontSize="36" fontWeight="900">{digit}</text>
      <path d="M-16 49H16" stroke="var(--panel)" strokeWidth="1.6" strokeLinecap="butt"/>
      <path d="M-17 49h3.6M17 49h-3.6" strokeWidth="1.2"/>
    </Drawing>
  ),
} satisfies Record<string, (digit?: string) => ReactNode>;

export type ThingName = keyof typeof things;

/** `digit` is the figure on a year card */
export default function Thing({ name, digit }: { name: ThingName; digit?: string }) {
  return (things[name] as (digit?: string) => ReactNode)(digit);
}
