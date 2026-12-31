export const contact = {
  email: "shubhmehtaofficial@gmail.com",
  linkedin: "https://www.linkedin.com/in/shubhmehta/",
  github: "https://github.com/shubh1996",
};

export type Job = {
  company: string;
  role: string;
  dates: string;
  /** What the AI wrote. Always shown crossed out. */
  draft: string;
  /** What is true. */
  fact: string;
  more: string[];
};

export const jobs: Job[] = [
  {
    company: "Itron",
    role: "Manager, Product Development",
    dates: "Jun 2026 to now",
    draft: "Personally put a hard hat on every worker on Earth.",
    fact: "Leads three teams (web, mobile and backend) building worker-safety software. They merged separate web and native apps into one offline-first React Native platform for Windows, Android and iOS.",
    more: [
      "Hires the people, runs the appraisals and answers for delivery to product, design, QA and leadership.",
      "Designed an AI-driven regression suite that repairs its own tests.",
      "Set the standards for pull requests, design reviews and code reviews.",
      "Helped move the platform from Google Cloud to AWS.",
    ],
  },
  {
    company: "Bristlecone, for Google India",
    role: "Senior Specialist, Product Engineering",
    dates: "May 2024 to Jun 2026",
    draft: "Is Google.",
    fact: "Built Gemini apps that automate server location policies for supply chain operations, and managed up to four engineers.",
    more: [
      "Designed an internal tool for the Google Cloud ecosystem that Google leadership commended.",
      "Was the person engineers went to when they were stuck.",
      "Wrote the training material for new joiners.",
    ],
  },
  {
    company: "Soroco",
    role: "Software Engineer, leadership track",
    dates: "Mar 2021 to Apr 2024",
    draft: "Defeated a monolith in single combat.",
    fact: "Led the move from one monolithic frontend to a modular one. Developer velocity went up 20% and lead times dropped 30%.",
    more: [
      "Shipped 30+ customer-facing features.",
      "Raised automated test coverage by about 30%, and regressions fell by about 40%.",
      "Managed up to five engineers and two interns, with regular one-to-ones, goals and reviews.",
      "Won the internal hackathon and its ₹25,000 prize, plus a personal commendation from the founder.",
    ],
  },
  {
    company: "Maistering",
    role: "Application Service Engineer",
    dates: "Nov 2018 to Feb 2021",
    draft: "Taught computers to cry.",
    fact: "Prototyped emotion recognition, live voice-to-text and sentiment analysis with Microsoft Cognitive APIs.",
    more: [
      "Designed the onboarding for every new UI hire. His old CV calls it \"hand-holding\".",
      "Won several Spotlight Awards, voted for by his colleagues, and praise from the CEO.",
    ],
  },
];

export const early = [
  {
    name: "Cookie Jar",
    dates: "Mar 2017 to Aug 2018",
    what: 'Head of tech and marketing, while still at college. His full job description on LinkedIn: "We spread happiness."',
  },
  { name: "KATERRA", dates: "Feb to Jun 2018", what: "UI intern." },
  { name: "gnani.ai", dates: "Jan 2017 to Mar 2018", what: "UI intern on AI products, years before everyone had one." },
  { name: "Scapic", dates: "Aug to Oct 2017", what: "UI intern." },
  { name: "Let's Be The Change", dates: "Feb 2017 to May 2018", what: "Led the team building the NGO's website." },
  { name: "Babblejoy", dates: "Jan to Mar 2017", what: "UI intern." },
  { name: "BaDgs", dates: "Dec 2016 to Feb 2017", what: "A project to get people off plastic bags without paying extra." },
  { name: "Glynk", dates: "2016", what: "Campus ambassador first, then back as an intern on the Android app." },
];

/** `quote` is word for word from LinkedIn. `draft` is the AI's fake, always crossed out. */
export const praise = [
  {
    draft: "The best manager I have ever generated.",
    quote: "Always with a smile on his face",
    name: "Manish Sridhar",
    from: ", who worked with him at Maistering",
  },
  {
    draft: "He held my hand with all eleven of his fingers.",
    quote: "His work ethics are pristine",
    name: "Amit K.",
    from: ", former colleague",
  },
];

export const languages = "Speaks Hindi, English and Kannada";

export const skills = [
  "React Native",
  "Hiring",
  "Next.js",
  "System design",
  "Claude",
  "Mentoring",
  "TypeScript",
  "Kubernetes",
  "Gemini",
  "Angular",
  "Roadmaps",
  "FastAPI",
  "MCP",
  "AWS",
  "Swift",
  "n8n",
];

export type Project = { name: string; what: string; code?: string; live?: string };

export const projects: Project[] = [
  {
    name: "flowher.in",
    what: "A platform for running AI workflows, built on Gemini and Next.js. He founded it.",
    live: "https://www.flowher.in/",
  },
  {
    name: "AI Quiz Generator",
    what: "Feed it documentation and it writes the training quiz. Cut assessment writing time by 85%.",
    code: "https://github.com/shubh1996/ai-quiz-generator",
    live: "https://ai-quiz-generator-peach.vercel.app/",
  },
  {
    name: "Digital Wardrobe",
    what: "Knows every shirt you own and has opinions about all of them.",
    code: "https://github.com/shubh1996/digital-wardrobe",
    live: "https://digital-wardrobe-nu.vercel.app/",
  },
  {
    name: "Automation pipelines",
    what: "n8n and Python flows that look after YouTube and Instagram, and read the mood of the comments.",
  },
  {
    name: "Wedding website",
    what: "Built for his own wedding.",
    code: "https://github.com/shubh1996/shubhandpriyanka",
  },
  {
    name: "CLU",
    what: "An operating system kernel in C++, from his college days.",
    code: "https://github.com/shubh1996/CLU",
  },
  {
    name: "Voice chat",
    what: "Two browsers talking to each other over WebRTC.",
    code: "https://github.com/shubh1996/basic-voice-chat",
  },
  {
    name: "A-Frame VR",
    what: "Small 3D worlds that run in a browser tab.",
    code: "https://github.com/shubh1996/aframe",
  },
  {
    name: "RNSIT website",
    what: "His college's website, built while he was a student there.",
    code: "https://github.com/shubh1996/rnsit",
  },
];

export const certifications = [
  "PMP, Project Management Institute (2025)",
  "Generative AI & Predictive AI in the Cloud, Google",
  "Using GenAI for Leadership, LinkedIn Learning",
  "Scrum Fundamentals, Scrum Alliance",
];

export const education = "B.E. in Computer Science, RNS Institute of Technology, Bengaluru (2014 to 2018)";
