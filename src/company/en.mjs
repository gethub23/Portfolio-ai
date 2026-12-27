/** English copy. Same shape as ar.mjs: change both when you change one. */
export default {
  lang: "en",
  dir: "ltr",
  path: "",
  other: { path: "ar/", label: "العربية", lang: "ar" },
  meta: {
    title: "Ahmed Abdullah, full-stack software engineer",
    description:
      "Full-stack software engineer in Mansoura, Egypt. Eight years of Laravel and Node.js systems, with web, mobile and AI on top.",
  },
  name: "Ahmed Abdullah",
  nav: { expertise: "Expertise", work: "Work", experience: "Experience", contact: "Contact" },
  clients: "For clients",
  ui: {
    skip: "Skip to content",
    navLabel: "Main",
  },
  hero: {
    title: "I’m Ahmed. I build the whole product, from the system to the app.",
    intro:
      "Full-stack software engineer with more than eight years in production systems, including three leading the team. Backend, web, mobile apps, and AI where it earns its place.",
    email: "Email me about a role",
    cv: "Download CV",
  },
  /* A sentence with real screens inside it: strings are text, { img, text } shows that project's screen first. */
  story: [
    "I work from Mansoura, and I’ve been building software since 2018. I led a team of 5 to 10 engineers for three years, then went back to building in March 2026. Lately that has meant",
    { img: "nexon", text: "a loyalty platform running on 3.5 million codes," },
    { img: "rxprometric", text: "an exam bank that has reached 7,000 students," },
    "and",
    { img: "a2z", text: "the first product I made alone, from the design to the app." },
  ],
  expertise: {
    title: "Expert where systems get difficult.",
    subtitle: "Each one comes with the work that proved it.",
    items: [
      { big: "3.5 million codes", name: "Systems under heavy load", proof: "NEXON launched with one million and took 300,000+ scans on its first day. Three versions of its app ran at once on one system." },
      { big: "Every trip, one map", name: "Real-time products", proof: "Operations rooms for Manadib and Autobis follow every trip live, with its delays." },
      { big: "AI drafts. People decide.", name: "Engineering with AI", proof: "In A2Z the coach approves each plan. In RxPrometricMCQ about 12 pharmacists review the questions. In Angethni a chat answers donors. I also build with Cursor, Claude and ChatGPT every day." },
      { big: "11 of 15", name: "Built whole", proof: "In 11 of the 15 projects on this page, the backend, website and control panel are all mine." },
      { big: "3 years", name: "Leading engineers", proof: "Teams of 5 to 10, with architecture reviews, code standards and a plan stakeholders can follow." },
      { big: "40 to 60%", name: "Rescuing older systems", proof: "Better Core Web Vitals, and legacy code refactored step by step." },
    ],
  },
  work: {
    title: "Recent work",
    alt: "Screens from",
    grid: "More from 2026.",
    gridIntro: "Released products first, then what I’m building now.",
    private: "And one I can’t show: a private ERP for an aluminium manufacturer in Saudi Arabia. Of its 22 modules, 6 are finished.",
  },
  more: {
    title: "More than 100 projects in all.",
    intro: "These are the other kinds of system I’ve delivered over the years.",
    groups: [
      { title: "Selling", items: ["More than 20 multi-vendor marketplaces", "Four live auction platforms", "Classifieds with commission", "Restaurant ordering", "Service and technician marketplaces"] },
      { title: "Moving", items: ["Live tracking for 100,000+ deliveries a day", "Ride-hailing", "Freight and cargo", "Courier and shipment tracking", "Mobile car wash"] },
      { title: "Booking", items: ["Hotels and flights", "Clinics, pharmacy and radiology", "Gyms and sports clubs", "Events and venues"] },
      { title: "People and knowledge", items: ["Learning platforms with live classes, for 20,000+ concurrent users", "Job boards and freelance platforms", "Social networks", "Legal consultations", "Charity management and ERP"] },
    ],
  },
  experience: {
    title: "Eight years of building, three of them leading the team.",
    jobs: [
      {
        role: "Software engineer",
        place: "Creative System (CS), Saudi software company",
        period: "March 2026 to now",
        points: [
          "Build products across the stack in Laravel and Node.js: the backend, the website and the control panel.",
          "Add AI to products, from customer chat to reports and content.",
        ],
      },
      {
        role: "Team lead",
        place: "Awamer Alshabaka (AAIT), Mansoura",
        period: "January 2023 to March 2026",
        points: [
          "Led and mentored teams of 5 to 10 engineers, and set the coding standard through architecture reviews.",
          "Designed FinTech and e-commerce systems that handle millions of transactions.",
          "Paid down technical debt by refactoring legacy systems step by step.",
          "Turned what stakeholders needed into plans engineers could build.",
        ],
      },
      {
        role: "Junior, then senior software engineer",
        place: "Awamer Alshabaka (AAIT), Mansoura",
        period: "September 2018 to January 2023",
        points: [
          "Delivered more than 100 production projects in logistics, healthcare, education, e-commerce and FinTech.",
          "Built services that answer 10,000+ requests a second in under 100 milliseconds.",
          "Improved Core Web Vitals by 40 to 60% on older systems.",
        ],
      },
      {
        role: "Freelance developer and system architect",
        place: "Remote",
        period: "September 2018 to October 2022",
        points: [
          "Built custom Laravel and PHP backends, and marketplaces with Stripe and PayPal payments.",
          "Designed MySQL databases that take 100,000+ transactions a day.",
        ],
      },
      {
        role: "PHP developer",
        place: "7'ps",
        period: "February to August 2018",
        points: ["Helped build a multi-vendor e-commerce product in native PHP, which the company sold more than once."],
      },
    ],
    skillsTitle: "What I work with",
    skills: [
      ["Backend", "PHP, Laravel, Node.js, MySQL, Redis, Firebase, REST APIs, WebSockets, queues"],
      ["Web", "HTML, CSS, Tailwind, Bootstrap, JavaScript, Livewire"],
      ["AI", "Gemini inside products, and Cursor, Claude and ChatGPT for building"],
      ["Around the code", "Git, CI/CD, code review, Scrum and Kanban, technical SEO"],
      ["Learning now", "React, .NET, and Flutter, which I used for the A2Z app"],
    ],
    educationTitle: "Education",
    education: "Bachelor of Computers and Information, Mansoura University, 2012 to 2017",
  },
  base: {
    title: "The starter I clone for every new project",
    body: "Laravel Project Base is a Laravel 11 starter with a versioned API, an admin panel, roles, notifications, translations and media already in place. It saves me days at the start of each build, and it’s public.",
    link: "See the code on GitHub",
  },
  hire: {
    title: "Looking for a senior engineer or a team lead?",
    body: "I’m open to both. The CV has the full history, and email is the best way to start.",
    email: "Email me about a role",
    cv: "Download CV",
    emailSubject: "An engineering role",
    clientsText: "Need something built instead?",
    clientsLink: "See what I build for clients",
  },
  contact: {
    title: "Contact",
    portraitAlt: "Ahmed Abdullah, smiling, in a dark suit and bow tie",
    labels: { email: "Email", phone: "Phone and WhatsApp" },
  },
  footer: { play: "Play Code Wars, a small backend quiz game" },
};
