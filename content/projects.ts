import { todo, type MinorProject, type Project } from "./types";

/**
 * Projects, in display order. The first one gets the wide card on /work and is the
 * default preview on the home page. Every number comes from master-resume.tex, and
 * only from bullets without a "% TODO"; don't add one you can't back up in an interview.
 */
export const projects: Project[] = [
  {
    slug: "spike-or-stay",
    stat: { value: "~6 s", label: "Cold Discover scan, down from 60 to 100 seconds" },
    title: "Spike or Stay",
    summary:
      "A Shopify app that labels a store's products as a lasting trend or a short-lived spike using Wikipedia pageview data.",
    kind: "Personal project · Full-stack / ML",
    year: "2026",
    stack: [
      "Ruby on Rails 8",
      "Python",
      "scikit-learn",
      "Shopify GraphQL Admin API",
      "Wikidata",
      "Docker",
      "Render",
      "GitHub Actions",
    ],
    live: "https://spike-or-stay-ecsk.onrender.com/",
    source: "https://github.com/JaydenChan2/Shopify-Trend-Analyzer",
    cover: {
      src: "/work/spike-or-stay.jpg",
      alt: "Spike or Stay landing page: 'Get an early read on whether a trend will stay' above two pageview charts, a fidget spinner labelled likely spike and an air fryer labelled likely sustained.",
      width: 1920,
      height: 1200,
    },
    problem:
      "Some products blow up overnight and are forgotten a month later. Others keep selling for years. When a product starts to surge, a store owner has to guess which kind it is.",
    built:
      "A Rails 8 app that connects to a store through the Shopify GraphQL Admin API, matches each product to a Wikipedia article and labels it as a lasting trend or a short-lived spike, with a confidence score and the features behind each label. The model is a logistic regression trained in Python with scikit-learn. Discover finds rising products without a store: it pools four weeks of Wikipedia's most-read lists (about 2,400 articles), keeps the ones Wikidata's type graph says are products and ranks them by momentum. Momentum only sets the order; each label still comes from the same model checks. It's a hardened public demo on Render's free tier, not a production service. One known weakness: news spikes can rank in Discover. In April 2025, Wikidata classed the Pope's ring and the Shroud of Turin as clothing, and the product filter is a heuristic.",
    decision: {
      title: "Pre-register the backtest, then test for lookahead bias",
      body: "I fixed the trends, the label rule and the baseline before scoring anything. On 16 past trends, logistic regression called 75% correctly (leave-one-out, 95% CI 51 to 90%) against 62.5% for a simple \"still rising\" baseline. With only 16 trends, that gap is not statistically significant, so the score isn't the point. The point is that the test was set up before the results existed, and that tests inject fake future data to show the model can't see past the moment it makes its call.",
    },
    outcomes: [
      "A hindsight check replays past predictions and scores them against the following year. Its Ruby port matches the Python version to within 1e-9, and trends the model was trained on are flagged so they aren't shown as accuracy.",
      "Cold Discover scans went from 60 to 100 seconds down to about 6, by walking Wikidata's type graph level by level instead of using fragile SPARQL path queries, shipping a 6,800-type snapshot and running API calls in parallel batches.",
      "Warm dashboard loads went from 1.2 to 1.6 seconds down to 0.2 to 0.3 (5x faster), by caching finished results with keys built from product and override fingerprints.",
      "Nonce-based Content-Security-Policy, per-IP rate limiting and input validation, backed by 193 automated tests.",
    ],
  },
  {
    slug: "guitar-tab-ai",
    stat: { value: "55.2%", label: "Exact string and fret on 60 held-out GuitarSet clips" },
    title: "Guitar Tab AI",
    summary: "Turns a recording or a song link into guitar tab you can read, hear and download.",
    kind: "Personal project · AI / Audio",
    year: "2026",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Flask",
      "basic-pitch",
      "Demucs",
      "Librosa",
      "Web Audio API",
      "Modal",
      "Vercel",
    ],
    live: "https://music-to-sheet-converter.vercel.app/",
    source: "https://github.com/JaydenChan2/Music-to-Sheet-Converter",
    cover: {
      src: "/work/guitar-tab-ai.jpg",
      alt: "Guitar Tab AI landing page: 'Audio to Tab' in large type under a six-string tab with an orange playhead.",
      width: 1920,
      height: 1084,
    },
    problem:
      "Most songs never get an accurate tab, and working one out by ear is slow. A note-detection model alone doesn't solve it either: it gives you pitches, not where to put your fingers.",
    built:
      "A Flask pipeline that downloads song links with yt-dlp, isolates the guitar with Demucs, detects polyphonic notes with basic-pitch and snaps them to a 16th-note grid using Librosa beat tracking. Slides are picked out from basic-pitch's pitch contours. The React front end plays the result back with a Karplus-Strong synth on the Web Audio API and exports TXT or MIDI. The front end runs on Vercel, and the Flask backend runs on Modal as a serverless function that scales to zero when idle.",
    decision: {
      title: "Pick strings and frets with a Viterbi search",
      body: "The same pitch can be played in several places on the neck, so a note-by-note lookup gives tabs no one can play. A Viterbi search over every possible string and fret picks the path that keeps the hand still and avoids big stretches.",
    },
    outcomes: [
      "On 60 held-out GuitarSet clips (11,280 notes): 71.3% note-onset F1 and 55.2% exact string and fret. The one free parameter was tuned on a separate 20-clip split.",
      "basic-pitch was likely trained on GuitarSet, so the note score may be inflated. The string and fret score comes entirely from my own fingering search.",
      "That 55.2% is graded against one player's choices. Many misses are the right pitch on a different string, which is often still playable.",
      "The benchmark uses clean solo recordings with guitar isolation off. Full-band mixes would likely score lower.",
    ],
  },
  {
    slug: "geniboo",
    stat: { value: "9", label: "Program categories, registered in English or French" },
    title: "GENIBOO",
    summary: "Bilingual registration and payments for a children's nonprofit.",
    kind: "Client work · Web",
    year: "2026",
    role: "Full-stack developer (part-time), with HRSPRO",
    stack: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "Stripe"],
    live: "https://www.geniboo.ca",
    cover: {
      src: "/work/geniboo.jpg",
      alt: "GENIBOO home page: 'Enriching Families, Empowering Youth' on a dark navy background.",
      width: 1920,
      height: 1200,
    },
    gallery: [
      {
        src: "/work/geniboo-fr.jpg",
        alt: "The same GENIBOO page switched to French.",
        width: 1920,
        height: 1200,
        caption: "The same page in French. The switch happens in place, on the same URL.",
      },
    ],
    problem:
      "GENIBOO runs before- and after-school programs, camps, STEM and arts for kids in Rockland, Ontario. Families needed one place to register for nine program categories, apply for financial assistance and donate, in English or French.",
    built:
      "A Next.js App Router site with Stripe-backed flows for program fees, financial-assistance applications and donations. I worked directly with the Executive Director through regular check-ins, turning program needs into scoped features against a fixed brief.",
    decision: {
      title: "Hand-rolled i18n and theming, no libraries",
      body: "Every page needed to work in both English and French, plus light and dark themes. Rather than add an i18n or theming library, I built both from scratch: the language switches in place on the same URL, the site carries no extra dependencies for either, and I control exactly how each one behaves.",
    },
    outcomes: [
      "Live at geniboo.ca, serving nine program categories.",
      "Program fees, financial-assistance applications and donations all run through Stripe.",
      "English and French throughout, switching on the same URL, plus light and dark themes, with no i18n or theming dependencies.",
    ],
  },
  {
    slug: "lynx",
    stat: { value: "<800 ms", label: "Per turn in the live pitch simulator" },
    title: "Lynx",
    summary:
      "A Hack Canada 2026 team project that turns a startup's technical documents into an investor pitch, then lets you practise it on a simulated VC.",
    kind: "Hack Canada 2026 · Team project",
    year: "2026",
    role: "Team project at Hack Canada 2026",
    stack: ["Python", "FastAPI", "Gemini", "ElevenLabs", "React"],
    live: "https://hack-canada-seven.vercel.app",
    source: "https://github.com/JaydenChan2/Lynx",
    cover: {
      src: "/work/lynx.jpg",
      alt: "Lynx landing page: the word LYNX in glowing green outline letters on black.",
      width: 1920,
      height: 1200,
    },
    video: { id: "FsvDk2D9g6U", title: "Lynx demo" },
    problem:
      "Technical founders sit on pages of IP documentation that investors won't read. Turning it into a pitch, and working out which investors are actually a fit, takes hours.",
    built:
      "A FastAPI backend that reads a startup's technical documentation and connects it to an investor-matching engine. A real-time pitch simulator uses Gemini to play investor personas and ElevenLabs to give them voices.",
    decision: {
      title: "Async end to end, so the simulated VC can keep up",
      body: "Every turn of the pitch simulator calls both Gemini and ElevenLabs. Running those requests concurrently kept each turn under 800 ms, fast enough for the exchange to feel like a conversation rather than a queue.",
    },
    outcomes: ["Each turn of the pitch simulator answers in under 800 ms, with Gemini and ElevenLabs called concurrently."],
  },
  {
    slug: "job-tracker",
    stat: { value: "<50 ms", label: "To rank about 1,900 postings from a warm cache" },
    title: "Job Application Tracker",
    summary:
      "A job search tracker that ranks live postings against your resume, saves applications from a Chrome extension and estimates your interview chances.",
    kind: "Personal project · Full-stack",
    year: "2026",
    stack: ["Next.js", "React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Tailwind CSS", "Chrome Extensions API"],
    live: "https://job-application-tracker-nine-jade.vercel.app/",
    source: "https://github.com/JaydenChan2/Job-Application-Tracker",
    cover: {
      src: "/work/job-tracker.jpg",
      alt: "Job Tracker sign-in page: 'Your job search, organized.' beside a log-in form, listing follow-up reminders, deadlines and response rates.",
      width: 1920,
      height: 1200,
    },
    problem:
      "Co-op season means dozens of applications at once, each moving through its own stages, and finding postings worth applying to is a job in itself. A spreadsheet only tells you where things stand today, not how they got there.",
    built:
      "A Next.js and React front end over an Express and TypeScript REST API, with PostgreSQL modelled in Prisma across 7 related models and JWT authentication on every route. A recommendation engine pulls recent postings from about 80 companies through the public Greenhouse, Lever and Ashby APIs, then ranks them against your resume with a keyword matcher built on a 143-skill taxonomy. The matcher is lexical, not semantic: it can miss two different phrasings of the same skill, but it's cheap, explainable and can show you which skills are missing. A Chrome extension saves an application automatically when a \"submitted\" confirmation appears on 8 job platforms, including LinkedIn, Indeed, Workday and Greenhouse. Every status change is logged instead of overwritten, so the full path of each application is kept.",
    decision: {
      title: "Serve the last results instantly, refresh in the background",
      body: "Scanning every job board takes about 20 seconds cold, too slow for a page load. A shared stale-while-revalidate cache returns the last results in under 50 ms and refreshes in the background, so the first visitor after it expires gets slightly older postings straight away instead of waiting. Capping each board at 2 requests per refresh and reusing unchanged postings stopped the HTTP 429 rate-limit errors.",
    },
    outcomes: [
      "Ranks about 1,900 postings: about 20 seconds cold, under 50 ms warm.",
      "An interview-chance model uses Bayesian (MAP) logistic regression, starting from typical hiring-funnel rates and refitting to your own outcomes. Until you've had a fair number of responses, the starting rates do most of the work.",
      "Each estimate comes with a likely range and the main factors behind it.",
      "167 unit and integration tests that run in about a second, with no database or network.",
    ],
  },
  {
    slug: "facet",
    stat: { value: "468", label: "Facial landmarks tracked per frame" },
    // Formerly "Chud.ai". The repo is still named chud-ai.
    title: "Facet",
    summary: "Real-time facial geometry analysis from a webcam feed.",
    featured: false,
    kind: "Personal project · Computer vision",
    year: "2025",
    stack: ["Python", "Flask", "MediaPipe", "OpenCV", "NumPy"],
    live: "https://chudjs.vercel.app/",
    source: "https://github.com/JaydenChan2/chud-ai",
    // The live app needs a webcam, so a headless screenshot is an empty "Waiting for camera" screen.
    cover: todo("cover screenshot (the live app needs a camera, so it has to be captured by hand)"),
    video: { id: "Jv91GEhY3nk", title: "Facet demo" },
    problem:
      "Facial proportions are usually judged by eye, which makes them subjective and hard to reproduce. I wanted objective measurements, computed live from an ordinary webcam.",
    built:
      "A Python and Flask service that tracks 468 facial landmarks per frame with MediaPipe and OpenCV. A NumPy geometry engine turns those points into five proportion metrics and streams them to a browser dashboard.",
    decision: {
      title: "Score a ten-second window, not a single frame",
      body: "Per-frame measurements shift with head pose and lighting, so the app averages every metric across a ten-second scan before locking a final score. It trades instant feedback for results that repeat from one run to the next.",
    },
    outcomes: ["468 landmarks per frame at under 50 ms per frame (24 fps)."],
  },
];

/** Smaller projects, one line each at the bottom of /work. None right now. */
export const minorProjects: MinorProject[] = [];

export const featuredProjects = projects.filter((p) => p.featured !== false);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
