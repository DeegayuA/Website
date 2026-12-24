import { test, expect, type Page } from "playwright/test";
import { searchItems } from "../src/data/search";
import { searcher } from "../src/lib/search";

/** The search of the website: what comes first, and that every result leads to a
    place that exists. */

const find = searcher(searchItems);

test.describe("ranking", () => {
  const expected = {
    cv: "CV",
    resume: "CV",
    phone: "Phone",
    "0702207070": "Phone",
    hire: "Freelance",
    education: "Experience and education",
    "how i work": "How I work",
    skills: "About me",
    microgrid: "Rajarata University Microgrid",
    ems: "AI Energy Manager for Microgrids",
    "genetic algorithm": "The genetic algorithm (GA)",
    java: "COST CAFE", // before JavaScript
    robots: "Servers, robots and smart lights, for fun", // and not "Robotic"
    masters: "Master of Data Science & AI",
    cocnut: "Coconut Counting on Live Conveyors", // typing mistakes
    Rajartha: "Rajarata University Microgrid",
    "genetic algoritm": "The genetic algorithm (GA)",
    hiring: "Freelance", // words of visitors that do not stand in the texts
    backend: "About me",
    msc: "Master of Data Science & AI",
    ERP: "AmpereArc Production Floor Management System",
    lorries: "Fleet Flow",
    opcua: "Solar Plant SCADA", // written as one word
    "contact no": "Contact",
    "contact number": "Phone",
    "control system": "Solar Plant SCADA",
    "reinforcement learning": "NN-Auto-Car: Master's Capstone",
    "IESL digital platform": "IESL Website, Apps & Member System", // the name on its own page
    "I need a SCADA system": "Solar Plant SCADA", // whole sentences
    "tell me about the microgrid": "Rajarata University Microgrid",
  };
  for (const [query, title] of Object.entries(expected))
    test(`"${query}" finds "${title}" first`, () => {
      expect(find(query).hits[0]?.item.title).toBe(title);
    });

  test("says when it looked for another word", () => {
    expect(find("coconut").instead).toBeUndefined();
    expect(find("cocnut").instead).toBe("coconut");
  });

  test("says which word it left out", () => {
    expect(find("docker").missing).toBe("");
    expect(find("docker kubernetes").missing).toBe("kubernetes");
  });

  test("finds nothing for words that are not on the site", () => {
    for (const query of ["kubernetes", "rust", "?", " "]) expect(find(query).hits).toEqual([]);
  });
});

test("every result has a place of its own", () => {
  const all = searchItems.map((item) => item.href);
  expect(all.filter((href, i) => all.indexOf(href) !== i)).toEqual([]);
});

test("every result leads to a place that exists", async ({ request }) => {
  test.setTimeout(120_000); // the development server builds each page on its first visit
  const missing: string[] = [];
  const inside = searchItems.map((item) => item.href).filter((href) => href.startsWith("/"));
  for (const path of new Set(inside.map((href) => href.split("#")[0]))) {
    const response = await request.get(path);
    if (!response.ok()) missing.push(path);
    if (path.endsWith(".pdf")) continue;
    const html = await response.text();
    for (const href of new Set(inside.filter((one) => one.startsWith(`${path}#`)))) {
      const id = href.split("#")[1];
      // The calendar needs a GitHub token, which a test computer may not have
      if (id !== "github-calendar" && !html.includes(`id="${id}"`)) missing.push(href);
    }
  }
  expect(missing).toEqual([]);
});

test.describe("in the browser", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem("dw-preloaded", "1"));
  });

  const search = async (page: Page, query: string) => {
    await page.getByRole("button", { name: "Search this site" }).click();
    await page.getByRole("combobox").fill(query);
    await expect(page.getByRole("option").first()).toBeVisible();
  };

  test("works with the keyboard alone", async ({ page }) => {
    await page.goto("/");
    await expect(async () => {
      await page.keyboard.press("ControlOrMeta+k");
      await expect(page.getByRole("combobox")).toBeFocused({ timeout: 500 });
    }).toPass();
    await page.keyboard.type("coconut");
    await expect(page.getByRole("option").first()).toContainText("Coconut Counting on Live Conveyors");
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("option").nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/work\/coconut-counting$/);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("Escape closes it and gives the focus back", async ({ page }) => {
    await page.goto("/");
    await search(page, "python");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Search this site" })).toBeFocused();
  });

  test("goes to a chapter of a story on another page", async ({ page }) => {
    await page.goto("/");
    await search(page, "planning for power cuts");
    await page.getByRole("option").first().click();
    await expect(page).toHaveURL(/\/work\/ai-energy-manager#chapter-3$/);
    await expect(page.getByRole("heading", { name: "Planning for power cuts" })).toBeInViewport();
  });

  test("goes to the top of the page that is already open", async ({ page }) => {
    await page.goto("/work/logpup");
    await page.evaluate(() => window.scrollTo({ top: 3000, behavior: "instant" }));
    await search(page, "logpup");
    await page.getByRole("option").first().click();
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  });

  test("opens the list that hides a result", async ({ page }) => {
    await page.goto("/work/logpup");
    await search(page, "small things matter");
    await page.getByRole("option").first().click();
    await expect(page.getByRole("button", { name: "Small things matter" })).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#how-i-work-6")).toBeInViewport();

    // A project without a story of its own, behind a filter and "Show all"
    await page.getByRole("button", { name: "IoT", exact: true }).click();
    await search(page, "sagawunu");
    await page.getByRole("option").first().click();
    await expect(page.getByRole("heading", { name: "Sagawunu Muthukata" })).toBeInViewport();
  });

  test("a copied address of a hidden project opens the list, too", async ({ page }) => {
    await page.goto("/#project-sagawunu-muthukata");
    await expect(page.getByRole("heading", { name: "Sagawunu Muthukata" })).toBeInViewport();
  });

  test("text that is selected with the mouse does not close it", async ({ page }) => {
    await page.goto("/");
    await search(page, "python");
    const field = (await page.getByRole("combobox").boundingBox())!;
    await page.mouse.move(field.x + 60, field.y + field.height / 2);
    await page.mouse.down();
    await page.mouse.move(2, field.y + field.height / 2, { steps: 4 });
    await page.mouse.up();
    await expect(page.getByRole("combobox")).toHaveValue("python");
    await page.mouse.click(2, field.y + field.height / 2);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});
