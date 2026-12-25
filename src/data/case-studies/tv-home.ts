import type { CaseStudy } from "@/data/caseStudies";

export const study: CaseStudy = {
  slug: "tv-home",
  projectTitle: "TV Home",
  displayTitle: "TV Home",
  seoTitle: "TV Home: open-source home screen with ambient light",
  headline:
    "My first open-source project, in beta: a free home screen for Android TVs that also lights the wall behind the TV in the colours of the picture.",
  problem:
    "The home screen of a new TV is often slow and full of advertisements, and people who only want to watch normal television get lost in it. Light behind the TV that follows the picture is a second wish, and it usually needs a box on the HDMI cable, a computer or a camera. I wanted both from one small app that runs on the TV itself.",
  role: "This is my own hobby project. I decide what it does, test it on my TV at home and publish it. AI coding tools wrote much of the code under my direction. The launcher underneath comes from CleanYourTV, an open-source project by Gathin.",
  approach: [
    {
      title: "A home screen with a few large tiles",
      body: "Normal television, YouTube, Netflix and the games console each have one large tile, so nobody has to learn anything to watch the news. Above the tiles stand new episodes and videos for the country that the TV is in. What the app learns about our taste stays on the TV.",
      figure: {
        src: "/images/tv-home--home.webp",
        alt: "Home screen on a TV with the time, a blurred film picture and a row of large tiles",
        caption: "The home screen on my TV. The film artwork is blurred here, because it belongs to others.",
        width: 1200,
        height: 675,
      },
    },
    {
      title: "Every LED takes the colour next to it",
      body: "The strip behind my 65-inch TV has 257 LEDs, and a small ESP32 controller with the open-source firmware WLED drives them. The app works out the colour for every single LED and sends it over the home network, up to 60 times a second. When a film has black bars, it skips them and takes the edge of the real picture.",
      figure: {
        src: "/images/tv-home--lights-page.webp",
        alt: "Settings page with a drawn TV that has coloured light around it, and a list of choices",
        caption: "The page for the lights. The drawn TV and the real LEDs show a choice while you make it.",
        width: 1200,
        height: 675,
      },
    },
    {
      title: "Light that is not late",
      body: "On a TV an app may not simply copy what another app shows. For YouTube the app therefore reads the small preview pictures of the video, and for my own films it reads the file. Both let it look a little ahead, so the light can change together with the scene. Copy-protected apps such as Netflix cannot be read. There the lights keep the colours of the home screen and move with the sound.",
    },
  ],
  decisions: [
    {
      choice: "The TV does the work, without extra hardware.",
      reason:
        "A box on the HDMI cable sees everything, including a games console, but it costs money and has to support the picture format of every device. Without it, normal TV and consoles get chosen colours that move with the sound, not the real ones.",
    },
    {
      choice: "The code is open under the GPL 3.0.",
      reason:
        "A more permissive licence would let somebody close the code and sell it. With the GPL everybody may use and change it, and whoever passes on a changed version has to publish that code as well.",
    },
    {
      choice: "Every change is tested and built by GitHub.",
      reason:
        "Building on my laptop would be quicker for one change. The workflow runs the tests, builds the app and publishes a numbered version after every push, so the download always matches the code.",
    },
  ],
  architecture: [
    "Android app in Java for Android 8 and newer, without a server of its own",
    "Colours worked out on the TV and sent to WLED over UDP, one value for every LED",
    "ESP32 controller with WLED and a WS2812B strip",
    "GitHub Actions for tests, the signed app file and the release",
    "Based on the launcher of CleanYourTV (MIT licence)",
  ],
  outcomes: [
    { value: "257 LEDs", label: "Each with its own colour, on a 65-inch TV" },
    { value: "Up to 60", label: "Updates a second to the light strip" },
    { value: "0 boxes", label: "Between the devices and the TV" },
    { value: "1 TV", label: "Tested so far, a TCL C645. It is a beta" },
  ],
  roadmap: [
    {
      title: "More TVs",
      status: "Next",
      body: "The app should start on any TV with Android 8 or newer. It needs people who try it on other makes and report what happens.",
    },
    {
      title: "Finer colours in dark scenes",
      status: "Planned",
      body: "Smoother steps when the picture is almost black, and films in HDR as the eye sees them.",
    },
  ],
};
