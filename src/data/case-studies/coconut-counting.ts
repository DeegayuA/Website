import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "coconut-counting",
  projectTitle: "Coconut Counting on Live Conveyors",
  displayTitle: "Coconut Counting",
  seoTitle: "Conveyor counting with computer vision and Modbus TCP",
  headline:
    "A camera counts coconuts on a belt, and the operator sees the total on a touchscreen. Live at an exporter in Sri Lanka since December 2026, still being tuned.",
  problem:
    "Several coconuts pass at the same time, and they all look alike. To count them by eye, somebody has to watch the belt without looking away. A simple program would count the same coconut many times, because it appears in many pictures. Coconuts also touch, roll back and hide behind each other. The operator needs the number at the belt, with a way to start a new batch there, and the count has to survive a restart.",
  role: "I led the software. That covers the requirements, the counting rules, the pass mark, the touchscreen link and the releases. AI coding agents wrote most of the code under my direction. The AI model that finds the coconuts came from an earlier project, and I did not train it. A colleague started the screens for conveyor operations and box counting.",
  approach: [
    {
      title: "Counting each coconut once",
      body: "An AI model looks for coconuts in each picture and puts a box around the ones it finds. The software then follows each coconut with ordinary maths. When the centre of its box crosses a line drawn over the belt, the count goes up by one. If the coconut rolls back over the line, the count goes down again. A coconut can move more than its own width between two pictures, so the software uses the belt's usual speed to predict where it will be next.",
      figure: {
        src: "/images/themed/conveyor-count.webp",
        alt: "Conveyor page with a yellow count line across each belt, boxes around the items and large batch counts for each product.",
        caption: "Boxes turn green after they cross the line. This demo screen uses sample data and other products, so it does not show the factory.",
        width: 2000,
        height: 1039,
      },
    },
    {
      title: "Setting up a belt",
      body: "The person who installs the camera may not be a specialist, and a line in the wrong place gives a wrong count. So the set-up page watches the belt for a short time and suggests where the belt is, which way it runs and where the line should go. The person checks the drawing, moves it if needed and starts. This step needs care. One fully automatic run on an overloaded test computer missed most of the coconuts, and we recorded it as not passed.",
      figure: {
        src: "/images/themed/conveyor-setup.webp",
        alt: "Set up a belt page with a dashed belt area, a yellow line and a direction arrow, and buttons marked Looks right, Move it and Watch again.",
        caption: "The page suggests the belt, the direction and the line, and a person confirms. Demo screen with sample data.",
        width: 2000,
        height: 1039,
      },
    },
    {
      title: "The number at the belt",
      body: "The operator reads the count on a touchscreen and starts a new batch with one press. The software only counts. It does not start, stop or slow the belt. When the database cannot be reached, the counts wait on the computer's own disk and are sent again later. Each crossing has its own number, so a restart should neither lose a coconut nor count it twice. Several belts can also be joined into one path, which compares what went in with what came out.",
      figure: {
        src: "/images/themed/conveyor-path.webp",
        alt: "Live path page showing In 1,204, Out 1,172, Rejects 30 and Loss 2 above a drawing of belts that split into two lanes.",
        caption: "A whole line as one path, with in, out, rejects and loss. Demo screen with sample data.",
        width: 2000,
        height: 1039,
      },
    },
    {
      title: "Tested on recorded video",
      body: "We ran the whole application on two recorded factory videos, without a graphics card. It counted 153 of 155 coconuts in the first and 854 of 857 in the second. The totals of 155 and 857 come from a review of the videos in short pieces, with the software's own finds already ringed. They are not hand counts from the belt. Both videos came from the same earlier project as the AI model. They show that the method works, but they are no accuracy figure for the live site. That needs more hand-counted batches there.",
    },
  ],
  decisions: [
    {
      choice: "Report a lost coconut instead of guessing.",
      reason:
        "When the camera loses a coconut close to the line, the software could assume that it went across. The total would look better, and a fault could stay hidden. I chose to count only the crossings the camera really saw, and to report the lost ones as misses. The count may fall slightly short, but the operator can see that something is wrong.",
    },
    {
      choice: "Use the AI model we already had.",
      reason:
        "Training a newer model was the obvious start. But with the one from the earlier project, the counts on the two recorded videos came within our limit of 2\u00a0%. So the time went into following the coconuts, the batches and the touchscreen instead. The weak point is that we have no record of how its training pictures were chosen.",
    },
    {
      choice: "Connect the touchscreen straight to the computer.",
      reason:
        "In the earlier project the count went through a PLC, a small industrial computer that controls machines. To show a number and start a batch, that is one more device to program and repair. Here the touchscreen talks to the site computer directly, over a simple industrial standard called Modbus TCP. The number only updates while that computer runs, so one signal tells the touchscreen whether it does.",
    },
    {
      choice: "Make it work without a graphics card.",
      reason:
        "A graphics card usually runs AI models faster, so it is the easy answer to a fast belt, and the live site has one. I still had the count tested on an ordinary processor, with few pictures a second, so that the card stays optional. Each picture took up to about 0.3 seconds. The speed on the graphics card has not been measured.",
    },
  ],
  architecture: [
    "Cameras: network cameras above the belts, read over RTSP",
    "Detector: one-class YOLOv8 coconut model from an earlier project, run with PyTorch or ONNX Runtime",
    "Detector speed on a CPU: 249 to 302\u00a0ms a picture, or 109 to 133\u00a0ms with a lighter model",
    "Tracker: in-house ByteTrack-style tracker in Python, with a Kalman filter and a belt-speed prior",
    "Counting rules: line crossing on the box centre, in minus out, with misses reported",
    "Tested at different picture rates: 40 of 48 runs came within 2\u00a0% of the reviewed count, and the worst was 3.2\u00a0% off",
    "Belt set-up: optical flow and the detected items propose the belt area, direction and line",
    "Operator panel: Kinco touchscreen as Modbus TCP client, site computer as server (pymodbus), no PLC in between",
    "Panel registers: eight in all, among them two batch counts, two reset buttons, a heartbeat from the panel and a server-running flag",
    "Batches: number, times, notes, truck and an optional hand count with the error shown",
    "API and storage: Bun, Hono and PostgreSQL or PGlite, with crossing ids and a disk queue",
    "Base: runs as an app on the same platform as PPE & Camera Safety, with its own screens",
    "Screens: Next.js belt page, full-screen count, wallboard, and PDF, CSV and Excel reports",
    "Site computer: Windows PC with an NVIDIA graphics card, working inside the factory network",
  ],
  outcomes: [
    { value: "Live", label: "At a coconut exporter in Sri Lanka since December 2026" },
    { value: "153 of 155", label: "Coconuts in recorded video 1, total taken from a review" },
    { value: "854 of 857", label: "Coconuts in recorded video 2, total taken from a review" },
    { value: "8 registers", label: "Small memory slots that carry the whole touchscreen link" },
  ],
  roadmap: [
    {
      title: "Tuning on site",
      status: "In progress",
      body: "The system is live, and updates go in outside shift hours. We still need more hand-counted batches on site and a signed acceptance test.",
    },
    {
      title: "A new coconut model",
      status: "Planned",
      body: "A newer model should replace the one from the earlier project. It has not been trained yet.",
    },
    {
      title: "Second coconut line",
      status: "In planning",
      body: "This line would add conveyor control. No control work has been built yet.",
    },
  ],
};
