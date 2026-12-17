// English content. The Arabic version lives in ar.js with the same shape:
// when you change something here, change it there too.

export const ui = {
  sep: ", ",
  otherLang: "ar",
  langName: "English",
  switchTo: "العربية",
  switchLabel: "اقرأ الموقع بالعربية",
  switchHref: "/ar/",
  title: "Raghad Alshihry, Business & Systems Analyst",
  description:
    "Raghad Alshihry is an Information Systems graduate in Jeddah who turns business requirements into clear specs and tested software.",
  skip: "Skip to content",
  backToTop: "Raghad Alshihry, back to top",
  sectionsLabel: "Sections",
  nav: { work: "Selected work", projects: "Projects", experience: "Experience", recognition: "Recognition", contact: "Contact" },
  resume: "Resume",
  heroTitle: "I sit between the business and the build.",
  emailMe: "Email me",
  viewResume: "View resume",
  process: {
    title: "How I work",
    intro: "From a business need to software that holds up, with numbers from my time at WAJJAD.",
  },
  work: {
    title: "Selected work",
    intro: "The project I'm proudest of so far.",
    when: "When",
    context: "Context",
    builtWith: "Built with",
    logoAlt: (name) => `${name} logo`,
    videoLabel: (name) => `${name} prototype test video`,
  },
  projects: {
    title: "Projects",
    intro: "Apps I took from requirements to a working release.",
  },
  experience: { title: "Experience" },
  recognition: { title: "Recognition" },
  skills: { title: "Skills" },
  education: {
    title: "Education",
    intro: (n) => `A degree in Information Systems, plus ${n} certificates.`,
    certificates: "Certificates",
    certificate: "Certificate",
    issuer: "Issued by",
    date: "Date",
  },
  volunteering: { title: "Volunteering" },
  contact: {
    title: "Contact",
    lead: "Hiring for a business or systems analyst role, or need someone to turn a messy brief into a clear spec? Write to me.",
    name: "Your name",
    email: "Your email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent. I'll reply by email.",
    error: (email) => `The message didn't send. Try again, or email ${email} directly.`,
    subject: "New message from your portfolio",
  },
};

export const person = {
  name: "Raghad Alshihry",
  role: "Business & systems analyst",
  location: "Jeddah, Saudi Arabia",
  availability: "Open to business analyst and systems analyst roles in Jeddah.",
  email: "raghadalshihry@gmail.com",
  resume:
    "https://drive.google.com/file/d/1W1IrON_iM0m415KbrIZSimp1kgJDDBN2/view?usp=sharing",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/raghadalshihry" },
    { label: "GitHub", url: "https://github.com/R9hd" },
  ],
};

// Text inside [[double brackets]] is drawn with the highlighter mark.
export const intro = [
  "At WAJJAD I turned business requirements into developer-ready specs across [[five production platforms]], documented how each should work, and tested the result myself: [[150+ defects caught]].",
  "My base is Information Systems, with analysis grounded in SQL and Power BI, and enough Flutter and Firebase on the build side to keep my specs realistic.",
];

// Short facts shown beside the introduction.
export const glance = [
  { term: "Most recent role", value: "Software Developer, WAJJAD (Tamheer programme)" },
  { term: "Degree", value: "BSc Information Systems, King Abdulaziz University, GPA 4.38 / 5" },
  { term: "Competitive programming", value: "61st in Saudi Arabia, IEEEXtreme 17.0" },
  { term: "Works with", value: "SQL, Power BI, Python, Flutter, Firebase" },
];

// The four steps shown under "How I work".
export const process = [
  {
    title: "Understand the business",
    text: "Work from stakeholders' goals and the product team's user stories until the real requirement is clear.",
    proof: "Requirements for [[five production platforms]] in legal-tech, real estate, e-commerce and trustee services.",
  },
  {
    title: "Write the spec",
    text: "Turn requirements into developer-ready specifications and check designs against them before code is written.",
    proof: "Specs and Figma reviews shared with [[5+ external developers]].",
  },
  {
    title: "Build where it helps",
    text: "Prototype in Flutter and Firebase when a working screen answers a question faster than a document.",
    proof: "Three apps built end to end, including FibroCare, which won its client [[first place]].",
  },
  {
    title: "Test until it holds",
    text: "Design test scenarios, log defects, follow them to a fix, and report status to management every day.",
    proof: "[[150+ defects]] found across 180+ test cases, 70+ of them critical.",
  },
];

export const experience = [
  {
    role: "Software Developer",
    org: "WAJJAD",
    type: "Internship, Tamheer programme",
    period: "Dec 2025 to Jun 2026",
    place: "Jeddah, on-site",
    points: [
      "Shipped features across five production platforms (Flutter mobile, Laravel web) in legal-tech, real estate, e-commerce and trustee services, and translated business requirements into developer-ready specifications.",
      "Designed and ran 75+ test scenarios per platform and found 150+ defects across 180+ test cases, including 70+ critical issues in security, payments, OTP and authentication.",
      "Validated third-party integrations (Nafath, Damen, Paylink, Taqnyat, Agora) and coordinated acceptance with vendor and development teams.",
      "Managed the defect lifecycle with 5+ external developers, reviewed Figma designs against implementations, and supported ISO 27001 and SOC 2 gap analysis (MFA, password policy, admin activity logging).",
      "Delivered daily KPI status reports to management.",
    ],
  },
  {
    role: "Software Application Developer",
    org: "King Abdulaziz University",
    type: "Internship",
    period: "Jun 2024 to Aug 2024",
    place: "Jeddah, on-site",
    points: [
      "Built a cross-platform education app (Flutter, Firebase) with a partner over an 8-week, 200-hour internship programme, from requirements to a working prototype and final presentation.",
      "Designed the Firestore data model, security rules and role-based access for three user types, for an intended user base of 200+ faculty and students.",
      "Built an admin dashboard with real-time analytics, image uploads, multi-parameter search and an Arabic-first RTL interface, and ran unit and integration testing throughout.",
    ],
  },
];

export const projects = [
  {
    name: "NABRA",
    summary: "A wearable collar that protects the head and neck at the onset of a convulsive seizure.",
    period: "Oct to Nov 2026",
    context: "MEDATHON 2026, team of four. I was the technical lead, building the app and the hardware",
    tint: "#e2eef0",
    image: null,
    video: { src: "/projects/nabra-test.mp4", poster: "/projects/nabra-poster.jpg" },
    acronym: {
      label: "What the name means",
      items: [
        { letter: "N", term: "Neurological monitoring" },
        { letter: "A", term: "Anticipation" },
        { letter: "B", term: "Biosignals" },
        { letter: "R", term: "Rapid response" },
        { letter: "A", term: "Alert" },
      ],
    },
    featured: true,
    story:
      "Devices that detect seizures already exist, but none protects the head at the moment a convulsive seizure starts. NABRA is a collar for people with drug-resistant epilepsy, the group most at risk of injury. When it detects a seizure it deploys a head and neck airbag and alerts a caregiver. The video shows our Arduino prototype under test.",
    points: [
      "Detection uses rule-based thresholds (a heart-rate surge plus convulsive motion), not AI",
      "Past the threshold, a servo deploys the airbag while an LED and buzzer raise the alarm",
      "The caregiver alert carries the wearer's location and a seizure timer",
      "In the test, a potentiometer stands in for heart rate and the serial monitor shows the live signal and deploy latency",
    ],
    result: "Our team reached the national finals of MEDATHON 2026 (Saudi Youth Healthcare Forum), in the Top 50.",
    stack: ["Arduino", "Servo", "LED and buzzer", "Potentiometer", "Serial Monitor"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/R9hd/Nabra" },
      { label: "Arduino code", url: "https://github.com/R9hd/Nabra/tree/main/arduino" },
    ],
  },
  {
    name: "FibroCare",
    summary: "A health app for people living with fibromyalgia.",
    period: "Mar to Apr 2025",
    context: "Commissioned by a client",
    tint: "#e3f1ee",
    image:
      "/projects/fibrocare.webp",
    story:
      "A client needed a way for fibromyalgia patients to track symptoms and manage pain day to day. I built the app end to end in Flutter with a Firebase backend.",
    points: [
      "Symptom tracking and pain management tools",
      "Sleep monitoring and schedule",
      "Physical activity guidance and a support community",
      "A simple interface for daily health logging",
    ],
    result:
      "The client entered the app in the National Design, IT & AI Project Competition (May 2025) and won first place.",
    stack: ["Flutter", "Dart", "Firebase"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/R9hd/Fibrocare" },
      {
        label: "Try the demo",
        url: "https://github.com/R9hd/Fibrocare/releases/tag/v1.0.0",
      },
    ],
  },
  {
    name: "Tawafuq",
    summary: "An accessible part-time job platform for visually impaired people.",
    period: "Nov 2023 to Dec 2024",
    context: "King Abdulaziz University, team of three",
    tint: "#e6e9f5",
    image: "/projects/tawafuq.webp",
    story:
      "Existing job platforms leave visually impaired job seekers behind. Tawafuq was designed around voice and contrast from the start, for job seekers, recruiters and administrators.",
    points: [
      "Voice command navigation using speech-to-text and text-to-speech",
      "Database schema for job seekers, recruiters and administrators",
      "Recruiter verification with document upload and admin approval",
      "Job posting with search, filtering and application tracking",
      "High-contrast interface following accessibility guidelines",
      "Unit, integration and functional testing",
    ],
    result: null,
    stack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Cloud Storage", "Git"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/R9hd/Tawafuq" },
      { label: "Try the demo", url: "https://github.com/R9hd/Tawafuq/releases/tag/1.0.0" },
    ],
  },
  {
    name: "Educational Researcher",
    summary: "An academic collaboration app for students and faculty.",
    period: "Jun to Aug 2024",
    context: "KAU internship, built with a partner",
    tint: "#e4eef7",
    image:
      "/projects/educational-researcher.webp",
    story:
      "Faculty advisors and master's students needed one place to discuss research ideas and findings and to archive their papers. We took it from requirements to a working prototype.",
    points: [
      "Role-based access for students, teachers and admins",
      "Chat rooms for topic discussion",
      "Research submissions with file sharing, and a searchable archive",
      "Shared research guides, announcements and an admin dashboard",
    ],
    result: null,
    stack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Cloud Storage", "Figma"],
    links: [
      {
        label: "Source on GitHub",
        url: "https://github.com/R9hd/Educational_Researcher",
      },
      {
        label: "Try the demo",
        url: "https://github.com/R9hd/Educational_Researcher/releases/tag/v1.0.0",
      },
    ],
  },
];

export const recognition = [
  {
    mark: "1st place",
    title: "National Design, IT & AI Project Competition",
    detail: "Won by my client with FibroCare, the app I built for them.",
    date: "May 2025",
  },
  {
    mark: "Top 50",
    title: "MEDATHON 2026 finalist",
    detail: "With team NABRA and our seizure protection collar, at the Saudi Youth Healthcare Forum.",
    date: "Nov 2026",
  },
  {
    mark: "61st",
    title: "IEEEXtreme 17.0, Saudi Arabia",
    detail:
      "A 24-hour global coding challenge. Top 25% of 17,000+ participants worldwide, 1,314th in the region.",
    date: "Oct 2023",
  },
];

export const skills = [
  {
    group: "Analysis",
    items: [
      "Business analysis",
      "Systems analysis",
      "Requirements and specifications",
      "Technical documentation",
      "Stakeholder management",
      "ISO 27001 and SOC 2",
    ],
  },
  {
    group: "Quality",
    items: [
      "Test design",
      "User acceptance testing",
      "Bug tracking",
      "Integration testing",
      "Figma design review",
    ],
  },
  {
    group: "Data",
    items: ["SQL", "Microsoft Power BI", "Python", "Data analysis"],
  },
  {
    group: "Build",
    items: ["Flutter and Dart", "Firebase", "JavaScript and React", "Java"],
  },
];

export const education = {
  school: "King Abdulaziz University",
  degree: "Bachelor's degree, Information Systems",
  period: "Aug 2019 to Jan 2025",
  grade: "GPA 4.38 / 5",
  note: "Database systems, data mining, information security, networking, e-commerce, systems analysis and software development, applied through real projects and competitive programming.",
};

export const certifications = [
  { name: "Use Generative AI for Software Development", issuer: "IBM", date: "Jan 2026" },
  { name: "Unleashing the Power of AI Agents", issuer: "IBM", date: "Jan 2026" },
  { name: "Build Your First Chatbot", issuer: "IBM", date: "Jan 2026" },
  { name: "Explore Text to Speech Using IBM Watson", issuer: "IBM", date: "Jan 2026" },
  { name: "Summarizing Data Using IBM Granite", issuer: "IBM", date: "Jan 2026" },
  {
    name: "Data Analysis Track",
    issuer: "King Abdulaziz University",
    date: "Mar 2025",
    url: "https://res.cloudinary.com/dbwjsbjti/image/upload/v1748899719/%D8%B4%D9%87%D8%A7%D8%AF%D8%A9_%D9%85%D8%B3%D8%A7%D8%B1-1_acafar.png",
  },
  {
    name: "Japanese Language, Level 1",
    issuer: "Princess Nourah Bint Abdulrahman University",
    date: "Jan 2025",
    url: "https://res.cloudinary.com/dbwjsbjti/image/upload/v1748890808/Japanese_Certificate-1_evcxap.png",
  },
  { name: "Program Content Development", issuer: "King Abdulaziz University", date: "Jun 2024" },
  {
    name: "IEEEXtreme 17.0 participation",
    issuer: "IEEE",
    date: "Oct 2023",
    url: "https://res.cloudinary.com/dbwjsbjti/image/upload/v1748890808/IEEEXTREME-1_x6rwlj.png",
  },
  { name: "WISE conference attendance", issuer: "KAUST", date: "Feb 2023" },
];

export const volunteering = [
  {
    role: "Publicity Committee member",
    org: "IEEE Student Club",
    period: "Aug 2023 to Aug 2024",
    note: "Designed and built a responsive one-page website for the club, made digital materials for Engineering Day at King Faisal Conference Hall, and worked on social media and visual identity.",
    url: "https://ieeewelcoming.carrd.co/",
    urlLabel: "See the club website",
  },
  {
    role: "Content writer, Cultural & Artistic Committee",
    org: "King Abdulaziz University",
    period: "Sep 2023 to Apr 2024",
    note: "Wrote official X (Twitter) posts and promotional material for cultural events and committee announcements.",
  },
  {
    role: "Graphic designer, Student Affairs campaigns",
    org: "King Abdulaziz University",
    period: "Sep 2023 to Feb 2024",
    note: "Designed digital and print advertisements for university campaigns, student programmes and workshops.",
  },
];
