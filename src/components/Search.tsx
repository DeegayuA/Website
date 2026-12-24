"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  FileText,
  FolderOpen,
  GraduationCap,
  Handshake,
  Search as Magnifier,
  Send,
  X,
} from "lucide-react";
import { cut, searcher, type SearchItem } from "@/lib/search";
import { cn } from "@/lib/utils";

const icons: Record<SearchItem["kind"], typeof X> = {
  page: FileText,
  project: FolderOpen,
  chapter: BookOpen,
  work: Briefcase,
  study: GraduationCap,
  award: Award,
  service: Handshake,
  contact: Send,
};

const SHOWN = 30;

/** The list loads once, when the visitor is about to search */
let list: Promise<SearchItem[]> | undefined;
const load = () =>
  (list ??= fetch("/search.json")
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    })
    .catch((error) => {
      list = undefined; // so the next try loads it again
      throw error;
    }));
const preload = () => void load().catch(() => {});

/** Goes to a part of this page. A part in a closed list opens first: the button of
    such a list names it in aria-controls. */
function show(id: string) {
  const press = (selector: string) =>
    flushSync(() => document.querySelector<HTMLElement>(selector)?.click());
  // A filter hides the card of a project: the first filter button shows all
  if (!document.getElementById(id)) press("#projects [aria-pressed]");
  const target = document.getElementById(id);
  if (!target) return;
  for (let part: HTMLElement | null = target; part; part = part.parentElement) {
    if (part.id) press(`[aria-controls="${part.id}"][aria-expanded="false"]`);
    if (part instanceof HTMLDetailsElement) part.open = true;
  }
  target.scrollIntoView({ behavior: "instant" });
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  history.replaceState(null, "", `#${id}`);
}

/** The search button in the menu, and the search itself */
export function Search() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const goal = useRef<string>(null); // the page the search goes to, null: the visitor has just come

  useEffect(() => {
    const mac = /Mac|iP/.test(navigator.platform);
    const onKeyDown = (event: KeyboardEvent) => {
      // On a Mac, Ctrl K cuts the rest of the line in a text field
      if (event.key.toLowerCase() !== "k" || !(mac ? event.metaKey : event.ctrlKey)) return;
      if (event.altKey || event.shiftKey || event.repeat) return;
      event.preventDefault();
      setOpen((was) => !was && !document.querySelector("dialog[open], [aria-modal]"));
    };
    const close = () => setOpen(false); // the Back button of a phone
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", close);
    };
  }, []);

  const go = (href: string) => {
    flushSync(() => setOpen(false)); // now the page can scroll again
    (document.activeElement as HTMLElement | null)?.blur(); // the visitor goes on to the result
    const [path, id] = href.split("#");
    if (path === pathname) return show(id || "main");
    goal.current = path;
    router.push(href);
  };

  // The page of the result is there. After a normal link only a closed place needs help:
  // the browser goes to an open one by itself.
  useEffect(() => {
    const id = location.hash.slice(1);
    const closed =
      goal.current === null &&
      document.getElementById(id)?.matches('.hidden, [data-open="false"], details:not([open])');
    if (id && (closed || goal.current === pathname)) requestAnimationFrame(() => show(id));
    goal.current = "";
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        aria-label="Search this site"
        data-tip={"Search this site\nCtrl K or ⌘ K"}
        onPointerEnter={preload}
        onFocus={preload}
        onKeyDown={(event) => {
          // Enter that is still down after a result must not open the search again
          if (event.repeat && event.key === "Enter") event.preventDefault();
        }}
        onClick={() => setOpen(true)}
        className="glass-button flex h-8 w-8 touch-manipulation items-center justify-center rounded-full text-foreground/80 hover:bg-accent-soft hover:text-accent sm:h-10 sm:w-10"
      >
        <Magnifier size={16} aria-hidden="true" />
      </button>
      {open && <SearchDialog onClose={() => setOpen(false)} onGo={go} />}
    </>
  );
}

const linkClass = "font-medium text-foreground underline underline-offset-4";

function SearchDialog({ onClose, onGo }: { onClose: () => void; onGo: (href: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const pressed = useRef<EventTarget>(null);
  const pointer = useRef("");
  const [items, setItems] = useState<SearchItem[]>();
  const [find, setFind] = useState<ReturnType<typeof searcher>>();
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  // A layout effect: at its end the dialog is still on the page, so the browser
  // can give the focus back to where it was
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      element.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  const start = () =>
    load().then(
      (loaded) => {
        setItems(loaded);
        setFind(() => searcher(loaded));
      },
      () => setFailed(true),
    );
  useEffect(() => void start(), []);

  const asked = query.trim() !== "";
  const answer = asked ? find?.(query) : undefined;
  const hits = answer
    ? answer.hits.slice(0, SHOWN)
    : asked
      ? []
      : (items ?? []).filter((item) => item.first).map((item) => ({ item, piece: item.text }));
  const words = answer?.words ?? [];

  const message = failed
    ? "The search did not load. Check your connection."
    : !items
      ? "Loading"
      : !answer
        ? "Good places to start"
        : !hits.length
          ? `Nothing found for “${query.trim()}”. Try a shorter word, or`
          : `${answer.hits.length === 1 ? "1 result" : `${answer.hits.length} results`}${
              answer.missing ? ` without “${answer.missing}”` : ""
            }${
              answer.instead ? ` for “${answer.instead}”, because “${query.trim()}” was not found` : ""
            }${answer.hits.length > SHOWN ? `. The best ${SHOWN} are shown.` : ""}`;

  const optionId = (i: number) => `search-${i}`;

  const move = (to: number) => {
    setActive(to);
    document.getElementById(optionId(to))?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing || !hits.length) return;
    if (event.key === "ArrowDown") move((active + 1) % hits.length);
    else if (event.key === "ArrowUp") move((active - 1 + hits.length) % hits.length);
    // The key that opened the search may still be down
    else if (event.key === "Enter" && !event.repeat) document.getElementById(optionId(active))?.click();
    else return;
    event.preventDefault();
  };

  const onChoose = (event: React.MouseEvent, href: string) => {
    // With one of these keys the visitor wants a new tab or window
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!/^\/(#|work\/)/.test(href)) return onClose(); // the browser opens it
    event.preventDefault();
    onGo(href);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search this site"
      data-lenis-prevent
      // The event comes late: in development React opens the dialog again before it
      onClose={() => dialog.current?.open || onClose()}
      // A press outside closes it. Text that is selected with the mouse may end outside, too.
      onPointerDown={(event) => void (pressed.current = event.target)}
      onClick={(event) => event.target === event.currentTarget && pressed.current === event.target && onClose()}
      className="mx-auto mb-0 mt-3 max-h-none w-[min(42rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl bg-panel text-foreground shadow-xl ring-1 ring-[var(--line)] backdrop:bg-black/50 sm:mt-[12vh]"
    >
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col sm:max-h-[70vh]">
        <div className="flex items-center gap-3 border-b border-line py-2 pl-5 pr-2">
          <Magnifier size={18} aria-hidden="true" className="shrink-0 text-muted" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-label="Search this site"
            aria-autocomplete="list"
            aria-expanded={hits.length > 0}
            aria-controls="search-results"
            aria-activedescendant={hits.length ? optionId(active) : undefined}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              document.getElementById("search-results")?.scrollTo(0, 0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Projects, skills, jobs, contact …"
            enterKeyHint="go"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            // 16 px at least: below that an iPhone zooms the page
            className="h-11 min-w-0 grow bg-transparent text-base outline-none! placeholder:text-muted sm:text-lg"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close the search"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-foreground"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p role="status" className={cn("px-5 pt-3 text-sm text-muted", hits.length ? "pb-1" : "pb-4")}>
          {message}{" "}
          {failed && (
            <button
              type="button"
              onClick={() => {
                setFailed(false);
                input.current?.focus();
                start();
              }}
              className={linkClass}
            >
              Try again
            </button>
          )}
          {answer && !hits.length && (
            <>
              <button type="button" onClick={() => onGo("/#contact")} className={linkClass}>
                ask me
              </button>
              .
            </>
          )}
        </p>
        <div
          id="search-results"
          role="listbox"
          aria-label="Results"
          tabIndex={-1}
          // The first touch puts the keyboard of a phone away, which covers half of the list
          onTouchMove={() => input.current?.blur()}
          className="overflow-y-auto overscroll-contain p-2 empty:hidden"
        >
          {hits.map(({ item, piece }, i) => {
            const Icon = icons[item.kind];
            const outside = /^https:|\.pdf$/.test(item.href);
            return (
              <a
                key={item.href}
                id={optionId(i)}
                role="option"
                aria-selected={i === active}
                tabIndex={-1}
                href={item.href}
                target={outside ? "_blank" : undefined}
                rel={outside ? "noopener noreferrer" : undefined}
                onClick={(event) => onChoose(event, item.href)}
                // Safari also sends this event when the list moves under a pointer that rests
                onPointerMove={(event) => {
                  const before = pointer.current;
                  pointer.current = `${event.clientX} ${event.clientY}`;
                  if (before && before !== pointer.current) setActive(i);
                }}
                className={cn(
                  "flex scroll-my-2 gap-3.5 rounded-2xl px-3 py-2.5",
                  i === active && "bg-accent-soft outline-2 -outline-offset-2 outline-muted",
                )}
              >
                <Icon size={18} aria-hidden="true" className="mt-1 shrink-0 text-muted" />
                <span className="min-w-0 grow">
                  <span className="block items-baseline justify-between gap-4 sm:flex">
                    <span className="block text-pretty font-medium leading-snug">
                      <Marked text={item.title} words={words} />
                      {outside && (
                        <ArrowUpRight size={14} aria-hidden="true" className="ml-1 inline text-muted" />
                      )}
                    </span>{" "}
                    <span className="block shrink-0 text-sm text-muted">
                      <Marked text={item.place} words={words} />
                    </span>
                  </span>{" "}
                  <span className="mt-0.5 line-clamp-2 text-sm font-light leading-relaxed text-muted">
                    <Marked text={piece} words={words} />
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </dialog>
  );
}

function Marked({ text, words }: { text: string; words: string[] }) {
  return cut(text, words).map((piece, i) =>
    i % 2 ? (
      <mark key={i} className="bg-transparent font-semibold text-foreground underline decoration-2 underline-offset-2">
        {piece}
      </mark>
    ) : (
      piece
    ),
  );
}
