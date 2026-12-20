import { Sparkles, Target, Accessibility } from 'lucide-react';
import { NavItem, Service, Project, ExperienceCard, ContactInfo } from './types';

// NAVIGATION
export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// CONTACT INFO
export const CONTACT: ContactInfo = {
  email: "castillo.alita@gmail.com",
  linkedin: "https://www.linkedin.com/in/ale-castillo-ld",
  location: "Querétaro, Mexico (US Central Time)",
  cv: "/Alejandra-Castillo-Resume.pdf",
};

// SERVICES (Used for historical context, currently unused in UI)
export const SERVICES: Service[] = [];

// PROJECTS - SELECTED CASE STUDIES
export const PROJECTS: Project[] = [
  {
    id: 21,
    disciplines: ['gtm'],
    summary: "A sales-call diagnostic based on real Gong recordings revealed a product-knowledge gap. I used that insight with the enablement team to shape onboarding, refresher training and practical job aids for sellers across NORAM and EMEA.",
    scope: "Onboarding, team-wide refresher and a 5-week self-paced SAP enablement journey",
    audience: "New hires, AEs, BDRs, SDRs, SEs and CSMs across NORAM and EMEA",
    keyInsight: "The gap wasn't discovery. Sellers understood customer needs but struggled to recommend the right solution.",
    title: "Sales Readiness Program: From Call Data to Targeted Learning",
    category: "Sales Enablement",
    year: "Global SaaS company · NORAM & EMEA",
    description: "The gap wasn't discovery. A diagnostic based on real sales calls revealed a product-knowledge gap. I helped translate that insight into targeted onboarding, refresher training and in-call job aids.",
    image: "/case-sales-readiness-hero.webp",
    imageAlt: "Sales enablement case study, from call data to targeted learning, in four steps: 01 Diagnose, a simulated call based on real Gong recordings; 02 Pinpoint, sellers read the need but picked the wrong solution; 03 Design, onboarding and MindTickle call simulations; 04 Support, in-call job aids for quick product lookups.",
    role: "Global Enablement Learning Experience Designer",
    timeline: "4 months, diagnostic to rollout",
    tools: ["Gong call recordings", "MindTickle", "Call simulations", "Job aids", "Microlearning", "Canva"],
    overview: "Sellers were reaching prospects and booking calls, but struggled to close deals. Instead of assuming they needed discovery training, we designed a simulated sales call, modeled on real Gong recordings, to identify the underlying performance gap.",
    challenges: [
      {
        title: "The gap was consultative, not discovery",
        description: "The diagnostic showed sellers could read the customer's need, but they weren't offering the right solution for it."
      },
      {
        title: "Shallow product knowledge, no support in the moment",
        description: "Sellers didn't know the product catalog in depth and had no job aids for quick lookups during live calls."
      }
    ],
    solution: "I contributed to a targeted learning program combining product training, recurring sales simulations in MindTickle and in-call job aids. The SAP enablement journey moved from foundational knowledge to competitive positioning and objection handling. I also designed a customer-centricity soft-skills refresher and trained reps on how partner platforms work, and the team redesigned the BANT microlearning.",
    outcome: "Job aids became a recurring resource in enablement training. The program was designed around the product-knowledge gap identified through the diagnostic.",
    detailImages: [
      "/sales-readiness-sap-journey.webp",
      "/sales-readiness-takeaways.webp"
    ],
    detailCaptions: [
      "SAP journey map: five weeks of self-paced enablement, showing the sequence of topics and the time each week takes.",
      "Key takeaways job aid: a resource designed around the phases of a sales conversation, from building SAP foundations to competitive positioning."
    ],
  },
  {
    id: 22,
    disciplines: ['gtm', 'learning'],
    summary: "An interactive, bilingual branching scenario that lets SaaS sellers practice discovery questions before recommending a solution.",
    scope: "Six scenes, 8 to 10 minutes, English with full Spanish localization",
    audience: "Account Executives and SDRs learning consultative discovery",
    keyInsight: "Sellers can treat a feature request as the whole need and jump to a demo, so the scenario only rewards the questions that uncover the real problem.",
    demoDuration: "8–10 min",
    title: "The Discovery Lab: From Feature Requests to Business Needs",
    category: "Scenario-Based Learning",
    year: "2026 · Fictional case",
    description: "Practice a SaaS discovery call in a branching simulation where the questions you choose shape the conversation. Explore bilingual, scenario-based learning in an interactive demo.",
    image: "/case-discovery-lab.svg",
    imageAlt: "Cover of The Discovery Lab: an illustrated learning designer at a laptop surrounded by discovery icons, a question bubble and notes.",
    role: "Learning strategy, scenario architecture, script (EN/ES), assessment rubric, UX direction and testing",
    timeline: "Portfolio proof of concept",
    tools: ["Branching scenario design", "Practice rubric", "HTML/CSS/JS", "AI-assisted coding", "WCAG 2.2 AA targets"],
    overview: "A fictional, browser-native simulation for Account Executives and SDRs learning consultative discovery. A prospect asks for a reporting dashboard; the learner decides whether to demo, diagnose or qualify, and the prospect only reveals the real business problem when the learner asks the right questions.",
    challenges: [
      {
        title: "The designed performance problem",
        description: "Sellers can treat a feature request as the whole need and jump to a demo, missing the workflow pain, business impact and stakeholders behind it. This is a fictional case, not a claim about any employer or client."
      },
      {
        title: "Assess judgment, not recall",
        description: "Instead of a quiz, learners sort what they know from what they assume, then choose and justify a next step. The same choice is strong or weak depending on the evidence they uncovered."
      }
    ],
    solution: "Six scenes, 8 to 10 minutes: a briefing, a branching conversation with recovery paths, an evidence board that reflects only what the prospect said, an evidence-aware next step and a debrief that quotes the learner's own choices. A Designer's notes toggle shows the reasoning behind each screen. English is the source language with a full Spanish localization.",
    outcome: "A self-contained portfolio demonstration of scenario design, bilingual adaptation and AI-assisted development. It is not a commissioned client project or a measured business result; the accessibility section above lists what has and hasn't been tested.",
    decisions: {
      eyebrow: "Behind the learning",
      heading: "Three design decisions that shaped the experience",
      items: [
        {
          title: "Practice before explanation",
          description: "I designed branching choices so each question has a consequence in the conversation. Learners decide before receiving any instruction, practicing decision-making rather than recalling information."
        },
        {
          title: "Evidence-aware learning",
          description: "The evidence board separates confirmed information, assumptions and unanswered questions, helping learners notice the gaps in what they actually know."
        },
        {
          title: "Feedback beyond right or wrong",
          description: "The debrief evaluates four discovery behaviors and connects the learner's own choices to a targeted coaching question for next time."
        }
      ]
    },
    accessibility: {
      done: [
        "Keyboard-only run-through of the full flow: native buttons and radio groups, visible focus, and focus moved to each new reply",
        "Reflow at 320 px wide with no horizontal scrolling",
        "Text and key UI states checked against WCAG 2.2 AA contrast",
        "Respects reduced-motion and reduced-transparency settings; no timers or auto-advance",
        "Screen reader announcements are built in (live regions, labeled groups, a text alternative for Morgan's mood) but have not been tested with a screen reader yet"
      ],
      next: [
        "Screen reader testing with NVDA + Chrome and VoiceOver + Safari (macOS and iOS)",
        "Text resize and 200% zoom check",
        "Usability sessions with sellers, then a documented list of findings and fixes"
      ]
    },
    detailImages: [
      "/discovery-lab-1.webp",
      "/discovery-lab-2.webp",
      "/discovery-lab-3.webp"
    ],
    detailCaptions: [
      "Scene 01: the learner opens with a budget question. Morgan turns guarded, and the next step is a chance to recover, not a \u201cwrong answer\u201d screen.",
      "Scene 03: the evidence board. Cards only state what Morgan actually said; everything else is sorted as an assumption or an open question.",
      "Scene 05: the debrief rates four discovery behaviors and quotes the learner's own choices back, with a question to try next time."
    ],
    link: {
      href: "/discovery-lab/",
      label: "Try the Live Simulation",
      note: "Explore the simulation as a learner, then turn on Designer's Notes to see the instructional thinking behind each screen."
    },
  },
  {
    id: 23,
    disciplines: ['gtm'],
    summary: "I audited partner content and developed practical governance guidance to support the transition from Highspot to Sana Labs.",
    scope: "Partner content: audit, keep/retire decisions, naming standards and SCORM testing",
    audience: "AEs, SEs, Customer Success and partners",
    keyInsight: "The problem wasn't the platform: duplicate versions with no owner made content impossible to trust, so governance had to come before the move.",
    title: "Enablement Content Migration: From Chaos to One Source of Truth",
    category: "Content Governance",
    year: "Identity security SaaS · Migration still in progress when I left",
    description: "From duplicate decks and unowned versions to a more structured content migration. I audited partner materials and created governance guidance for the move from Highspot to Sana Labs.",
    image: "/case-content-migration-hero.webp",
    imageAlt: "Content governance case study, from content chaos to one source of truth, in four steps: 01 Audit, inventory of all partner content; 02 Decide, keep or retire with partners and team; 03 Govern, naming rules for files and folders; 04 Migrate, test SCORM to reuse, update or rebuild.",
    role: "GTM Enablement Instructional Designer (partner content scope)",
    timeline: "Migration planning and testing, 2026",
    tools: ["Highspot", "Sana Labs", "SCORM", "Content audit", "Governance standards"],
    overview: "Highspot had grown into a repository with no clear owner. Categories existed, but nobody centralized the content, so different people created their own versions of the same material. Searching for a deck returned several versions, and no one knew which was the most complete or current. The move to Sana Labs was a chance to modernize, organize and optimize the content for AEs, SEs, Customer Success and partners, not just copy the mess into a new platform.",
    challenges: [
      {
        title: "Duplicate versions, no owner",
        description: "Content couldn't be reused or kept up to date, because nobody could tell which version was the right one."
      },
      {
        title: "Not everything could move as-is",
        description: "Existing SCORM packages had to be tested before migration to know what could be reused, updated or rebuilt."
      }
    ],
    solution: "I audited all partner content in Highspot and decided what stayed and what was retired together with partners, my manager and the Enablement team. I wrote governance documents, including naming conventions for files and folders, so the new platform wouldn't repeat the old problem. With the team, we tested whether our SCORM packages worked in Sana Labs and sorted every asset into move as-is, update or rebuild.",
    outcome: "The work produced a partner content inventory, keep/retire decisions, naming standards and a migration plan, plus governance guidance for future enablement materials. I left the company before the migration was completed, so completion and adoption results were not observed.",
    decisions: {
      eyebrow: "Behind the migration",
      heading: "Three decisions that shaped the work",
      items: [
        {
          title: "Let users shape the cut",
          description: "Partners helped decide what stayed, because they knew which content they actually used."
        },
        {
          title: "Governance before migration",
          description: "The migration needed more than moving files. Naming and structure rules came first, so every contributor, and future AI-assisted materials, would follow the same structure from day one."
        },
        {
          title: "Test before moving",
          description: "Validating SCORM compatibility early showed what could be reused and avoided rebuilding content that still worked."
        }
      ]
    },
    detailImages: [],
  },
  {
    id: 25,
    disciplines: ['learning'],
    scope: "Seven short lessons, in person and on the phone, EN/ES",
    audience: "Front desk and patient access staff at outpatient clinics",
    demoDuration: "Seven lessons",
    title: "The Front Desk: Privacy Under Pressure",
    category: "Compliance Microlearning",
    year: "Fictional case · Reimagined from MedTrainer",
    description: "A bilingual healthcare microlearning scenario where front desk staff practice de-escalating a difficult interaction while protecting patient privacy.",
    image: "/front-desk-cover.webp",
    imageAlt: "Cover of The Front Desk course: an illustrated woman in a glowing circle beside the title Privacy Under Pressure and a Start course button.",
    role: "Learning strategy, script (EN/ES), scenario and rubric design, visual direction, UX and AI-assisted build",
    timeline: "Portfolio proof of concept",
    tools: ["Scenario design", "HHS HIPAA guidance (45 CFR 164.510(b))", "HTML/CSS/JS", "AI-assisted coding", "WCAG 2.2 AA targets"],
    overview: "A reimagining of a de-escalation module I designed at MedTrainer for a healthcare training client, which taught healthcare staff to calm tense situations in clinical settings. Here I focused it on the clinic front desk and added a second skill: protecting patient privacy under pressure. The result is a fictional, browser-native microlearning course for front desk and patient access staff at outpatient clinics. Lena arrives scared and angry, demanding to know why her brother Marco is having more tests. Across seven short lessons, in person and later on the phone, the learner has to lower her tension without disclosing anything Marco hasn't agreed to share.",
    challenges: [
      {
        title: "The designed performance problem",
        description: "Under emotional pressure, staff tend to either over-share to make the conflict stop, or shut down with \"I can't tell you anything, HIPAA,\" which escalates it. This is a fictional case, not a claim about any employer or client."
      },
      {
        title: "Make an abstract rule feel like a real trade-off",
        description: "Privacy rules are easy to recite and hard to apply when someone is yelling at the counter. The learner needs to feel why the fastest way to calm someone is often the riskiest."
      }
    ],
    solution: "Seven lessons in a Rise-style flow: a briefing card, three in-person scenes, a care team chat, a phone call and a debrief. Every response moves two meters at once, Lena's tension and Marco's privacy, and over-sharing calms her for a moment but opens the door to the next demand. The debrief shows a tension timeline, flags each privacy breach and rates four behaviors (acknowledge, protect, offer a path, right-size) with the learner's own words quoted back. A Designer's Notes toggle explains the reasoning behind each lesson. English is the source language with a full Spanish localization.",
    outcome: "Built as a working prototype with AI-assisted coding. Performance impact has not been measured; the accessibility section below lists exactly what has and hasn't been verified.",
    decisions: {
      eyebrow: "Behind the learning",
      heading: "Three design decisions that shaped the experience",
      items: [
        {
          title: "Two meters, one decision",
          description: "Tension and privacy move together, so learners discover that strong responses lower the tension and keep privacy intact, instead of trading one for the other."
        },
        {
          title: "Over-sharing has a visible cost",
          description: "When the learner discloses too much, Lena calms down for a moment and then asks for more, showing why giving in doesn't end the conflict."
        },
        {
          title: "The phone raises the stakes",
          description: "The final scene moves to a phone call, where staff can't verify who they're talking to and earlier permission doesn't carry over to new information."
        }
      ]
    },
    accessibility: {
      done: [
        "Keyboard-only run-through: native buttons and radio groups, visible focus, and focus moved to the feedback after each response",
        "Live announcements for tension and privacy changes; tension always shown with a text label, never color alone",
        "Text contrast checked against WCAG 2.2 AA, including white text on gradients",
        "Reflow at 320 px wide with no horizontal scrolling",
        "Respects reduced-motion settings; no timers or auto-advance"
      ],
      next: [
        "Screen reader testing with NVDA + Chrome and VoiceOver + Safari (macOS and iOS)",
        "Text resize, 200% zoom and text spacing checks",
        "Usability sessions with front desk staff, then a documented list of findings and fixes"
      ]
    },
    detailImages: [
      "/front-desk-arrival.webp",
      "/front-desk-phone.webp",
      "/front-desk-debrief.webp"
    ],
    detailCaptions: [
      "Lesson 2: the learner acknowledges Lena's fear without confirming Marco is a patient. Both meters update with the response.",
      "Lesson 6: two days later, Lena calls demanding Marco's results. Her portrait and the scene colors reflect her tension.",
      "Debrief: an animated tension timeline flags each privacy breach, and four behaviors are rated with the learner's own words quoted back."
    ],
    link: {
      href: "/front-desk/",
      label: "Start the Course",
      note: "Go through it as a learner, then turn on Designer's Notes to see the instructional thinking behind each lesson."
    },
  },
  {
    id: 26,
    disciplines: ['learning'],
    audience: "Healthcare staff",
    title: "The Influenza Vaccine: A Storyline Course, Rebuilt",
    category: "Healthcare E-Learning",
    year: "MedTrainer project · Recreated 2026",
    description: "A Storyline course that organizes clinical content into a guided learning experience with a navigation tutorial, topic interactions and a knowledge check.",
    image: "/influenza-cover.webp",
    imageAlt: "Title screen of The Influenza Vaccine course: teal type on a dark purple background with a start button.",
    role: "Learning Experience Designer: instructional design and Storyline development",
    timeline: "Original built at MedTrainer · HTML recreation 2026",
    tools: ["Articulate Storyline 360 (original)", "Storyline player navigation", "Knowledge check", "HTML/CSS/JS (recreation)"],
    overview: "A course on the influenza vaccine for healthcare staff that I designed and built in Articulate Storyline for MedTrainer. The source files stayed with the company and only a screen recording survived, so I rebuilt it as a navigable HTML sample that keeps the original's Storyline player, structure and interactions.",
    challenges: [],
    solution: "The learner starts with a guided tour of the course player, then meets the flu's impact and four learning objectives. A topic menu lets them explore epidemiology, pathophysiology, symptoms and diagnosis, and prevention in any order, with a check mark on each topic visited, before a three-question knowledge check with feedback.",
    detailImages: [],
    link: {
      href: "/influenza/",
      label: "Open the Course",
      note: "A partial recreation built from a screen recording of the original Storyline course."
    },
  },
  {
    id: 28,
    disciplines: ['learning'],
    audience: "Managers at healthcare organizations",
    title: "Giving Employees Feedback: A Rise Catalog Course",
    category: "Catalog E-Learning",
    year: "MedTrainer catalog course",
    description: "An Articulate Rise course that guides managers through feedback criteria, interactive practice and a scored knowledge check.",
    image: "/rise-giving-feedback-poster.jpg",
    imageAlt: "Title screen of the Giving Employees Feedback course in Articulate Rise.",
    video: "/rise-giving-feedback-clip.mp4",
    videoLabel: "Giving Employees Feedback: 20-second silent screen recording of the Rise course",
    role: "Learning Experience Designer: instructional design and Rise development",
    timeline: "Built at MedTrainer",
    tools: ["Articulate Rise 360", "Interactive practice", "Scored knowledge check"],
    overview: "A course I designed and built in Articulate Rise for MedTrainer's off-the-shelf catalog, distributed to healthcare organizations through LMS partners. It guides managers through feedback criteria, interactive practice and a scored knowledge check. The source files stayed with the company, so this is a screen recording.",
    challenges: [],
    detailImages: [],
  },
  {
    id: 27,
    disciplines: ['learning'],
    scope: "Three stages, nine onboarding steps",
    audience: "New hires",
    title: "Kyla's Journey: An Onboarding Learning Path",
    category: "Learning Path Design",
    year: "Corporate client · Recreated 2026",
    description: "A gamified onboarding path that guides new hires through HR compliance, on-the-job learning and professional growth.",
    image: "/kyla-cover.webp",
    imageAlt: "Illustrated onboarding road map: Kyla on the left and a road through three numbered stages: HR Compliance, On-the-Job Training and Grow.",
    role: "Learning Experience Designer",
    timeline: "Original: static journey map · Interactive recreation 2026",
    tools: ["Learning path design", "Illustrated journey map", "Gamification", "HTML/CSS/JS (recreation)"],
    overview: "An onboarding learning path I designed for a corporate client as an illustrated journey map, following a new hire, Kyla, through three stages. The original was a static image; for this portfolio I rebuilt it as an interactive map where completing one stage unlocks the next.",
    challenges: [],
    solution: "Nine steps across three stages: HR Compliance (policies, compliance training, code of ethics), On-the-Job Training (meet the team, shadowing and mentoring, buddy check-ins) and Grow (development plan, team rituals, feedback campaigns). A progress bar and a van driving along the road show how far the learner has come.",
    detailImages: ["/kyla-cover.webp"],
    detailCaptions: ["The journey map: three stages laid out as a road, each stop opening the steps for that part of onboarding."],
    link: {
      href: "/kyla/",
      label: "Explore the Journey",
      note: "Step descriptions are sample content written for this recreation."
    },
  },
  {
    id: 24,
    disciplines: ['learning'],
    audience: "Hospital staff working under Biosafety Level (BSL) standards",
    title: "Biosafety Training: Making Dense Compliance Content Stick",
    category: "Compliance Training",
    year: "Hospital client",
    description: "Hospital biosafety learning designed around regulatory content, topic-specific formats and practical downloadable job aids.",
    image: "/case-biosafety.svg",
    imageAlt: "Diagram of the project: map content by type, match each need to a design solution, negotiate functional visuals, deliver on deadline with job aids.",
    role: "Learning Experience Designer: QC across all modules, consistency across designers, downloadable job aids",
    timeline: "Fixed client deadline, delivered alongside parallel projects",
    tools: ["Articulate Storyline", "Adobe Creative Suite", "Motion graphics", "Infographic job aids"],
    overview: "A hospital needed complete Biosafety Level (BSL) training that met specific regulatory standards. The content was dense: step-by-step procedures, many acronyms and technical terminology that staff had to remember and apply on the job. Several designers built the modules in parallel, on a fixed deadline.",
    challenges: [
      {
        title: "Dense, high-stakes content",
        description: "Procedures, acronyms and terminology all needed a different treatment to be remembered and applied correctly."
      },
      {
        title: "3D wishes vs. a fixed deadline",
        description: "The client asked for 3D scenarios that the timeline and the tools available at the time couldn't support."
      }
    ],
    solution: "The team mapped the content by type and validated a solution for each with the client: procedure graphics, flip cards for acronyms, an interactive glossary, downloadable infographic job aids recapping each module, and reinforcement acknowledgements with case studies and short quizzes. We negotiated real photography, vector illustrations and simple motion graphics instead of 3D. My role: running QC rounds across every module, keeping modules built by different designers consistent, and developing the downloadable job aids.",
    outcome: "A complete, regulation-aligned BSL course delivered on deadline, with a visual approach the client agreed to and job aids staff could keep after the course.",
    detailImages: [],
  },
  {
    id: 9,
    disciplines: ['learning'],
    audience: "Medical staff",
    title: "Hand Hygiene Microlearning",
    category: "Compliance Training",
    year: "MedTrainer project · Recreated 2026",
    description: "A visual tutorial and practical job aids designed as an alternative to a linear, click-next compliance module.",
    image: "/hand-hygiene-cover.webp",
    imageAlt: "Illustrated tutorial pairing each handwashing step with its instruction.",
    role: "Learning Experience Designer",
    timeline: "6 weeks",
    tools: ["Storyline 360", "Vyond", "Audacity", "Vector illustration", "NotebookLM (recreation prototype)"],
    overview: "Typical compliance training is a dry, click-next experience. I redesigned the handwashing module as a highly visual tutorial that pairs each correct technique with its instructional concept at the moment it's shown. The original files stayed with MedTrainer, so the visuals shown here are a 2026 recreation for my portfolio, following the same design steps.",
    challenges: [
      {
        title: "Passive compliance training",
        description: "Staff clicked through text-heavy slides without retaining the correct technique."
      },
      {
        title: "Recall on the job",
        description: "Staff needed a quick reminder at the point of care, not just during the course."
      }
    ],
    solution: "A microlearning tutorial plus printable job aids, so the technique stays visible where staff actually wash their hands. In the original, I designed every visual myself with vector illustrations. For this recreation, I prototyped the visual approach with NotebookLM, then produced the final screens with stock imagery.",
    detailImages: [
      "/hand-hygiene-1.webp",
      "/hand-hygiene-2.webp"
    ]
  }
];

// APPROACH CARDS
export const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    title: "Sales & GTM Enablement",
    icon: Target,
    problem: "Sellers book meetings but don't close, or ramp too slowly on complex products.",
    solution: "Diagnose the real skill gap from call data, then build onboarding, refreshers, job aids and practice simulations around it.",
    benefit: "Revenue teams that sell complex SaaS with confidence, measured by what they do differently."
  },
  {
    title: "AI-Accelerated Content",
    icon: Sparkles,
    problem: "Product launches move faster than training can keep up.",
    solution: "Use generative AI for outlining, scripting, video (Synthesia) and rapid prototyping, with human judgment on every decision.",
    benefit: "Launch-speed learning that stays accurate and on-brand."
  },
  {
    title: "Accessible by Default",
    icon: Accessibility,
    problem: "Training that excludes part of the audience, or fails an accessibility review late in the project.",
    solution: "Design to WCAG from the first storyboard: captions, contrast, keyboard navigation and plain language.",
    benefit: "Inclusive learning that works for every learner and every market."
  }
];
