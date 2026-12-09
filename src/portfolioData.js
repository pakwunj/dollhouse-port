/* ============================================================================
   PORTFOLIO_DATA  —  the ONLY file you need to edit to update your content.
   Content below comes from "Port for Lineman" (Pakwun Jindarat's portfolio PDF).
   ============================================================================

   HOW TO EDIT
   -----------
   • Change any text. Keep the keys (left side) the same.
   • Add a project  → copy one { ... } block inside a category's `projects`
                      array, give it a UNIQUE `id`, edit the fields.
   • Remove a project → delete its block.
   • Media files live in  public/media/  and are referenced WITHOUT a leading
     slash, e.g.  "media/img/yupp-content.jpg".  Use the helpers below:
         img("name")            → public/media/img/name.jpg
         doc("name", 5)         → pages 1..5 of public/media/doc/name-1.jpg …
         video("name")          → public/media/video/name.mp4 (+ name.jpg poster)
   • A project may have:
         gallery: [{src, caption}]            photos
         videos:  [{src, poster, caption}]    local mp4 (plays in the page)
                  [{href, poster, caption}]   link-out video (e.g. YouTube)
         docs:    [{title, pages:[...], href}] document pages viewer
         links:   [{label, href}]             external links (Drive, IG, …)
   • Stage artwork   → set `site.stageArt` and move the zones with each
                      category's `hotspot` (percent of the artwork).
                      `site.debugHotspots: true` draws the zone boxes.
   ========================================================================== */

const img = (n) => `media/img/${n}.jpg`;
const doc = (n, count) => Array.from({ length: count }, (_, i) => `media/doc/${n}-${i + 1}.jpg`);
const video = (n) => ({ src: `media/video/${n}.mp4`, poster: `media/video/${n}.jpg` });
const yt = (id, caption) => ({ href: `https://youtu.be/${id}`, poster: `media/video/yt-${id}.jpg`, caption });
const drive = (id) => `https://drive.google.com/file/d/${id}/view`;

export const PORTFOLIO_DATA = {
  /* ------------------------------------------------------------------ SITE */
  site: {
    ownerName: "Pakwun Jindarat",
    shortName: "Kwun",
    tagline: "Marketing × Cinema & Digital Media",

    // Scene 1 — curtain title card
    curtainPre: "A",
    curtainTitle: "Portfolio of Wonders",
    curtainWith: "with Pakwun Jindarat · พาขวัญ",
    curtainPrompt: "Enter the Stage",

    // Scene 2 — stage
    stageHeading: "Pick a corner of the stage",
    stageArt: null, // e.g. "media/stage.png"  (null = built-in placeholder)
    dollArt: null, // e.g. "media/doll.png"   (null = built-in placeholder doll)
    dollHotspot: { top: "63%", left: "75%", width: "21%", height: "34%" },
    debugHotspots: false,
  },

  /* ----------------------------------------------------------------- ABOUT */
  about: {
    name: "Pakwun Jindarat",
    thaiName: "พาขวัญ จินดารัตน์",
    nickname: "Kwun (ขวัญ)",
    role: "Junior Marketing · Cinema & Digital Media Management",
    school: "Srinakharinwirot University — B.A. Cinema and Digital Media (major: Cinema and Digital Media Management)",
    portrait: img("about-cutout"),
    quote:
      "I'm passionate about how creativity meets business — especially where data, partnership, and audience insights come together to build meaningful connections between artists and brands.",
    bio: [
      "I am a senior in Srinakharinwirot University's Bachelor of Arts Program in Cinema and Digital Media, majoring in Cinema and Digital Media Management.",
      "Driven by a curiosity for how culture, visuals, and consumer behavior shape decisions, I have evolved from crafting stories to designing end-to-end campaigns that turn audience insights into measurable action.",
      "Through hands-on marketing roles at COSCI, UWE Bristol, Warner Bros. (FE) Inc., Universal Music Thailand, and YUPP! Entertainment, I have built a strong foundation in campaign planning, copywriting, and cross-functional execution. Working in fast-paced environments taught me how to bridge creative ideas, online-to-offline (O2O) touchpoints, and performance data to take promotional rollouts smoothly from brief to launch.",
      "Known for my attention to detail, adaptability, and pulse on social and dining trends, I thrive on collaborating across teams and iterating quickly based on data. I am eager to bring this blend of creative instinct and structured execution to build high-impact campaigns that drive real-world conversion.",
    ],
    photos: [img("about-1"), img("about-2"), img("about-3"), img("about-4"), img("about-5")],
    skills: [
      {
        group: "Technical skills",
        items: [
          { name: "Data & Performance Tracking", detail: "Google Sheets & Excel to organize campaign data, track performance metrics, and draw actionable insights." },
          { name: "Campaign Execution & QA", detail: "Drafting creative briefs, managing end-to-end timelines, and reviewing promotional materials across online and offline (O2O) touchpoints." },
          { name: "Bilingual Copywriting", detail: "Writing, editing, and proofreading persuasive Thai and English copy for banners, social posts, and campaign communications." },
          { name: "Social Media & Strategy", detail: "Curating platform-specific content, coordinating KOLs, and executing creative strategies that drive engagement and action." },
          { name: "Content & Design Tools", detail: "Canva, Procreate, and InShot for rapid promotional visuals, infographics, and short-form video editing." },
        ],
      },
      {
        group: "Soft skills",
        items: [
          { name: "Public Speaking & Communication", detail: "Emcee, speech and debate competitions, and COSCI New Gen 2023 (including question-answering and teamwork)." },
          { name: "Leadership & Team Collaboration", detail: "Short film projects and university clubs and committees." },
          { name: "Time Management & Event Coordination", detail: "Committee member of the Communication Skills Club; organizing events for the faculty." },
        ],
      },
    ],
    languages: [
      "Thai — native",
      "English — B2 (CU-TEP 89/120)",
      "German — B1 (Fit in Deutsch 83/100)",
      "Korean — TOPIK I Level 2 (163/200)",
    ],
    links: [
      { label: "pakwun.putthakhoon@gmail.com", href: "mailto:pakwun.putthakhoon@gmail.com" },
      { label: "+66 85 909 0544", href: "tel:+66859090544" },
      { label: "Line: pakwun.p", href: "https://line.me/ti/p/~pakwun.p" },
      { label: "Instagram @pakwun", href: "https://www.instagram.com/pakwun" },
      { label: "LinkedIn", href: "http://www.linkedin.com/in/pakwunjindarat" },
      { label: "Get to know Pakwun (site)", href: "https://pakwunputthakhoon.wixsite.com/gettoknowpakwunj" },
    ],
    closing: "Let's create something extraordinary.",
    closingQuote:
      "Extraordinary work happens when people with shared passion come together. I'm excited to bring my skills, creativity, and determination to the table to craft something truly remarkable.",
  },

  /* ------------------------------------------------------------ CATEGORIES */
  categories: [
    /* ============================================================ 01 WORK */
    {
      id: "work",
      label: "Work Experience",
      blurb: "Music, entertainment and film-distribution marketing, plus a filmmaking course and marketing competitions.",
      hotspot: { top: "16%", left: "8%", width: "31%", height: "52%" },
      projects: [
        {
          id: "work-yupp",
          title: "Junior Marketing",
          client: "YUPP! Entertainment",
          role: "Junior Marketing",
          timeline: "2026",
          year: "2026",
          tag: "Music · Entertainment",
          cover: img("cov-yupp"),
          summary: "Campaign management, KOL operations and on-ground content for YUPP!'s artists.",
          overview:
            "Marketing role at YUPP! Entertainment covering project management, KOL and media operations, content production and multi-month campaign strategy for artists including PANPAN YEEYEE, MILLI and MARQUISE.",
          execution: [
            "Project Management & Brand Collaboration: acted as Project Manager for the PANPAN YEEYEE SPECIAL FRAME DROP at SCULPTURE BANGKOK photobooth campaign (\"คนนี้สิวะ\"), overseeing partner deliverables and producing promotional content across YUPP! and PANPAN YEEYEE's channels.",
            "KOL & Media Operations: managed primary KOL and media coordination for MILLI's \"Jaa Ehh\" Asia Tour in BKK, alongside song-specific KOL seeding for MILLI (\"Miss Chacheap\"), GALCHANIE, and deasy.",
            "Content Production & On-Ground Support: produced song-specific social media trends, short-form content, and BTS footage for Night Session (PANPAN YEEYEE x NAMEMT) and TCTV, and supported live activations for YUPP! BOYZ (Random Dance), MILLI's Asia Tour, L.U.N. FEST, Melody of Life (FLOWER.FAR, PANPAN YEEYEE), and MILLI x AAPE.",
            "Multi-Phase Marketing Strategy: built multi-month, full-funnel rollout plans (pre-release to post-release) for MARQUISE's \"OVERTIME\" (with a high-frequency content calendar) and PANPAN YEEYEE's \"คนนี้สิวะ\" (including world-building concepts).",
          ],
          results: [{ value: "95+", label: "user engagements on the PANPAN YEEYEE frame-drop campaign" }],
          gallery: [
            { src: img("yupp-photobooth"), caption: "PANPAN YEEYEE frame drop at SCULPTURE BANGKOK" },
            { src: img("yupp-content"), caption: "On-ground support & live activations" },
            { src: img("yupp-marquise"), caption: "MARQUISE × PANPAN YEEYEE marketing strategy decks" },
            { src: img("yupp-me"), caption: "At YUPP!" },
          ],
        },
        {
          id: "work-umg",
          title: "Content Creative, Domestic Marketing (Internship)",
          client: "Universal Music Thailand",
          role: "Content Creative Intern",
          timeline: "2026",
          year: "2026",
          tag: "Music · Content",
          cover: img("cov-umg"),
          summary: "29 core promo assets and 20 collaborative features that generated 2.72M+ verified views.",
          overview:
            "Leveraged streaming trends and fan-culture insights to adapt global label strategies for Thai market engagement, with social content created and distributed across Instagram, TikTok, Facebook and YouTube.",
          execution: [
            "Spearheaded social media content creation and multi-platform distribution (Instagram, TikTok, Facebook, YouTube), producing 29 core promotional assets along with 20 cross-posted collaborative features.",
            "Assisted with on-set production, created BTS content for music videos, press launches, showcase events, and exhibition setups, and supported international artist events for Ariana Grande and Olivia Rodrigo.",
            "Drove rollout campaigns and content for key artists (PUN, SCRUBB, Violette Wautier, Tobii, Patrick, Kwanjai) and managed marketing packages for distribution partners (Moly Groves, BOYdKOSIYABONG, etc.).",
            "Sourced 485 prospective KOLs and coordinated 43 confirmed creators for on-site barter reviews at the MUSEUM OF SOMNIA (PUN Exhibition).",
          ],
          results: [
            { value: "2.72M+", label: "verified views (scaling to ~2.8M+ total views)" },
            { value: "265K+", label: "total engagements" },
            { value: "1.55–1.75M THB", label: "estimated Earned Media Value" },
            { value: "485 → 43", label: "KOLs sourced → creators confirmed" },
          ],
          gallery: [
            { src: img("umg-events"), caption: "Press launches, exhibition & showcase events" },
            { src: img("umg-team"), caption: "Team at Universal Music Thailand" },
            { src: img("umg-posts"), caption: "Social content assets" },
            { src: img("umg-me"), caption: "Behind the scenes" },
          ],
          docs: [{ title: "Internship Exit Report", pages: doc("exit-report", 5), href: drive("1vK8fcJ46hHb7BP6l45GYEHfCYhzfQ6L1") }],
        },
        {
          id: "work-warner",
          title: "Internship in Film Distribution and Marketing",
          client: "Warner Bros (FE) Inc.",
          role: "Intern",
          timeline: "2023 – 2025",
          year: "2023",
          tag: "Film · Distribution",
          cover: img("cov-wb"),
          summary: "Premieres, local campaigns and dubbing for The Flash, Barbie, Aquaman, Furiosa, F1 and more.",
          overview:
            "Learned the comprehensive process of movie distribution, including planning annual imports, localization (sub/dub), and nationwide theatrical releases. Wrote an analytical essay on Warner Bros. Thailand's adaptation to modern distribution methods, exploring the shift from traditional cinema to streaming platforms.",
          execution: [
            "Worked on major projects such as The Flash, Barbie, Aquaman, Furiosa, and F1, managing artist logistics, premiere events, and distribution planning.",
            "Participated in the planning and execution of the Superman premiere, gaining first-hand experience in crisis management during unexpected PR challenges.",
            "Developed local campaigns and coordinated media screenings for Blink Twice, Twisters, and Weapons; supported a TV special production for The Lord of the Rings: The War of the Rohirrim.",
            "Voiced a role in The Boy and The Heron and observed the dubbing process for other projects to understand cultural adaptation.",
          ],
          results: [],
          gallery: [
            { src: img("wb-work"), caption: "Media & hospitality set-ups, premieres and local campaigns" },
            { src: img("wb-screening"), caption: "Screenings and premieres — The Flash, Superman and more" },
            { src: img("wb-dub"), caption: "Dubbing session — The Boy and The Heron" },
          ],
          docs: [{ title: "Essay: The adaptation of Warner Bros. Thailand", pages: doc("wb-essay", 5), href: drive("1HjsLzPEedcy6yVkGPIJ9QmFtlmnQDOnH") }],
        },
        {
          id: "lang-uwe",
          title: "Filmmaking Course at UWE Bristol, UK",
          client: "University of the West of England, Bristol",
          role: "Director of the short film The Best Love",
          timeline: "22 Jul – 2 Aug 2024",
          year: "2024",
          tag: "Study abroad",
          cover: img("cov-bristol"),
          summary: "Two-week Filmmaking Summer School — directed a short film with a crew of four and three cast.",
          overview:
            "Completed a two-week Filmmaking Summer School at the University of the West of England, Bristol. Directed a short film, The Best Love, as the final project, also taking on scriptwriting, costume and props design, and camera operation.",
          execution: [
            "Worked with a small crew of four and three cast.",
            "Gained practical filmmaking experience through lectures and hands-on collaboration with international students, enhancing adaptability and teamwork in a multicultural production environment.",
          ],
          results: [],
          gallery: [
            { src: img("bristol-photos"), caption: "Course & set" },
            { src: img("bristol-course"), caption: "Filmmaking sessions" },
            { src: img("bristol-cert"), caption: "Certificate of Completion" },
          ],
          videos: [yt("kcn249xAANM", "The Best Love — watch on YouTube")],
        },
        {
          id: "uni-jmat",
          title: "Marketing Campaign Development — J-MAT #33 & #34",
          client: "Marketing Association of Thailand (J-MAT) competition",
          role: "Team member",
          timeline: "2024 · 2025",
          year: "2025",
          tag: "Competition",
          cover: img("cov-jmat"),
          summary: "Top 24 finalist teams out of 427 entries in J-MAT Award #34.",
          overview:
            "Developed a marketing plan for Dentiste (2024) and Hi-Herb (2025), incorporating SWOT analysis, market segmentation, and brand positioning.",
          execution: [
            "Created key messages and visuals, along with a structured 1-year and 3-year roadmap to support both immediate goals and long-term brand growth.",
            "Gained valuable experience in strategic planning, data analysis, and teamwork while working under real-world competition constraints.",
          ],
          results: [{ value: "Top 24 / 427", label: "finalist teams, J-MAT Award #34" }],
          gallery: [
            { src: img("jmat-photos"), caption: "Finalist presentation & team calls" },
            { src: img("jmat-herb"), caption: "Hi-Herb packaging" },
            { src: img("jmat-cert"), caption: "J-MAT Award #34 certificate" },
          ],
          docs: [{ title: "The Dentiste Report (#33)", pages: doc("dentiste", 6), href: drive("1xY2EGAEa9iKp0OutDNFe5Fgwzbh21IGn") }],
          links: [{ label: "The Hi-Herb Report (#34) (Drive)", href: drive("1vLdbv33RD8oTKgD2OaCE-3bdxLDTmIe-") }],
        },
      ],
    },

    /* ================================================== 02 UNIVERSITY */
    {
      id: "university",
      label: "University Projects",
      blurb: "Film production, brand strategy and research from my degree (2023 – 2026).",
      hotspot: { top: "22%", left: "62%", width: "30%", height: "46%" },
      projects: [
        {
          id: "uni-roti",
          title: "R.O.T.I. CENTURY — Official Trailer",
          client: "University film project",
          role: "Director of Photography",
          timeline: "2026",
          year: "2026",
          tag: "Film",
          cover: img("cov-roti"),
          summary: "Action-comedy trailer where high schoolers duel using food as weapons.",
          overview:
            "Served as Director of Photography for the official trailer of R.O.T.I. CENTURY, an action-comedy project where high schoolers duel using food as weapons.",
          execution: [
            "Directed on-set visual composition.",
            "Collaborated with crew on camera operation.",
            "Executed dynamic camera movements to bring the manga-inspired action to life.",
          ],
          results: [],
          gallery: [{ src: img("roti"), caption: "On set & poster" }],
          videos: [{ ...video("roti-trailer"), caption: "Official trailer (R.O.T.I. CENTURY)" }],
          links: [{ label: "Trailer (Drive, full quality)", href: drive("1aYiKF2zI1L6rgPJviRfkNmSbWCNuLCCR") }],
        },
        {
          id: "uni-lovely",
          title: "Lovely Runner (Thai adaptation) — Casting Simulation",
          client: "University project",
          role: "Casting",
          timeline: "2026",
          year: "2026",
          tag: "Casting",
          cover: img("lovelyrunner"),
          summary: "Localized character breakdowns and sourced real talent to audition for lead roles.",
          overview:
            "Conducted a casting simulation for a Thai adaptation of Lovely Runner, localizing character breakdowns within a T-Pop and Thai rom-com context and sourcing real talent to audition for the lead roles.",
          execution: ["Localized character breakdowns for a T-Pop / Thai rom-com context.", "Sourced real talent to audition for the lead roles."],
          results: [],
          gallery: [{ src: img("lovelyrunner"), caption: "Casting simulation deck" }],
          links: [{ label: "Casting deck (Drive)", href: drive("1he1puX9W-TMvQGxMgKqV0ySIYztwCDQ0") }],
        },
        {
          id: "uni-stylist",
          title: "T-Pop Boy Group Audition — \"Boyfriend Material\"",
          client: "University project",
          role: "Stylist",
          timeline: "2026",
          year: "2026",
          tag: "Styling",
          cover: img("styling"),
          summary: "Styling and visual direction for an audition-day photoshoot.",
          overview:
            "Served as Stylist for a T-Pop boy group audition under the \"Boyfriend Material\" concept, sourcing candidates, curating props, and coordinating outfits.",
          execution: [
            "Sourced candidates, curated props, and coordinated outfits.",
            "Oversaw on-set styling and visual direction during the audition-day photoshoot to highlight each candidate's individuality and commercial positioning.",
          ],
          results: [],
          gallery: [
            { src: img("styling"), caption: "Styling for audition guide" },
            { src: img("styling2"), caption: "Outfit boards" },
          ],
          links: [{ label: "Audition guide (Drive)", href: drive("1kiQ-irpcKdS-fdEHmlrUnhHV705uMC-h") }],
        },
        {
          id: "uni-barbq",
          title: "Bar-B-Q Plaza — Trends & Consumer Behavior Analysis",
          client: "Trends and Business · Consumer Behavior courses",
          role: "Analyst / strategist",
          timeline: "2026",
          year: "2026",
          tag: "Strategy",
          cover: img("barbq"),
          summary: "Four targeted campaigns to engage families and Gen Z beyond price wars.",
          overview:
            "Analyzed Bar-B-Q Plaza across Trends and Business and Consumer Behavior courses using BMC, Blue Ocean Strategy, TPB, and ELM.",
          execution: ["Applied BMC, Blue Ocean Strategy, TPB, and ELM frameworks.", "Proposed four targeted campaigns to engage families and Gen Z beyond price wars."],
          results: [{ value: "4", label: "targeted campaigns proposed" }],
          gallery: [{ src: img("barbq"), caption: "4 Action Framework · Strategic positioning · Campaigns" }],
          links: [
            { label: "Trends and Business (Drive)", href: drive("1u3_LAeJBOuJnwangWlUTHP7hr7Ib1WvW") },
            { label: "Consumer Behavior (Drive)", href: drive("1rpe2GZheRWQ6gNTY09rWgJxHMY3kqIcJ") },
          ],
        },
        {
          id: "uni-cerais",
          title: "CERAÏS — Brand & Business Concept",
          client: "Creative industry management course",
          role: "Strategist",
          timeline: "2025",
          year: "2025",
          tag: "Branding",
          cover: img("cerais"),
          summary: "Brand concept for an OTOP-based ceramic product, from analysis to campaign direction.",
          overview:
            "Developed a strategic brand and business concept for CERAÏS, an OTOP-based product, focusing on market analysis, target audience definition, and brand positioning.",
          execution: [
            "Applied creative industry management frameworks to design a clear value proposition and campaign direction.",
            "Supported by concept development and strategic presentation materials.",
          ],
          results: [],
          gallery: [
            { src: img("cerais"), caption: "Executive summary & brand world" },
            { src: img("cerais-pot"), caption: "CERAÏS product" },
          ],
          links: [{ label: "Full deck (Drive)", href: drive("1NKeRBE-za3ASTi9Tl2o_6o41tU4cXAiu") }],
        },
        {
          id: "uni-lostshirt",
          title: "Lost Shirt and Bought — Distribution & Marketing Strategy",
          client: "Student project film",
          role: "Marketing strategist",
          timeline: "2025",
          year: "2025",
          tag: "Film marketing",
          cover: img("cov-lostshirt"),
          summary: "Film distribution and marketing strategy built on product evaluation and competitor analysis.",
          overview:
            "Developed a film distribution and marketing strategy for a student project film, Lost Shirt and Bought, informed by product evaluation, market positioning, and competitive analysis.",
          execution: ["Synthesized insights into a promotional framework.", "Emphasis on media and channel alignment to audience behavior."],
          results: [],
          gallery: [{ src: img("lostshirt"), caption: "Segmentation, targeting & strategic plan" }],
          links: [{ label: "Strategy deck (Drive)", href: drive("1ql558mZiWFkR4T37xAANs_41Fa8XUkgf") }],
        },
        {
          id: "uni-toheard",
          title: "To Be Heard — Musical Drama Student Film",
          client: "Student film",
          role: "Concept, development & marketing plan",
          timeline: "2025",
          year: "2025",
          tag: "Film",
          cover: img("cov-toheard"),
          summary: "From concept to pilot teaser to an integrated marketing and distribution plan.",
          overview:
            "Developed an original musical drama student film, To Be Heard, from concept to promotional strategy.",
          execution: [
            "Led early development from concept to pilot teaser production.",
            "Followed with strategic market analysis and the design of an integrated marketing and distribution plan for Thai and international audiences.",
          ],
          results: [],
          gallery: [{ src: img("toheard"), caption: "Strategy slides, set & poster" }],
          videos: [{ ...video("pilot-teaser"), caption: "Pilot teaser" }],
          links: [
            { label: "The Report (Drive)", href: drive("1FpaA3PStRjLg3OatuWqZovnjYoeORXkk") },
            { label: "The Pilot Teaser (Drive, full quality)", href: drive("11iaAvUx14OQ4UlWEXRTnvm2CMLHEC7-h") },
          ],
        },
        {
          id: "uni-filmanalysis",
          title: "Marketing Analysis of Films & Series",
          client: "University coursework",
          role: "Analyst",
          timeline: "2025",
          year: "2025",
          tag: "Analysis",
          cover: img("films"),
          summary: "Audience insight, positioning, promotion and product placement as tools for commercial and cultural impact.",
          overview:
            "Analyzed films and series from a marketing perspective, focusing on audience insight, positioning, promotion strategy, and product placement as tools for commercial and cultural impact.",
          execution: ["Audience insight and positioning analysis.", "Promotion strategy and product placement review."],
          results: [],
          gallery: [{ src: img("films"), caption: "Analysis report" }],
          links: [{ label: "Analysis folder (Drive)", href: "https://drive.google.com/drive/folders/1npHG9rGQVYlPoDGXKLH6in0SsFYwYURG" }],
        },
        {
          id: "uni-script",
          title: "Script Analysis — Eternity",
          client: "University coursework",
          role: "Analyst",
          timeline: "2023 – 2024",
          year: "2024",
          tag: "Film",
          cover: img("script"),
          summary: "Themes, character dynamics and visual design of the Eternity script.",
          overview: "Analyzed the script of Eternity, focusing on themes, character dynamics, and visual design.",
          execution: ["Analyzed themes, character dynamics, and visual design.", "Enhanced my skills in script analysis and creative storytelling."],
          results: [],
          gallery: [{ src: img("script"), caption: "Analysis deck" }],
          docs: [{ title: "Eternity ชั่วฟ้าดินสลาย — analysis deck", pages: doc("eternity", 8), href: drive("1oJku6tfNfMx7caEILWjmH_tjzf47CO8m") }],
        },
        {
          id: "uni-tpop",
          title: "Key Factors in Creating Success for T-POP",
          client: "University research",
          role: "Researcher",
          timeline: "2023 – 2024",
          year: "2024",
          tag: "Research",
          cover: img("tpop"),
          summary: "Research on casting, training, producing and promoting — adapted from the K-POP model.",
          overview:
            "Conducted research on the key factors in creating success for T-POP focusing on casting, training, producing, and promoting, adapted from the K-POP model, and proposed strategies to enhance T-POP's global appeal.",
          execution: ["Adapted the K-POP model to the T-POP context.", "Proposed strategies to enhance T-POP's global appeal."],
          results: [],
          gallery: [{ src: img("tpop"), caption: "Research paper" }],
          docs: [{ title: "The Key Factor in Creating Success to T-pop", pages: doc("tpop", 5), href: drive("1KjmkbfYWStMtHFxCJMmZ585FWUQSygAU") }],
        },
        {
          id: "uni-yoshinoya",
          title: "Marketing Pitch for Yoshinoya",
          client: "Yoshinoya · Central Group Restaurant Chain",
          role: "Team member",
          timeline: "2023 – 2024",
          year: "2024",
          tag: "Winner",
          cover: img("yoshinoya"),
          summary: "Our team's campaign won the competition judged by marketers from Yoshinoya and Central Group.",
          overview:
            "Developed a marketing pitch for Yoshinoya focusing on branding, target audience, and campaign strategies, and also created mock-up models for an event as part of the campaign.",
          execution: ["Branding, target audience and campaign strategy.", "Created mock-up models for an event as part of the campaign."],
          results: [{ value: "Won", label: "judged by marketers from Yoshinoya and the Central Group Restaurant Chain" }],
          gallery: [{ src: img("yoshinoya"), caption: "Event mock-up model" }],
          docs: [{ title: "Yoshinoya pitch deck", pages: doc("yoshinoya", 8), href: drive("1EDg8NhVMtUUfFh0FFuCNJ__YLE7e5ExQ") }],
        },
        {
          id: "uni-barbie",
          title: "Barbie — Movie Review Clip",
          client: "University coursework",
          role: "Creator",
          timeline: "2023 – 2024",
          year: "2024",
          tag: "Film",
          cover: img("barbie"),
          summary: "Barbie analyzed through feminist theory: gender equality and human imperfection.",
          overview: "Made a Barbie movie review clip analyzing the movie through feminist theory, identifying themes such as gender equality and human imperfection.",
          execution: ["Applied feminist theory to the film.", "Identified themes: gender equality and human imperfection."],
          results: [],
          gallery: [{ src: img("barbie"), caption: "Review clip" }],
          videos: [{ ...video("barbie-review"), caption: "Barbie review clip (first 2½ minutes)" }],
          links: [{ label: "Full clip (Drive)", href: drive("1ued5s4c7ME2PKa5Y8is-YP-laK12JqFy") }],
        },
        {
          id: "uni-journal",
          title: "Film Critique Journal Book",
          client: "University coursework",
          role: "Writer",
          timeline: "2023 – 2024",
          year: "2024",
          tag: "Film theory",
          cover: img("journal"),
          summary: "Critiques of 16 films using formalism, realism and feminism.",
          overview: "Wrote critiques of 16 films using theories such as formalism, realism, and feminism.",
          execution: ["Improved analyzing and evaluating cinematic elements skills."],
          results: [{ value: "16", label: "films critiqued" }],
          gallery: [{ src: img("journal"), caption: "Journal pages" }],
          docs: [{ title: "Journal book", pages: doc("journal", 6), href: drive("1925WXSpGohUx2GPv2WaiYZMDMFvNpsa2") }],
        },
      ],
    },

    /* ====================================================== 03 CREATIVE */
    {
      id: "creative",
      label: "Creative Projects",
      blurb: "Packaging, books, short films and travel media — made for the joy of it.",
      hotspot: { top: "40%", left: "39%", width: "22%", height: "30%" },
      projects: [
        {
          id: "cre-milky",
          title: "Milky's Packaging Redesign",
          client: "Concept and Design Innovation course",
          role: "Designer",
          timeline: "2024 – 2025",
          year: "2025",
          tag: "Packaging",
          cover: img("milky"),
          summary: "Impressionist lilies, Ghibli-style illustration and embroidery for a nostalgic yet playful look.",
          overview:
            "Redesigned Milky's Packaging by blending references from Impressionist art, Ghibli-style illustrations, and embroidery aesthetics to create a nostalgic yet playful look.",
          execution: ["Focused on creative reinterpretation rather than imitation."],
          results: [],
          gallery: [
            { src: img("milky"), caption: "Redesigned Milky pack" },
            { src: img("milky-ref"), caption: "References & printed mock-ups" },
          ],
          docs: [{ title: "Milky's Packaging", pages: doc("milky", 4), href: drive("1dBxVu_CL8iSDhfvSO0avHsJAqp7gLgT-") }],
        },
        {
          id: "cre-book",
          title: "In Their Eyes — Book Cover Design",
          client: "Theme: Horror is a Good Thing",
          role: "Designer",
          timeline: "2024 – 2025",
          year: "2025",
          tag: "Book design",
          cover: img("cov-book"),
          summary: "Horror reimagined as a comforting presence through a child and her imaginary friend.",
          overview:
            "Developed the concept and visual direction for a book cover that reimagines horror as a comforting presence through the lens of a child and her imaginary friend.",
          execution: ["Employed colored-pencil textures and naive compositions to reflect a child's worldview, balancing innocence and quiet unease in a single frame."],
          results: [],
          gallery: [{ src: img("book"), caption: "Cover & drawings" }],
          docs: [{ title: "In Their Eyes — concept book", pages: doc("book", 8), href: drive("1sR48qU9MG1AUm1AIKemmLjNR7eAGx9RT") }],
        },
        {
          id: "cre-loop",
          title: "Loop the Look",
          client: "The Chemical Brothers — \"Do It Again\" · Theme: Design from a Sound",
          role: "Concept developer",
          timeline: "2024 – 2025",
          year: "2025",
          tag: "Campaign",
          cover: img("tags"),
          summary: "Reintroducing \"Do It Again\" to Gen Z through remix culture and sustainable fashion.",
          overview:
            "Developed the core concept for a visual campaign that reintroduces The Chemical Brothers' \"Do It Again\" to Gen Z through the lens of remix culture and sustainable fashion.",
          execution: ["Blended Y2K nostalgia with anti-fast-fashion ideals, expressed through collage and retro-futuristic design."],
          results: [],
          gallery: [
            { src: img("doitagain"), caption: "CD packaging & visuals" },
            { src: img("tags"), caption: "Loop the Look tags" },
          ],
          videos: [{ ...video("loop-teaser"), caption: "The Teaser" }],
          docs: [{ title: "The Report", pages: doc("loop-report", 8), href: drive("1N1tzkkh08Lm5O6TX5E_m5zXn8mWJZTIs") }],
          links: [{ label: "The Teaser (Drive, full quality)", href: drive("1pH1mTCfLQuubyahoOJV5XHNHm3T-30Cq") }],
        },
        {
          id: "cre-doodle",
          title: "Bangkok a-doodle-doo — Phra Nakhon Travel Media",
          client: "Travel media project",
          role: "Researcher, vlogger, designer",
          timeline: "2023",
          year: "2023",
          tag: "Travel media",
          cover: img("bkk-doodle"),
          summary: "Field research, a travel vlog and a mock-up tourism social account.",
          overview:
            "Conducted field research in the Phra Nakhon district, created a travel vlog, and designed a mock-up social media account for tourism promotion.",
          execution: ["Developed visual storytelling, digital media management, and field research skills."],
          results: [],
          gallery: [{ src: img("bkk-doodle"), caption: "Mock-up Instagram account & reel" }],
          links: [{ label: "Instagram @bangkokadoodledoooo", href: "https://www.instagram.com/bangkokadoodledoooo" }],
        },
        {
          id: "cre-cherrie",
          title: "Cherrie (Short film)",
          client: "Short film production",
          role: "Catering, actor support & sound",
          timeline: "2024",
          year: "2024",
          tag: "Film",
          cover: img("cov-cherrie"),
          summary: "A short film that showcases teamwork and technical skills.",
          overview:
            "Worked in catering, actor support, and sound on this short film and learned to manage the production set, sound recording, team collaboration, and behind-the-scenes support.",
          execution: ["Catering and actor support on set.", "Sound recording."],
          results: [],
          gallery: [
            { src: img("cherrie"), caption: "Posters" },
            { src: img("cherrie-bts"), caption: "Cast & crew" },
            { src: img("cherrie-dark"), caption: "On set" },
          ],
          videos: [{ ...video("cherrie"), caption: "Cherrie (first 2½ minutes)" }],
          links: [{ label: "Cherrie — full film (Drive)", href: drive("1vtfS-efJ832XHGHn6gaY8A1fhJdEkr_D") }],
        },
        {
          id: "cre-pins",
          title: "เพลงของพิณพาทย์ (Pin's Music)",
          client: "Short Film competition — Religious Affairs Department & Ministry of Culture",
          role: "Producer, scriptwriter & acting coach",
          timeline: "2022",
          year: "2022",
          tag: "Film",
          cover: img("cov-pins"),
          summary: "A real drama shooting set — every filmmaking step, with limited resources.",
          overview:
            "Participated in a Short Film competition from the Religious Affairs Department and Ministry of Culture in 2022 as a producer, scriptwriter, and acting coach.",
          execution: [
            "Had the chance to work in an actual drama shooting set and go through every filmmaking process.",
            "Highlighted creative problem-solving by adapting production techniques to limited resources.",
          ],
          results: [],
          gallery: [{ src: img("pins-music"), caption: "On set & stage" }],
          videos: [
            { ...video("pins-music"), caption: "Pin's Music (first 2½ minutes)" },
            { ...video("pins-bts"), caption: "Behind the scenes" },
          ],
          links: [
            { label: "Pin's Music — full film (Drive)", href: drive("1o1meiU3hzN1B8pgKAmlpPILs2THAKnDZ") },
            { label: "Behind the scenes (Drive)", href: drive("1c7fL79F7fS43REAFaGcuU8EMjiD0p-c4") },
          ],
        },
        {
          id: "cre-symphony",
          title: "Symphony of Light & (not close) Friends Contest",
          client: "Short film · Music video contest",
          role: "Actor & contributor to concept",
          timeline: "2023",
          year: "2023",
          tag: "Film · Acting",
          cover: img("symphony"),
          summary: "Acted in a short film and a music video, and contributed to the concept.",
          overview:
            "Acted in a short film, \"Symphony of Light,\" and the music video project for the (not close) Friends Contest. Also contributed to its conceptualization and performance.",
          execution: ["These two projects enhanced my acting and creative collaboration skills."],
          results: [],
          gallery: [
            { src: img("symphony"), caption: "Stills & behind the scenes" },
            { src: img("symphony-stills"), caption: "Frames" },
          ],
          videos: [
            yt("rEVjpaudUQc", "Symphony of Light (2023) — watch on YouTube"),
            yt("kvUvxvETMKs", "(not close) Friends — Unofficial MV — watch on YouTube"),
          ],
        },
        {
          id: "cre-ichsoduso",
          title: "ICH SO DU SO — International Theatre Project",
          client: "Goethe-Institut Malaysia",
          role: "Thailand representative",
          timeline: "21 Apr – 21 May 2022",
          year: "2022",
          tag: "Theatre",
          cover: img("ichsoduso"),
          summary: "One-month online theatre workshop with participants from nine countries.",
          overview:
            "Represented Thailand in a one-month online theatre workshop with participants from nine countries. Collaboratively created a culturally diverse short play that explored themes of unity and identity.",
          execution: ["Practiced cross-cultural communication, adaptability, and collaborative creativity skills."],
          results: [{ value: "9", label: "countries represented" }],
          gallery: [
            { src: img("ichsoduso"), caption: "Online workshops" },
            { src: img("ichsoduso-cert"), caption: "Certificate of Participation" },
          ],
        },
      ],
    },

    /* ================================================= 04 LANGUAGE */
    {
      id: "language",
      label: "Language & Global Experience",
      blurb: "Exchanges, festivals, language courses and four languages.",
      hotspot: { top: "80%", left: "28%", width: "44%", height: "15%" },
      projects: [
        {
          id: "lang-usa",
          title: "Thai-USA Cultural Exchange Program",
          client: "Upper St. Clair High School, Pittsburgh, Pennsylvania",
          role: "Exchange student",
          timeline: "2019",
          year: "2019",
          tag: "Exchange",
          cover: img("cov-usa"),
          summary: "Intercultural communication and first-hand experience of the American educational system.",
          overview:
            "Participated in a cultural exchange program at Upper St. Clair High School in Pittsburgh, Pennsylvania, USA.",
          execution: ["Improved intercultural communication and gained first-hand experience of the American educational system."],
          results: [],
          gallery: [{ src: img("global-usa"), caption: "Thai-USA exchange — Pittsburgh" }],
        },
        {
          id: "lang-poland",
          title: "CIOFF Festival, Nowy Sącz, Poland",
          client: "26th International Council of Organizations of Folklore Festivals and Folk Arts",
          role: "Thai representative performer",
          timeline: "2018",
          year: "2018",
          tag: "Festival",
          cover: img("cov-poland"),
          summary: "Performed traditional Thai dance and collaborated with international artists.",
          overview: "Represented Thailand in the 26th CIOFF. Performed traditional Thai dance and collaborated with international artists.",
          execution: ["Developed cultural diplomacy skills."],
          results: [],
          gallery: [{ src: img("global-poland"), caption: "CIOFF Festival, Poland" }],
        },
        {
          id: "lang-china",
          title: "Thai-Chinese Exchange Program",
          client: "College of International Culture, South China Normal University",
          role: "Exchange student",
          timeline: "2018",
          year: "2018",
          tag: "Exchange",
          cover: img("cov-china"),
          summary: "Chinese language and culture, strengthening cultural understanding and language skills.",
          overview: "Studied Chinese language and culture at the College of International Culture, South China Normal University.",
          execution: ["Strengthened cultural understanding and language skills."],
          results: [],
          gallery: [{ src: img("global-china"), caption: "Thai-Chinese exchange" }],
        },
        {
          id: "lang-england",
          title: "English Language Course in England",
          client: "Nacel English School London",
          role: "Student (CEFR B2)",
          timeline: "2023",
          year: "2023",
          tag: "Language",
          cover: img("cov-england"),
          summary: "One-month upper-intermediate+ English course in London.",
          overview:
            "Studied a one-month upper-intermediate+ level English course at Nacel English School London (Common European Framework of Reference for Languages B2).",
          execution: [],
          results: [],
          gallery: [{ src: img("global-england"), caption: "Class & certificate" }],
        },
        {
          id: "lang-levels",
          title: "Language Proficiency",
          client: "CU-TEP · Goethe-Zertifikat · TOPIK",
          role: "Candidate",
          timeline: "2022 – 2024",
          year: "2024",
          tag: "Languages",
          cover: img("global-certs"),
          summary: "English B2, German B1, Korean TOPIK Level 2.",
          overview: "Official test results across three foreign languages.",
          execution: [],
          results: [
            { value: "B2", label: "English — CU-TEP 89/120" },
            { value: "B1", label: "German — Fit in Deutsch 83/100" },
            { value: "2급", label: "Korean — TOPIK I 163/200" },
          ],
          gallery: [{ src: img("global-certs"), caption: "CU-TEP · Goethe-Zertifikat B1 · TOPIK" }],
        },
      ],
    },

    /* =================================================== 05 ACHIEVEMENTS */
    {
      id: "achievements",
      label: "Achievements",
      blurb: "Scholarships, finalists and national awards.",
      hotspot: { top: "4%", left: "38%", width: "24%", height: "16%" },
      projects: [
        {
          id: "ach-scholar",
          title: "Scholarship for Academic Excellence",
          client: "College of Social Communication Innovation, Srinakharinwirot University",
          role: "Awardee",
          timeline: "2025, 2026",
          year: "2026",
          tag: "Academic",
          cover: img("cov-scholar"),
          summary: "Consecutive academic excellence grants for ranking first in my major with a 3.96 cumulative GPA.",
          overview:
            "Awarded consecutive academic excellence grants for ranking first in my major with a 3.96 cumulative GPA. The award recognized top academic performance across both years, including a fully funded study trip representing the faculty at COMPUTEX 2025 in Taiwan (Intel Pavilion).",
          execution: [],
          results: [
            { value: "3.96", label: "cumulative GPA" },
            { value: "#1", label: "in my major" },
            { value: "2×", label: "consecutive grants (2025, 2026)" },
          ],
          gallery: [{ src: img("ach-scholar"), caption: "Certificates & COMPUTEX 2025 trip" }],
        },
        {
          id: "ach-talent",
          title: "Talented Scriptwriter (Screenwriting Program)",
          client: "Screenwriting program",
          role: "Finalist",
          timeline: "2025",
          year: "2025",
          tag: "Finalist",
          cover: img("ach-talent"),
          summary: "One of 40 finalists chosen from hundreds of applicants.",
          overview:
            "Selected as one of 40 finalists from hundreds of applicants. Completed an intensive program focused on film and series scriptwriting, featuring workshops with leading Thai screenwriters and producers.",
          execution: [],
          results: [{ value: "40", label: "finalists from hundreds of applicants" }],
          gallery: [{ src: img("ach-talent"), caption: "Program cohort" }],
        },
        {
          id: "ach-children",
          title: "Children and Youth Group Award",
          client: "Ministry of Education, Thailand",
          role: "Chulada Choir member",
          timeline: "2019",
          year: "2019",
          tag: "National award",
          cover: img("ach-children"),
          summary: "Thailand's National Outstanding Youth Award in arts, culture and music.",
          overview:
            "Received Thailand's National Outstanding Youth Award from the Ministry of Education in recognition of excellence in arts, culture, and music as a member of the Chulada Choir of Chulalongkorn University Demonstration School.",
          execution: [],
          results: [],
          gallery: [
            { src: img("ach-children"), caption: "Award & choir" },
            { src: img("ach-cert"), caption: "Award certificate" },
          ],
        },
        {
          id: "ach-german",
          title: "Silver Medal — National German Olympics",
          client: "National German Olympics",
          role: "Competitor",
          timeline: "2022",
          year: "2022",
          tag: "Silver medal",
          cover: img("ach-german"),
          summary: "10th place in a competition on German language, video editing, presentation and collaboration.",
          overview:
            "Achieved 10th place in a competition involving German language skills, video editing, presentation, and collaboration.",
          execution: [],
          results: [{ value: "Silver", label: "medal · 10th place" }],
          gallery: [{ src: img("ach-german"), caption: "Entry & medal" }],
          videos: [{ ...video("german-clip"), caption: "The video clip (first 2 minutes)" }],
          links: [{ label: "The video clip (Drive, full quality)", href: drive("1MeQfKmB8jiKZOW4sKvYCCqxQ_d5VT7h-") }],
        },
      ],
    },
  ],
};
