/* New screenshots of live pages, once per theme: name.webp for the dark theme
   and name-light.webp for the light one (see ThemedImage.tsx). OUT=folder writes
   them somewhere else, to look at them first. The AmpereArc sign-in picture is
   prepared by hand, so it is not in the list. */
import { chromium } from "playwright";
import sharp from "sharp";

const OUT = process.env.OUT ?? "public/images/themed";
const targets = [
  { url: "https://lifesight.vercel.app/web", name: "lifesight-start", width: 1600, height: 805 },
];

const browser = await chromium.launch({ channel: "chrome" });
for (const { url, name, width, height } of targets) {
  for (const colorScheme of ["dark", "light"]) {
    const page = await browser.newPage({ viewport: { width, height }, colorScheme });
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
      await page.waitForTimeout(8000);
      const file = `${OUT}/${name}${colorScheme === "light" ? "-light" : ""}.webp`;
      await sharp(await page.screenshot()).webp({ quality: 88 }).toFile(file);
      console.log(`Saved ${file}`);
    } catch (err) {
      console.error(`Could not capture ${url}:`, err.message);
    } finally {
      await page.close();
    }
  }
}
await browser.close();
