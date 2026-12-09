/* ============================================================================
   PORTFOLIO_DATA  —  the ONLY file you need to edit to make this site yours.
   ============================================================================

   HOW TO USE
   ----------
   • Replace any text below with your own. Keep the keys (left side) the same.
   • Images: set `cover` / `src` to a path or URL, e.g. "/images/poster.jpg"
     (put files in the /public/images folder) or "https://...".
     Leave it as `null` and a coloured placeholder is generated automatically.
   • Add a project  → copy one { ... } block inside a category's `projects`
                      array, give it a UNIQUE `id`, and edit the fields.
   • Remove a project → delete its block.
   • Stage artwork   → set `site.stageArt` to your illustration (PNG/SVG/JPG,
                      ideally 6:7 portrait ratio). Then nudge the clickable
                      zones with each category's `hotspot` (percentages of the
                      artwork: top / left / width / height).
   • Doll artwork    → set `site.dollArt` to a transparent PNG of your doll.
                      Position it with `site.dollHotspot`.
   • Tip: while tuning hotspots, set `site.debugHotspots` to true to see boxes.
   ========================================================================== */

export const PORTFOLIO_DATA = {
  /* ------------------------------------------------------------------ SITE */
  site: {
    ownerName: "Your Name",
    shortName: "Y.N.",
    tagline: "Designer, storyteller & occasional troublemaker",

    // Scene 1 — curtain text (styled like a film title card)
    curtainPre: "A",
    curtainTitle: "Portfolio of Wonders",
    curtainWith: "with Your Name",
    curtainPrompt: "Enter the Stage",

    // Scene 2 — stage
    stageHeading: "Pick a corner of the stage",
    stageArt: null, // e.g. "/images/stage.png"  (null = built-in placeholder)
    dollArt: null, // e.g. "/images/doll.png"   (null = built-in placeholder doll)
    // Where the doll stands (percent of the stage artwork)
    dollHotspot: { top: "63%", left: "75%", width: "21%", height: "34%" },
    debugHotspots: false,
  },

  /* ----------------------------------------------------------------- ABOUT
     Opens when the visitor clicks the doll. */
  about: {
    name: "Your Name",
    role: "Multidisciplinary designer & communicator",
    location: "Bangkok, Thailand",
    portrait: null, // optional photo, e.g. "/images/me.jpg" (null = doll illustration)
    bio: [
      "Hello! I'm a designer and storyteller who loves turning messy ideas into small, delightful worlds — brand campaigns, zines, websites and the occasional stage set.",
      "I study at the intersection of communication and design, and I've worked across three countries. I'm happiest when a project needs both a spreadsheet and a glue gun.",
    ],
    skills: [
      {
        group: "Design",
        items: [
          { name: "Visual identity", level: 90 },
          { name: "Editorial / layout", level: 85 },
          { name: "Illustration", level: 70 },
        ],
      },
      {
        group: "Digital",
        items: [
          { name: "Figma", level: 90 },
          { name: "React & Tailwind", level: 65 },
          { name: "Motion / video editing", level: 75 },
        ],
      },
      {
        group: "Communication",
        items: [
          { name: "Copywriting", level: 85 },
          { name: "Project management", level: 80 },
          { name: "Public speaking", level: 75 },
        ],
      },
    ],
    languages: ["Thai — native", "English — fluent", "Korean — conversational"],
    facts: ["☕ Oat flat white", "🎞️ Film photography", "🧵 Embroidery", "🎭 Musical theatre"],
    links: [
      { label: "Email", href: "mailto:hello@example.com" },
      { label: "Instagram", href: "https://instagram.com/" },
      { label: "LinkedIn", href: "https://linkedin.com/" },
      { label: "Résumé (PDF)", href: "/resume.pdf" },
    ],
  },

  /* ------------------------------------------------------------ CATEGORIES
     Order here = order of the numbers 01–05 everywhere in the site.
     `hotspot` = where the clickable zone sits on the stage artwork. */
  categories: [
    /* ============================================================ 01 WORK */
    {
      id: "work",
      label: "Work Experience",
      blurb: "Internships, jobs and freelance gigs — where theory met deadlines.",
      hotspot: { top: "16%", left: "8%", width: "31%", height: "52%" },
      projects: [
        {
          id: "work-lumiere",
          title: "Brand Marketing Intern",
          client: "Studio Lumière",
          role: "Marketing Intern",
          timeline: "Jun – Aug 2025",
          year: "2025",
          tag: "Branding",
          accent: 340, // hue (0–360) for the generated placeholder image
          cover: null,
          summary: "Supported the launch of a seasonal skincare line across four channels.",
          overview:
            "Studio Lumière needed to introduce a limited-edition skincare line to a younger audience without losing its premium feel. I joined the three-person marketing team for the summer launch window.",
          execution: [
            "Built the content calendar and shot list for 24 social posts and 6 short videos, working with an external photographer.",
            "Wrote product copy and email flows, A/B testing subject lines weekly.",
            "Produced a post-campaign deck summarising learnings for the next season.",
          ],
          results: [
            { value: "+38%", label: "Instagram engagement" },
            { value: "2.1×", label: "Email click-through" },
            { value: "1,200", label: "New newsletter subscribers" },
          ],
          gallery: [
            { src: null, caption: "Launch moodboard" },
            { src: null, caption: "Instagram carousel" },
            { src: null, caption: "Email template" },
          ],
        },
        {
          id: "work-bloom",
          title: "Social Media Coordinator",
          client: "Bloom Café",
          role: "Part-time Coordinator",
          timeline: "Jan 2024 – May 2025",
          year: "2024",
          tag: "Social",
          accent: 20,
          cover: null,
          summary: "Ran the café's socials and turned regulars into a community.",
          overview:
            "A neighbourhood café with great coffee and almost no online presence. My brief: make people feel like they already know the place before they walk in.",
          execution: [
            "Defined a warm, slightly cheeky tone of voice and a simple photo style guide the baristas could follow.",
            "Introduced a weekly 'Regular of the Week' feature and a loyalty stamp-card redesign.",
          ],
          results: [
            { value: "4.2k", label: "Followers (from 600)" },
            { value: "+22%", label: "Weekday footfall" },
          ],
          gallery: [
            { src: null, caption: "Feed grid" },
            { src: null, caption: "Loyalty card" },
          ],
        },
        {
          id: "work-papermoon",
          title: "Event Production Assistant",
          client: "Paper Moon Festival",
          role: "Production Assistant",
          timeline: "Nov 2023",
          year: "2023",
          tag: "Events",
          accent: 280,
          cover: null,
          summary: "Backstage and front-of-house for a 3-day indie arts festival.",
          overview:
            "A three-day arts festival with 40 performers and 6,000 visitors. I supported the stage manager and the volunteer team.",
          execution: [
            "Coordinated run-of-show cues and artist hospitality across two stages.",
            "Designed wayfinding signage and the printed programme.",
          ],
          results: [
            { value: "6,000", label: "Visitors" },
            { value: "40", label: "Performers coordinated" },
            { value: "0", label: "Missed cues" },
          ],
          gallery: [
            { src: null, caption: "Programme spread" },
            { src: null, caption: "Backstage" },
          ],
        },
      ],
    },

    /* ================================================== 02 UNIVERSITY */
    {
      id: "university",
      label: "University Projects",
      blurb: "Coursework, capstones and group work from my degree.",
      hotspot: { top: "22%", left: "62%", width: "30%", height: "46%" },
      projects: [
        {
          id: "uni-capstone",
          title: "Capstone: Slow City Wayfinding",
          client: "Faculty of Communication Design",
          role: "Lead Designer",
          timeline: "Aug 2024 – Mar 2025",
          year: "2025",
          tag: "Capstone",
          accent: 200,
          cover: null,
          summary: "A wayfinding system that makes an old market district easier to walk — and linger in.",
          overview:
            "My final-year project explored how signage can slow people down instead of rushing them. The site: a 100-year-old market district with confusing alleys.",
          execution: [
            "Mapped 30 interviews and 4 days of observation into a journey map.",
            "Designed a modular sign system, tested as paper prototypes with 40 visitors.",
            "Presented to a panel of faculty and two city planners.",
          ],
          results: [
            { value: "A", label: "Final grade" },
            { value: "40", label: "Users tested" },
            { value: "−35%", label: "Time lost per visitor" },
          ],
          gallery: [
            { src: null, caption: "Sign family" },
            { src: null, caption: "Journey map" },
            { src: null, caption: "Prototype test" },
          ],
        },
        {
          id: "uni-research",
          title: "Gen-Z & Slow Fashion Study",
          client: "Consumer Behaviour (COMM 312)",
          role: "Researcher, 4-person team",
          timeline: "Sep – Dec 2024",
          year: "2024",
          tag: "Research",
          accent: 150,
          cover: null,
          summary: "Survey and focus-group study on why students say they'll buy secondhand — and don't.",
          overview:
            "A semester-long research project into the intention–action gap in sustainable fashion among university students.",
          execution: [
            "Designed and distributed a 22-question survey (n = 212).",
            "Ran two focus groups; coded transcripts in a shared spreadsheet.",
          ],
          results: [
            { value: "212", label: "Survey responses" },
            { value: "1st", label: "Course poster award" },
          ],
          gallery: [
            { src: null, caption: "Research poster" },
            { src: null, caption: "Data summary" },
          ],
        },
        {
          id: "uni-studio",
          title: "Typography Studio: Letters at Night",
          client: "Design Studio II",
          role: "Designer",
          timeline: "Feb – May 2024",
          year: "2024",
          tag: "Typography",
          accent: 250,
          cover: null,
          summary: "A poster series built from neon signs photographed after dark.",
          overview:
            "Twelve weeks, one theme: 'night'. I built a custom display alphabet from photographs of neon shop signs.",
          execution: ["Photographed signs across the city, vectorised 26 glyphs, and set a poster series."],
          results: [{ value: "26", label: "Custom glyphs" }, { value: "6", label: "Posters printed" }],
          gallery: [{ src: null, caption: "Poster 01" }, { src: null, caption: "Glyph set" }],
        },
      ],
    },

    /* ====================================================== 03 CREATIVE */
    {
      id: "creative",
      label: "Creative Projects",
      blurb: "Self-initiated work made for the joy of it.",
      hotspot: { top: "40%", left: "39%", width: "22%", height: "30%" },
      projects: [
        {
          id: "cre-zine",
          title: "Small Hours (Zine)",
          client: "Self-published",
          role: "Writer, Photographer, Designer",
          timeline: "2024",
          year: "2024",
          tag: "Print",
          accent: 330,
          cover: null,
          summary: "A 48-page risograph zine about insomnia and 3 a.m. snacks.",
          overview: "A personal zine collecting essays, film photos and recipes made between midnight and sunrise.",
          execution: ["Printed 150 copies on a two-colour risograph; hand-bound with red thread."],
          results: [{ value: "150", label: "Copies sold out" }, { value: "6", label: "Indie shops stocking" }],
          gallery: [{ src: null, caption: "Cover" }, { src: null, caption: "Spread" }, { src: null, caption: "Binding" }],
        },
        {
          id: "cre-film",
          title: "Paper Rooms (Short Film)",
          client: "Self-initiated",
          role: "Director, Editor",
          timeline: "2025",
          year: "2025",
          tag: "Film",
          accent: 10,
          cover: null,
          summary: "A 4-minute stop-motion film shot inside a handmade cardboard dollhouse.",
          overview: "A tiny story about a character who redecorates her house to avoid leaving it.",
          execution: ["Built the set from cardboard and fabric; shot 6,000 frames over three weekends."],
          results: [{ value: "6,000", label: "Frames" }, { value: "3", label: "Festival selections" }],
          gallery: [{ src: null, caption: "Set build" }, { src: null, caption: "Still frame" }],
        },
        {
          id: "cre-photo",
          title: "Rooms I Rented",
          client: "Self-initiated",
          role: "Photographer",
          timeline: "2023 – 2024",
          year: "2023",
          tag: "Photography",
          accent: 45,
          cover: null,
          summary: "A film-photo series on temporary homes.",
          overview: "Portraits of the rooms I lived in while studying and travelling, shot on 35mm.",
          execution: ["Shot 12 rolls; selected and sequenced 24 frames for an exhibition."],
          results: [{ value: "24", label: "Frames exhibited" }],
          gallery: [{ src: null, caption: "Room 03" }, { src: null, caption: "Room 07" }],
        },
      ],
    },

    /* ================================================= 04 LANGUAGE */
    {
      id: "language",
      label: "Language & Global Experience",
      blurb: "Living, learning and working across borders.",
      hotspot: { top: "80%", left: "28%", width: "44%", height: "15%" },
      projects: [
        {
          id: "lang-exchange",
          title: "Exchange Semester, Seoul",
          client: "Yonsei University",
          role: "Exchange Student",
          timeline: "Mar – Jun 2024",
          year: "2024",
          tag: "Exchange",
          accent: 190,
          cover: null,
          summary: "A semester of design studies and Korean language in Seoul.",
          overview: "Studied design and intensive Korean while living in a university dorm with students from 14 countries.",
          execution: ["Completed 5 courses; joined a bilingual poster collective; travelled to 6 cities."],
          results: [{ value: "5", label: "Courses" }, { value: "TOPIK 3", label: "Korean level" }],
          gallery: [{ src: null, caption: "Campus" }, { src: null, caption: "Poster collective" }],
        },
        {
          id: "lang-volunteer",
          title: "English Teaching Volunteer",
          client: "Hill Schools Project",
          role: "Volunteer Teacher",
          timeline: "Summer 2023",
          year: "2023",
          tag: "Volunteer",
          accent: 100,
          cover: null,
          summary: "Taught conversational English to 60 primary students for four weeks.",
          overview: "Designed picture-based lessons for a rural school with few printed resources.",
          execution: ["Planned 20 lessons; created illustrated flashcards; ran a closing storybook show."],
          results: [{ value: "60", label: "Students" }, { value: "20", label: "Lessons" }],
          gallery: [{ src: null, caption: "Flashcards" }, { src: null, caption: "Classroom" }],
        },
        {
          id: "lang-certs",
          title: "Language Certifications",
          client: "IELTS · TOPIK",
          role: "Candidate",
          timeline: "2022 – 2024",
          year: "2024",
          tag: "Certificates",
          accent: 60,
          cover: null,
          summary: "English and Korean proficiency, officially stamped.",
          overview: "Proficiency tests taken for study-abroad and work applications.",
          execution: ["Self-study plus weekly conversation exchange with native speakers."],
          results: [{ value: "7.5", label: "IELTS overall" }, { value: "Lv. 3", label: "TOPIK" }],
          gallery: [{ src: null, caption: "Score report" }],
        },
      ],
    },

    /* =================================================== 05 ACHIEVEMENTS */
    {
      id: "achievements",
      label: "Achievements",
      blurb: "Awards, scholarships and moments of public applause.",
      hotspot: { top: "4%", left: "38%", width: "24%", height: "16%" },
      projects: [
        {
          id: "ach-deans",
          title: "Dean's List",
          client: "Faculty of Communication Design",
          role: "Awardee",
          timeline: "2023 – 2025",
          year: "2025",
          tag: "Academic",
          accent: 50,
          cover: null,
          summary: "Six consecutive semesters in the top 5% of the faculty.",
          overview: "Recognised each semester for academic performance.",
          execution: ["Balanced coursework with part-time work and student-club leadership."],
          results: [{ value: "6", label: "Semesters" }, { value: "3.9", label: "GPA" }],
          gallery: [{ src: null, caption: "Certificate" }],
        },
        {
          id: "ach-award",
          title: "National Student Design Award",
          client: "Design Council",
          role: "Winner, Visual Communication",
          timeline: "2024",
          year: "2024",
          tag: "Award",
          accent: 320,
          cover: null,
          summary: "Gold for the 'Letters at Night' poster series.",
          overview: "Selected from 800+ entries from 60 universities.",
          execution: ["Prepared the portfolio, artist statement and 3-minute pitch."],
          results: [{ value: "Gold", label: "Category award" }, { value: "800+", label: "Entries" }],
          gallery: [{ src: null, caption: "Trophy" }, { src: null, caption: "Winning series" }],
        },
        {
          id: "ach-scholar",
          title: "Global Exchange Scholarship",
          client: "University Office of International Affairs",
          role: "Recipient",
          timeline: "2024",
          year: "2024",
          tag: "Scholarship",
          accent: 210,
          cover: null,
          summary: "Full funding for a semester abroad.",
          overview: "Awarded to 5 of 120 applicants on merit and a personal statement.",
          execution: ["Wrote the statement, interviewed with a three-person panel."],
          results: [{ value: "5/120", label: "Selected" }],
          gallery: [{ src: null, caption: "Award letter" }],
        },
      ],
    },
  ],
};
