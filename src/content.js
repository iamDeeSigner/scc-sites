// Sadowski Coaching & Consulting — page copy.
// Mirrors the copy authored in the Paper mid-fi file.

const brand = {
  name: "Sadowski",
  sub: "Coaching & Consulting",
  tagline: "Based in Seattle, serving clients globally.",
  email: "hello@sadowskicoaching.com",
  workEmail: "work@sadowskicoaching.com",
  linkedin: "linkedin.com/in/krystasadowski",
};

const navPages = [
  { file: "coaching.html", label: "Coaching" },
  { file: "recruiting.html", label: "Executive Recruiting" },
  { file: "consulting.html", label: "Consulting & Facilitation" },
  { file: "about.html", label: "About" },
  { file: "contact.html", label: "Contact" },
];

const heroes = {
  home: {
    eyebrow: "Coaching · Recruiting · Facilitation",
    h1: "The decisions that matter most are really about people.",
    lede:
      "Coaching for people at a turning point, executive search for values-driven teams, and facilitation that actually sticks.",
    cta: "Book a Free Exploratory Call",
    photoNote: "Warm workplace photograph",
  },
  coaching: {
    eyebrow: "Coaching for individuals",
    h1: "Successful on paper — and quietly wondering if this is all there is.",
    lede:
      "You've built something real. Now something in you is asking for more than the next rung. Coaching to help you get clear on what you actually want, and step into a career and life that feel like yours.",
    cta: "Book a Free 30-min Coaching Exploratory Call",
    photoNote: "Warm portrait in conversation",
  },
  recruiting: {
    eyebrow: "Executive recruiting",
    h1: "Hire the leader who actually fits.",
    lede:
      "Values-driven executive search for the roles you can't afford to get wrong.",
    cta: "Book a Search Consultation",
    photoNote: "Leadership conversation",
  },
  consulting: {
    eyebrow: "Consulting & Facilitation",
    h1: "Build a team that works — together.",
    lede:
      "Facilitation and consulting to help your team find shared language, real trust, and a way of working that lasts.",
    cta: "Book a Discovery Call",
    photoNote: "Team workshop in progress",
  },
  about: {
    eyebrow: "About",
    h1: "Hi, I'm Krysta.",
    lede:
      "Coach, executive recruiter, and facilitator — here to help people and the teams they build do the best work of their lives.",
    cta: "Book a Call",
    photoNote: "Portrait of Krysta",
  },
};

const home = {
  paths: [
    {
      title: "I want coaching for myself",
      body:
        "You've built a career that looks right from the outside, and something in you keeps asking whether it still fits. Coaching to get clear on what you actually want — through a career move, a bigger role, new parenthood, or a legacy chapter — and the strategy to get there.",
      link: "Explore Coaching",
      href: "coaching.html",
    },
    {
      title: "I need to hire a senior leader",
      body:
        "You have a critical role to fill, and too much rides on it to leave to chance. Values-driven executive search that finds the leader who genuinely fits — aligned on culture and purpose, not just a résumé.",
      link: "Explore Executive Recruiting",
      href: "recruiting.html",
    },
    {
      title: "I want to develop my team",
      body:
        "You have good people, and you can tell you're not yet getting the best of them together. Strengths-based facilitation that builds a shared language and real, lasting shift — not another workshop they've forgotten by Friday.",
      link: "Explore Consulting & Facilitation",
      href: "consulting.html",
    },
  ],
  logoCaption: "Trusted by values-driven organizations and the leaders who run them",
  why: {
    eyebrow: "Why I do this work",
    body:
      "I spent years being successful on paper and quietly wondering if that was the whole story. What changed things wasn't pushing harder — it was getting honest about my strengths, my values, and what I actually wanted, and building the work around them. That's what I do now: help one person find clarity at a turning point, help a company hire a leader who truly fits, help a team rediscover what each person does best. The rigor of the firms I trained in, with the care of someone who's been where you are.",
  },
  newsletter: {
    h2: "Not ready to book? Stay in touch.",
    body:
      "Every so often I share what I'm learning about purpose, strengths, and building a career — or a company — that fits. Occasional, practical, easy to leave anytime.",
    placeholder: "your@email.com",
    button: "Join the list",
  },
  cta: {
    h2: "The best next step is a conversation.",
    body:
      "Whatever brought you here, it starts with one free call. If we're the right fit, we'll know quickly — and if we're not, I'll gladly point you toward someone who is.",
    button: "Book a Free Exploratory Call",
  },
};

const coaching = {
  bio: {
    name: "Krysta Sadowski",
    role: "PCC · Coach, recruiter, facilitator",
    quote:
      "I know how vulnerable it feels to say out loud that something isn't fitting anymore. That's exactly where we'll start — with honesty, and without judgment.",
    photoNote: "Warm, real portrait of Krysta — not stock",
  },
  realProblem: {
    h2: "The real problem isn't a lack of drive.",
    body:
      "If you've lost the thread of what you actually want, it's not because you stopped caring. It's the weight of an inherited playbook — the voice that says you've already made it and shouldn't be asking these questions, that treats exhaustion as proof you're doing it right. You shouldn't have to keep performing in a life that no longer fits. And you shouldn't have to find the way forward alone.",
  },
  recognize: {
    h2: "Recognize yourself?",
    body:
      "If any of these land, you're in the right place. The exploratory call is where we start — with honesty, and without judgment.",
    cardTitle: "This might be you if…",
    items: [
      "You're mid-career and can't tell whether to push through or change course.",
      "You've burned out in a way a vacation doesn't fix.",
      "You're returning from parental leave and nothing quite fits the way it did.",
      "You want the next chapter of your career to mean more than the last.",
    ],
    cta: "Book a Free 30-min Call",
  },
  fourWays: {
    eyebrow: "Four ways we can work together",
    h2: "Four ways we can work together",
    items: [
      {
        label: "Career Coaching",
        body:
          "For when you're ready for change but not sure what it should be. We get clear on what you actually want, then build the one-week strategy — the search, the move, the negotiation — to make it happen.",
      },
      {
        label: "Leadership Coaching",
        body:
          "For stepping into a bigger role and leading as the fullest version of yourself. Grow your impact without abandoning what makes you, you.",
      },
      {
        label: "New Parent Career Coaching",
        body:
          "For integrating who you're becoming as a parent with who you are at work, so both identities have room — and neither runs on empty.",
      },
      {
        label: "Legacy Coaching",
        body:
          "For the chapters that count most. Get intentional about the impact and meaning you want to leave, and align your work with it.",
      },
    ],
  },
  engagement: {
    left: {
      h3: "What a coaching engagement looks like",
      body:
        "Coaching is a focused partnership, typically over several months, built around regular one-to-one sessions. You'll start with a strengths assessment and a clear map of what you want, then do the deep work — paired with practical strategy — between sessions. Every engagement is shaped to you, never a fixed curriculum you have to keep up with.",
    },
    right: {
      h3: "How the work works",
      body:
        "The approach is strengths-based, using CliftonStrengths as a core tool — alongside Appreciative Inquiry and more than twenty years of leadership and organizational development. We start from what's already strong in you, not what's supposedly broken. The result is momentum that runs on you rather than against you.",
    },
  },
  faq: {
    h2: "Questions people ask",
    intro: "Still wondering about something? The exploratory call is the best place to ask.",
    items: [
      {
        q: "How long is a typical engagement?",
        a: "Most run several months; we'll align on it in the exploratory call.",
      },
      {
        q: "What does it cost?",
        a: "Every engagement is tailored, so you'll get a clear proposal after we talk — no guesswork, no pressure.",
      },
      {
        q: "How do I know if we're a fit?",
        a: "That's exactly what the free exploratory call is for. If we're not right for each other, I'll gladly point you to someone who is.",
      },
      {
        q: "In person or virtual?",
        a: "Most coaching happens virtually, so we can work together wherever you are.",
      },
    ],
  },
  cta: {
    h2: "Ready to find out what you actually want?",
    body: "Start with a free, no-pressure conversation.",
    button: "Book a Free 30-min Coaching Exploratory Call",
  },
};

const recruiting = {
  logoCaption: "Leaders placed at organizations like these",
  whyBreaks: {
    h2: "Why senior search breaks down",
    body:
      "Three things usually converge. There's no time to run a proper search on top of the day job. There's no in-house expertise for executive-level hiring, which is a fundamentally different craft than filling mid-level roles. And the stakes are high enough that doing it alone starts to feel reckless. Most search firms don't help — they optimize for volume and speed, surfacing résumés that check boxes while missing the alignment that actually matters. If you've been burned by the wrong fit before, you already know the cost.",
  },
  different: {
    h2: "A different kind of search partner",
    body:
      "SCC is an executive recruiter with the depth of a coach and the background of an HR consultant — which means the search is about fit, not just filling a seat. Every engagement is high-touch and retained, so your search gets real attention rather than being one of fifty on a desk. And because of twenty years in organizational development and talent strategy, the work often starts a step earlier than most: helping you get clear on what the role actually needs, and refining the job description, before the search begins. Most recruiters start only after that thinking is done. Here, it's part of the work.",
  },
  fit: {
    h2: "This is likely a fit if…",
    items: [
      "You're a values-driven, culturally conscious organization — often a B-Corp, ESOP, family-owned business, or nonprofit, frequently in the outdoor, food, or sustainability space.",
      "You're hiring at the Director-through-C-suite level, including Executive Director or board roles.",
      "The base salary sits roughly in the $150K–$600K+ range.",
      "The people you hire and the culture you build are your edge — and you want a search that treats them that way.",
    ],
  },
  process: {
    eyebrow: "The search, step by step",
    h2: "A seven-step search, run with rigor",
    sub: "Structured enough to be fair and thorough, human enough to find real fit.",
    steps: [
      { label: "Discovery", body: "We get deep on the role, the team, and what “fit” really means here." },
      { label: "Search strategy", body: "A tailored map of where the right people actually are — not just who's looking." },
      { label: "Outreach", body: "Personal, discreet approaches — never a job-board blast." },
      { label: "Assessment", body: "Structured interviews against the criteria that matter." },
      { label: "Shortlist", body: "A small slate of genuinely qualified, genuinely interested people." },
      { label: "Offer & close", body: "We help you land your first choice, not your fallback." },
      { label: "Onboarding", body: "We stay close through the first 90 days, when fit is really proven." },
    ],
  },
  stats: {
    h2: "The cost of the wrong hire is real. So is the value of the right one.",
    items: [
      { num: "94%", label: "of placements still in seat at two years" },
      { num: "6 wks", label: "median time to a qualified shortlist" },
      { num: "40+", label: "executive searches led to close" },
      { num: "1st", label: "choice landed — not the fallback" },
    ],
  },
  structure: {
    left: {
      h3: "How the engagement is structured",
      body:
        "Retained and fixed-fee, so incentives stay aligned and there are no surprises. All sourcing costs are included. Fees are split 50% up front and 50% on placement, and every search is backed by a six-month placement guarantee.",
    },
    right: {
      h3: "A sense of the range",
      body:
        "Executive Director for a mission-driven nonprofit · Executive Director for a cooperative · CEO for a land conservancy · VP of Finance & Operations for an education nonprofit · Community Development Director for a B-Corp financial institution.",
    },
  },
  fees: [
    { tier: "Director", price: "Retained", body: "Fixed fee, all sourcing included, six-month guarantee." },
    { tier: "VP / Executive", price: "Retained", body: "High-touch search with structured assessment and a small, real shortlist." },
    { tier: "C-suite / Board", price: "Retained", body: "Full-depth engagement, from role definition through the first 90 days." },
  ],
  track: [
    { role: "Executive Director", org: "Mission-driven nonprofit" },
    { role: "Executive Director", org: "Cooperative" },
    { role: "CEO", org: "Land conservancy" },
    { role: "VP, Finance & Operations", org: "Education nonprofit" },
    { role: "Community Development Director", org: "B-Corp financial institution" },
  ],
  faq: {
    h2: "Questions leaders ask",
    items: [
      { q: "Retained or contingency?", a: "Retained and fixed-fee, which keeps the focus on the right hire rather than a fast one." },
      { q: "What's the fee structure?", a: "A fixed fee, split 50% up front and 50% on placement, with all sourcing costs included. Exact figures come in your proposal." },
      { q: "How long does a search take?", a: "It varies with the role and the market; we'll set realistic expectations together up front." },
      { q: "Is there a guarantee?", a: "Yes — a six-month placement guarantee." },
      { q: "Where do you work?", a: "Based in Seattle, serving organizations nationwide." },
    ],
  },
  cta: {
    h2: "Let's talk about the leader you need to find.",
    body: "Start with a free 60-minute exploratory call — a real conversation about the role and the fit.",
    button: "Book a Free 60-min Exploratory Call",
  },
};

const consulting = {
  doesntStick: {
    h2: "Why most team development doesn't stick",
    body:
      "You've probably done the off-the-shelf workshop — the one with energy that vanished the moment the facilitator left. The problem isn't your team. It's development built for scale instead of for the people in the room. Maybe your team is stretched thin after change, rebuilding trust, and quietly worried about who might leave. Or maybe the opposite is true: you've grown fast, and you want to form well from the start, while the energy and optimism are high. Either way, generic won't get you there.",
  },
  lab: {
    eyebrow: "The Learning Lab",
    h2: "Labs & workshops we run",
    sub: "Starting points, always tailored to the team in the room.",
    items: [
      { label: "StrengthsFinder Lab", body: "See, name, and use what each person on the team does best." },
      { label: "Team Charter Lab", body: "Build the shared agreements that make collaboration work." },
      { label: "New Leader Assimilation", body: "Get a new manager and their team aligned, fast." },
      { label: "Feedback & Trust Lab", body: "Make honest conversations safe, normal, part of how you work." },
      { label: "Offsite Design & Facilitation", body: "Custom offsites people are energized by, not drained." },
      { label: "Values & Culture Workshop", body: "Turn stated values into lived, everyday behavior." },
    ],
  },
  labDark: {
    eyebrow: "The signature engagement",
    h2: "The CliftonStrengths Learning Lab",
    body:
      "The signature engagement runs in three moves: a CliftonStrengths assessment as prework, an immersive half- or full-day Learning Lab where the team learns to see and use each other's strengths, and 1:1 coaching follow-through that turns a single great day into lasting change. That follow-through is the difference — it's what makes the work stick after everyone goes back to their desks.",
    moves: [
      { label: "Assessment as prework", body: "Each person completes a CliftonStrengths assessment before the day." },
      { label: "The Learning Lab", body: "An immersive half- or full-day session to see and use each other's strengths." },
      { label: "1:1 coaching follow-through", body: "Individual coaching that turns one great day into lasting change." },
    ],
  },
  approach: {
    h2: "We start from what's strong, not what's wrong.",
    rows: [
      { title: "We start from what's strong", body: "Using CliftonStrengths and structured facilitation, we surface what each person already does best — then build the work around it." },
      { title: "We make it safe to be honest", body: "Real change needs candor. We build the conditions where people can actually say the true thing — and be heard." },
      { title: "We build habits, not slides", body: "The goal isn't a great workshop day — it's the Monday after. We leave the team with tools they actually keep using." },
      { title: "We leave you able to do it yourselves", body: "You shouldn't need us forever. We transfer the language and the tools so the team can keep going." },
    ],
  },
  outcomes: {
    h2: "What changes after we work together",
    cols: [
      { head: "What shifts", items: ["A shared language for how you work", "Trust that survives hard conversations", "Meetings people don't dread"] },
      { head: "How it feels", items: ["Less second-guessing", "More honest disagreement", "Faster, clearer decisions"] },
      { head: "What lasts", items: ["Habits, not just a good day", "Tools your team keeps using", "A culture that holds under pressure"] },
    ],
  },
  beyond: {
    h2: "Beyond the Learning Lab",
    body:
      "The Learning Lab is the anchor, not the whole offering. SCC also provides strategic HR consulting and a full menu of leadership-development workshops — communication styles, conflict management, psychological safety, situational leadership, navigating change, emotional intelligence, and leading across generations, among others — tailored to what your team actually needs.",
  },
  logoCaption: "Teams we've worked with",
  faq: {
    h2: "Questions leaders ask",
    items: [
      { q: "Half-day or full-day?", a: "Both are available; we'll match the format to your goals and team size." },
      { q: "How big can the group be?", a: "The Learning Lab works for most intact teams; we'll confirm fit in the call." },
      { q: "In person or virtual?", a: "Either. In person brings the most energy; virtual works well when travel isn't practical." },
      { q: "What does it cost?", a: "Engagements come in tiered packages and are tailored, so you'll get a clear proposal after we talk." },
      { q: "Do you travel?", a: "Yes, for in-person work — we'll sort the details in your proposal." },
    ],
  },
  cta: {
    h2: "Let's build something your team will feel.",
    body: "Start with a free 60-minute exploratory call.",
    button: "Book a Free 60-min Exploratory Call",
  },
};

const about = {
  story: {
    eyebrow: "A bit of my story",
    h2: "Why I started Sadowski Coaching & Consulting",
    panel:
      "For years I climbed a ladder I never really chose — successful on paper and quietly wondering if that was all there was. Doing the work of figuring out what I actually wanted changed my life. Now it's the work I do with others.",
    long:
      "I spent years being successful on paper and quietly wondering whether that was the whole story. I'd built a career that looked right from the outside, but I was measuring myself against a definition of success I'd never really chosen — and it was wearing me down in a way that pushing harder only made worse. What finally changed things was getting honest: about my strengths, my values, and what I actually wanted. When I rebuilt my work around those, everything shifted. I started SCC to do that work with other people — and with the organizations that care about their people the way I care about mine — one conversation, one hire, one team at a time.",
    photoNote: "Portrait of Krysta",
  },
  how: {
    h2: "How I work",
    sub: "A few principles that shape every engagement.",
    belief:
      "My belief is simple: people, and the organizations they build, thrive when they can work from their strengths and stay connected to their purpose. So the work is always strengths-based, always tailored, and always honest. I'll tell you what I see, step into the hard conversations when they matter, and never sell you something that isn't right for you. Warmth and rigor aren't a trade-off here — you get both.",
    principles: [
      { label: "Start from strengths", body: "What's strong is a better foundation to build on than what's wrong." },
      { label: "Honesty with warmth", body: "The kind thing and the true thing are usually the same thing." },
      { label: "Fit over speed", body: "The right answer — the right role, the right next step — is worth waiting for." },
      { label: "Leave you stronger", body: "Success means you need me less over time, not more." },
    ],
  },
  creds: {
    h2: "Credentials & training",
    sub: "The rigor behind the warmth — where the approach comes from.",
    items: [
      { label: "ICF Professional Certified Coach", body: "500+ hours of coaching, held to the ICF's ethical and competency standard." },
      { label: "CliftonStrengths Certified", body: "Trained in strengths-based development and team facilitation." },
      { label: "A decade in executive recruiting", body: "Focused since 2016 on C-suite searches for values-driven organizations." },
      { label: "20+ years in leadership development", body: "Organizational development and consulting at Accenture and Gallagher Flynn & Co." },
    ],
    checklist: [
      "Professionally Certified Coach (PCC) through the International Coaching Federation.",
      "Trained in CliftonStrengths and strengths-based methodology, alongside Appreciative Inquiry.",
      "Twenty-plus years in leadership and organizational development, with consulting experience at Accenture, Gallagher Flynn & Co (an RSM Alliance firm), and Grads of Life.",
      "A decade in executive recruiting, focused since 2016 on C-suite searches for values-driven organizations.",
      "Member of the From Within Coaching consortium.",
      "Has lived and worked across three continents; based in Seattle, serving clients globally.",
    ],
  },
  more: {
    h2: "A little more about me",
    body:
      "Outside the work, you'll usually find me in the Pacific Northwest outdoors, with my dog Walter not far behind. I've got Vermont roots, a soft spot for time spent outside, and a real belief that a good life and good work belong together — not in competition.",
  },
  cta: {
    h2: "Let's connect.",
    body: "If any of this resonates, I'd love to talk.",
    button: "Let's Connect",
  },
};

const contact = {
  h1: "Let's talk.",
  eyebrow: "Contact",
  lede:
    "Whether you're exploring coaching, a search, or a team workshop — tell me a little about what's on your mind and I'll be in touch within two business days.",
  preferEmail: "Prefer email?",
  form: {
    name: "Name", namePh: "Your name",
    email: "Email", emailPh: "you@example.com",
    interest: "I'm interested in", interestPh: "Coaching / Recruiting / Consulting…",
    message: "Message", messagePh: "What's on your mind?",
    submit: "Send message",
  },
  booking: {
    eyebrow: "Book a call",
    h2: "Grab a free exploratory call.",
    sub: "Thirty minutes, no agenda — just a conversation to see if we're a fit.",
    org: "Sadowski Coaching",
    title: "Exploratory Call",
    length: "30 min",
    kind: "Video call",
    month: "July 2026",
    day: "Wed, Jul 8",
    slots: ["9:00 am", "10:30 am", "1:00 pm", "3:30 pm"],
    selected: 1,
  },
  options: {
    h2: "Other ways to reach me",
    sub: "Whatever's easiest for you.",
    items: [
      { label: "Email", body: "Prefer to write? Reach me directly and I'll reply within two business days.", link: brand.email },
      { label: "Book a call", body: "Grab a free 30-minute exploratory call — no agenda, just a conversation.", link: "See available times →" },
      { label: "LinkedIn", body: "Want to see more first? Connect with me and follow along there.", link: brand.linkedin + " →" },
    ],
  },
  details: {
    h2: "The details",
    sub: "Everything you might need to get in touch.",
    items: [
      { k: "General inquiries", v: brand.email },
      { k: "Coaching & recruiting", v: brand.workEmail },
      { k: "Based in", v: "Seattle — serving clients globally" },
      { k: "Response time", v: "Within 2 business days", ink: true },
    ],
  },
};

// Shared process copy (used across page types, variant-rendered)
const processCopy = {
  h2: "How working together starts",
  sub: "A simple, human start — no pressure, no template. Here's how the first steps go.",
  tag: "Four steps",
  steps: [
    { label: "Conversation", body: "A free exploratory call: a real conversation about where you are, with no pressure to commit." },
    { label: "Clarify", body: "We get clear on what would actually help, and whether we're the right fit." },
    { label: "Tailored", body: "You get a proposal built for your situation, never a template." },
    { label: "Begin", body: "We start the work, and stay partners well past the first win." },
  ],
};

// Testimonial placeholder copy (variant-rendered)
const testimonials = {
  h2Grid: "What people say",
  h2Panel: "In their words",
  h2Cards: "In their words",
  subCards: "People who've done this work, in their own words.",
  panel: "[Client testimonial — the moment it clicked, said in their own words.]",
  grid: [
    "[Client testimonial — the moment it clicked, in their words.]",
    "[Organizational testimonial — partnership, fit, a lasting placement.]",
    "[Facilitation testimonial — the team shift that outlasted the day.]",
    "[Client testimonial — feeling seen, and the exhale that followed.]",
  ],
  cards: [
    "[Client testimonial — clarity and transformation]",
    "[Client testimonial — feeling seen, the exhale]",
    "[Client testimonial — a move made with confidence]",
  ],
  tag: "Placeholder — to be filled",
};

const logoMarks = ["Alder & Co", "Northwind Foods", "Cascara", "Timberline Trust", "Grove Collective", "Meridian B-Corp"];
const logoNote = "Wordmarks shown for scale — placeholder set.";

module.exports = { brand, navPages, heroes, home, coaching, recruiting, consulting, about, contact, processCopy, testimonials, logoMarks, logoNote };
