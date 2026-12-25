/** Facts about Andi, copied from his English CV (public/andi-bachdar-dd-resume.pdf). Keep the two in step. */

export const person = {
  name: "Andi Bachdar DD",
  role: "Full-stack engineer",
  location: "Yogyakarta, Indonesia",
  email: "andibahdar44@gmail.com",
  github: "https://github.com/ANDI-BACHDAR-DD",
  linkedin: "https://www.linkedin.com/in/andi-bachdar-dd-62084a380",
  resume: "/andi-bachdar-dd-resume.pdf",
};

export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
})();

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Back end and data integrity",
    items: [
      "Node.js and Express",
      "PostgreSQL: row-level security, partitioning, exclusion constraints, BRIN and trigram indexes",
      "PostGIS: linear referencing, spatial indexes",
      "Redis with Lua scripts and streams",
      "Queues and schedules with Upstash QStash",
      "Idempotent payment webhooks (Midtrans)",
      "REST API design, Zod validation, OpenAPI",
    ],
  },
  {
    group: "Front end and real time",
    items: [
      "TypeScript (strict)",
      "Next.js App Router and React",
      "Tailwind CSS",
      "Yjs CRDTs over Supabase Realtime",
      "React Flow, MapLibre GL and deck.gl (3D maps)",
      "IndexedDB and service workers for offline use",
      "WebAssembly in web workers: DuckDB and Pyodide",
    ],
  },
  {
    group: "AI, testing and delivery",
    items: [
      "Vercel AI SDK with Gemini structured output",
      "Agents with tool calls (MCP), human approval and evaluations",
      "Prompt-injection handling and output validation",
      "Vitest against real PostgreSQL and Redis",
      "GitHub Actions CI",
      "Vercel and Supabase",
    ],
  },
  {
    group: "Data analysis",
    items: ["Python with pandas, NumPy and scikit-learn", "SQL", "Matplotlib and Seaborn", "ETL"],
  },
];

export const experience = [
  {
    title: "Back End Developer (freelance)",
    org: "PT Stechoq Robotika Indonesia",
    place: "Sleman, Yogyakarta",
    period: "Jun 2026 – Sep 2026",
    points: [
      "Built and maintained server-side applications, APIs and databases to project requirements.",
      "Integrated APIs with front-end developers, and debugged and optimised systems for performance, security and stability.",
      "Wrote technical documentation and supported deployments.",
    ],
  },
  {
    title: "Android Developer (intern)",
    org: "Amikom Center and PT GIT Solution",
    place: "Yogyakarta",
    period: "Mar 2023 – May 2023",
    points: ["Two-month, project-based team internship."],
  },
];

export const education = [
  { degree: "Master of Information Technology", school: "Universitas Gadjah Mada", period: "2025 – present" },
  { degree: "Bachelor of Information Technology (S.Kom.)", school: "Universitas Amikom Yogyakarta", period: "2020 – 2024, GPA 3.58 of 4" },
];

/** As registered with Crossref. */
export const publications = [
  {
    authors: "A. B. D. Daimina, Widyawan and A. E. Permanasari",
    title: "Adaptive Coordinate Gap Interpolation (ACGI): a Threshold-based Algorithm for Trajectory Reconstruction from Sparse GPS Mobility Data",
    venue: "18th International Conference on Information Technology and Electrical Engineering (ICITEE), Lombok, 2026, pp. 341–346",
    doi: "10.1109/ICITEE71123.2026.11831745",
  },
];

/** The badge comes from AWS with the certificate. After the end date, renew it or take it off the site. */
export const awsCertification = {
  name: "AWS Certified Solutions Architect – Associate",
  issuer: "Amazon Web Services",
  issued: "2026-12-23",
  expires: "2029-12-23",
  period: "Dec 2026, valid until Dec 2029",
  /** Andi's public badge wallet, where AWS itself confirms the certificate. */
  verify: "https://www.credly.com/users/andi-bachdar-dd.56ddb0f6",
  badge: { src: "/aws-solutions-architect-associate.webp", width: 208, height: 240 },
};

/** Newest issuer first, and the newest course first within an issuer. */
export const certifications: { issuer: string; items: { name: string; date: string }[] }[] = [
  {
    issuer: "AWS Academy Graduate",
    items: [
      { name: "Cloud Web Application Builder", date: "Oct 2026" },
      { name: "Cloud Architecting", date: "Apr 2026" },
    ],
  },
  { issuer: "Komdigi Digital Talent", items: [{ name: "Associate Data Scientist", date: "Jul 2026" }] },
  {
    issuer: "Cisco Networking Academy",
    items: [
      { name: "Junior Cybersecurity Analyst Career Path", date: "Jun 2026" },
      { name: "Networking Devices and Initial Configuration", date: "Jan 2026" },
      { name: "Networking Basics", date: "Jan 2026" },
      { name: "Introduction to Cybersecurity", date: "Jan 2026" },
    ],
  },
  { issuer: "Microsoft Elevate", items: [{ name: "Generative AI and Machine Learning Systems (150 hours)", date: "Jun 2026" }] },
  { issuer: "Indosat Ooredoo Hutchison and Dicoding", items: [{ name: "IDCamp 2025 Data Scientist, Expert level (110 hours)", date: "May 2026" }] },
  {
    issuer: "IBM SkillsBuild",
    items: [
      { name: "Career Management Essentials", date: "Dec 2025" },
      { name: "Data Classification and Summarization Using IBM Granite", date: "Aug 2025" },
    ],
  },
];
