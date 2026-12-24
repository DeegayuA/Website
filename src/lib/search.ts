/* The search of the website. It runs in the browser on the list of
   /search.json (data/search.ts), so nothing a visitor types leaves the page. */

export interface SearchItem {
  kind: "page" | "project" | "chapter" | "work" | "study" | "award" | "service" | "contact";
  title: string;
  /** What it is or where it stands, shown beside the title */
  place: string;
  href: string;
  text: string;
  /** Technologies and skills, shown when one of them is what was found */
  tech?: string;
  /** Other words people may type for it, never shown */
  words?: string;
  /** Shown before anything is typed */
  first?: true;
}

export interface SearchAnswer {
  hits: { item: SearchItem; piece: string }[];
  /** The words that were looked for, to mark them */
  words: string[];
  /** What was looked for instead of a word with a typing mistake */
  instead?: string;
  /** Words that stand nowhere on the site */
  missing?: string;
}

const fields = ["title", "words", "tech", "place", "text"] as const;
type Field = (typeof fields)[number];

/** Points for a word found inside a word, at the start of one, and as a whole one */
const POINTS: Record<Field, [number, number, number]> = {
  title: [6, 11, 18],
  words: [0, 6, 10],
  tech: [2, 6, 10],
  place: [1, 2, 4],
  text: [0, 2, 4], // "rust" is not what "trust" is about
};
const KIND: Partial<Record<SearchItem["kind"], number>> = { page: 6, project: 5, service: 3, contact: 3 };

/** Left out when the visitor typed other words as well */
const SMALL = new Set(
  "a about an and are at build can did do does for from get has have he his how i in is it know looking make me much my need no of on or our show tell the this to want was what when where which who why will with you your".split(" "),
);

/** Small letters without accents. The length stays the same, so a place in the
    folded text is the same place in the text. */
const fold = (text: string) =>
  text
    .toLowerCase()
    .replace(/\u00a0/g, " ")
    .replace(/[\u00e0-\u024f]/g, (letter) => letter.normalize("NFD")[0]);

const split = (text: string) =>
  (fold(text).match(/\.?[\p{L}\p{N}][\p{L}\p{M}\p{N}.+#@']*/gu) ?? []).map((word) => word.replace(/[.'@]+$/, ""));

const isLetter = (letter: string) => /[\p{L}\p{N}]/u.test(letter);

interface Place {
  at: number;
  length: number;
  /** 0: inside a word, 1: at the start of one, 2: a whole word */
  grade: 0 | 1 | 2;
}

/** Every place of a word in a folded text. "Robots" also finds "robot". */
function places(text: string, word: string): Place[] {
  const found: Place[] = [];
  const look = (part: string, whole: boolean) => {
    for (let at = text.indexOf(part); at >= 0; at = text.indexOf(part, at + part.length)) {
      const starts = !isLetter(text.charAt(at - 1));
      const grade = starts ? (isLetter(text.charAt(at + part.length)) ? 1 : 2) : 0;
      // Two letters inside a longer word mean nothing: the "ai" in "main"
      if (whole ? grade === 2 : starts || part.length > 2) found.push({ at, length: part.length, grade });
    }
  };
  look(word, false);
  if (word.length > 3 && word.endsWith("s")) look(word.slice(0, -1), true);
  return found;
}

const best = (all: Place[]) =>
  all.reduce<Place | undefined>((top, place) => (top && top.grade >= place.grade ? top : place), undefined);

/** Letters that are wrong, missing, too many or swapped between a typed word and
    another one, or only the start of the other one */
function mistakes(typed: string, word: string, start: boolean) {
  let before: number[] = [];
  let row = Array.from({ length: typed.length + 1 }, (_, i) => i);
  let least = Infinity;
  for (let i = 1; i <= word.length; i++) {
    const next = [i];
    for (let j = 1; j <= typed.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (word[i - 1] === typed[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && word[i - 1] === typed[j - 2] && word[i - 2] === typed[j - 1])
        next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    [before, row] = [row, next];
    least = Math.min(least, row[typed.length]);
  }
  return start ? least : row[typed.length];
}

/** About 150 letters of a text, with the found word near the start */
function pieceOf(text: string, at: number) {
  const from = at < 70 ? 0 : Math.min(at, text.indexOf(" ", at - 50) + 1);
  const to = from + 150 < text.length ? text.lastIndexOf(" ", from + 150) : text.length;
  return `${from ? "… " : ""}${text.slice(from, to)}${to < text.length ? " …" : ""}`;
}

/** Cuts a text at the found words: every second piece is one of them */
export function cut(text: string, words: string[]): string[] {
  const folded = fold(text);
  const all = words
    .flatMap((word) => places(folded, word))
    .sort((a, b) => a.at - b.at || b.length - a.length);
  const pieces: string[] = [];
  let done = 0;
  for (const { at, length } of all) {
    if (at < done) continue;
    pieces.push(text.slice(done, at), text.slice(at, at + length));
    done = at + length;
  }
  return [...pieces, text.slice(done)];
}

/** Makes a list ready and returns the function that searches it */
export function searcher(items: SearchItem[]) {
  const rows = items.map((item) => ({
    item,
    folded: Object.fromEntries(fields.map((field) => [field, fold(item[field] ?? "")])) as Record<Field, string>,
  }));

  /** Every word of the site with its weight. Made when the first typing mistake comes. */
  let known: Map<string, number> | undefined;
  const knownWords = () => {
    if (known) return known;
    known = new Map();
    for (const { folded } of rows)
      for (const field of fields)
        for (const word of split(folded[field])) {
          const weight = field === "text" ? 1 : 1000; // names count before the words of the texts
          if (word.length > 3) known.set(word, (known.get(word) ?? 0) + weight);
        }
    return known;
  };

  const points = (folded: Record<Field, string>, word: string) =>
    fields.reduce((sum, field) => {
      const place = best(places(folded[field], word));
      return sum + (place ? POINTS[field][place.grade] : 0);
    }, 0);

  /** The nearest word of the site for a word that stands nowhere on it */
  const correct = (typed: string) => {
    // "Mentoring" is about a mentor and "lorries" about a lorry
    const stem = typed.replace(/ies$/, "y").replace(/ing$/, "");
    if (stem !== typed && knownWords().has(stem)) return stem;
    // Short words have too many neighbours: "rust" is not "rest"
    if (typed.length < 5 || /\d/.test(typed)) return;
    const long = typed.length > 5;
    let nearest: { word: string; wrong: number; weight: number } | undefined;
    for (const [word, weight] of knownWords()) {
      if (word[0] !== typed[0] || (!long && weight < 1000)) continue;
      const name = weight > 999; // a word of the texts: the whole word, with one mistake
      const wrong = mistakes(typed, word, long && name);
      if (wrong > (typed.length > 7 && name ? 2 : 1)) continue;
      if (!nearest || wrong < nearest.wrong || (wrong === nearest.wrong && weight > nearest.weight))
        nearest = { word, wrong, weight };
    }
    return nearest?.word;
  };

  return (query: string): SearchAnswer => {
    const typed = [...new Set(split(query))];
    const large = typed.filter((word) => !SMALL.has(word));
    let instead = false;
    const words = (large.length ? large : typed).map((word) => {
      if (rows.some(({ folded }) => points(folded, word))) return word;
      const right = correct(word);
      if (right) instead = true;
      return right ?? word;
    });
    if (!words.length) return { hits: [], words };

    const phrase = fold(query).trim().replace(/\s+/g, " ");
    const found = rows
      .map(({ item, folded }) => {
        const each = words.map((word) => points(folded, word));
        let score = each.reduce((sum, n) => sum + n, KIND[item.kind] ?? 0);
        if (folded.title === phrase || folded.title === words.join(" ")) score += 20;
        else if (typed.length > 1 && fields.some((field) => folded[field].includes(phrase))) score += 12;
        return { item, folded, matched: each.filter(Boolean).length, score };
      })
      .filter(({ matched }) => matched);
    // With several words: only the results that have the most of them
    const most = Math.max(0, ...found.map(({ matched }) => matched));

    return {
      words,
      instead: instead ? words.join(" ") : undefined,
      missing: words.filter((word) => !rows.some(({ folded }) => points(folded, word))).join(" "),
      hits: found
        .filter(({ matched }) => matched === most)
        .sort((a, b) => b.score - a.score)
        .map(({ item, folded }) => {
          const inText = best(words.flatMap((word) => places(folded.text, word)));
          // A technology that the text does not name: show the list it stands in
          const inTech = !inText && best(words.flatMap((word) => places(folded.tech, word)));
          return { item, piece: inTech ? pieceOf(item.tech!, inTech.at) : pieceOf(item.text, inText?.at ?? 0) };
        }),
    };
  };
}
