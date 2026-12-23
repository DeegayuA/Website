import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "amperearc-website",
  projectTitle: "AmpereArc Website & 3D-Print Quoting",
  displayTitle: "AmpereArc Website",
  seoTitle: "Battery maker website with instant 3D-print quoting",
  headline:
    "The public website of AmpereArc, a battery maker. Buyers can check a serial number, partners can load the catalogue into their own software, and anyone can price a 3D print without uploading the file.",
  problem:
    "To get a price for a 3D print, you usually email your file and wait, and your design ends up on another person's computer. Our first calculator was no better. When a model was not one clean, closed shape, it guessed the weight from the box around the part. Compared with the printing software, that guess was anywhere from 65\u00a0% too low to 1,141\u00a0% too high. We also wanted buyers to be able to check a battery's label, and partners to get our catalogue without copying it by hand.",
  role: "I am the main author of the site, from the page design to the partner connection and the print calculator. AI coding agents did much of the typing under my direction. I set their rules: what may leave the visitor's browser, what the public may see, and which checks the calculator has to pass.",
  approach: [
    {
      title: "Checking a battery's label",
      body: "A buyer types the serial number from the rating label into our verify page. No account is needed. The answer shows the product, the month it was made and whether the warranty is still running. It does not say who owns the unit. The site also lists our batteries, inverters and related equipment, with their specifications.",
    },
    {
      title: "The catalogue for partners",
      body: "A partner's own software can read the same catalogue. Each partner has its own key, a kind of password, so we can cut one off without disturbing the others. The software can also stay connected and hear about a change within seconds. We only tell it that something has changed, and it then fetches the list again. If we sent the changed products themselves, we would also have to deal with lost messages and half-finished updates.",
    },
    {
      title: "Pricing a 3D print",
      body: "You drop your model file on the page, and your own computer measures it. The page sends imaginary rays through the model in three directions and adds up how much of each ray lies inside. From that and the settings you choose, it works out the weight, the number of layers and a rough print time. Only these figures and settings go to our server, which sends back a price range. The file itself leaves your computer only with an enquiry. The box that attaches it is ticked at first, and you can untick it.",
      figure: {
        src: "/images/themed/amperearc-print.webp",
        alt: "AmpereArc 3D-printing page with a white gear in the 3D preview and an estimate of 11.5 grams, 21 minutes and 50 layers",
        caption:
          "The live page with a sample gear I generated for this picture. The price amounts are hidden here.",
        width: 2000,
        height: 1100,
      },
    },
    {
      title: "How close the estimate is",
      body: "A plate is everything the printer makes in one go. We took seven real ones and compared our weight with the weight from the slicer, the program that prepares a model for the printer. Six were within 18\u00a0%. The seventh was 33\u00a0% too low, on a plate of only 0.44\u00a0g. So the page shows a price range, and a wider one when the three directions give different answers. The print time is less certain than the weight, and the team confirms every price before printing.",
    },
  ],
  decisions: [
    {
      choice: "The visitor's browser measures the model, and our server sets the price.",
      reason:
        "With the file on our server we could run a real slicer and get a better weight. But then we would store strangers' designs and pay for the computing, and people would have to hand over a part before they know the price. This way they see a price while the file is still with them, and our rates stay private.",
    },
    {
      choice: "We measure every model with rays, even one that looks fine.",
      reason:
        "There is a textbook formula for volume. It is quicker, and exact for one closed shape. But when two shapes overlap, it counts the shared part twice, and the model can still look perfectly closed. Two 20\u00a0mm cubes that share half their volume came out as 16,000\u00a0mm³ instead of 12,000. Rays count the shared part once. They have a small error, and large files take longer.",
    },
    {
      choice: "The calculator uses geometry instead of machine learning.",
      reason:
        "Machine learning would need many finished prints to learn from, and it could not explain a strange answer. With geometry we can check the walls, the filling and the layers by hand, one by one. Some things only the slicer sees, such as the printer moving without printing, and those are missing from our estimate.",
    },
    {
      choice: "The assistant in the corner of the site only searches.",
      reason:
        "A chatbot would sound more natural and could answer looser questions. But this site sells batteries, and a wrong voltage or warranty stated with confidence does real damage. So our assistant has no AI language model behind it. It links to pages we have written, and when it finds nothing useful it offers contact with a person.",
    },
  ],
  architecture: [
    "Next.js 16 and React 19 in TypeScript, for the public pages and the staff and partner portal",
    "Firebase Firestore for the live catalogue, serial numbers and print materials, with a built-in copy of the catalogue as fallback",
    "Three.js loaders for STL, OBJ, 3MF and PLY, with an interactive 3D preview",
    "Ray-casting volume measurement in plain TypeScript, on a grid of 0.15 to 0.8\u00a0mm",
    "Least-squares calibration of flow rate, time per layer and weight in the staff tool, from at least five finished jobs. The public page still uses the default settings",
    "One pricing function shared by the public quote and the staff costing tool, with separate rates",
    "Partner REST API with keys, ETag revisions and per-key rate limits, by default 120 requests a minute and two open connections",
    "Server-Sent Events stream that announces catalogue changes, checked every five seconds",
    "Self-check scripts for the geometry, pricing and price ranges",
  ],
  outcomes: [
    { value: "6 of 7", label: "Estimated weights within 18\u00a0% of the printing software's" },
    { value: "-33\u00a0%", label: "The largest miss of the seven, on a print of only 0.44\u00a0g" },
    { value: "0 uploads", label: "Model files sent to get a price, checked in the network log" },
    { value: "4 formats", label: "STL, OBJ, 3MF and PLY files can be read in the browser" },
  ],
};
