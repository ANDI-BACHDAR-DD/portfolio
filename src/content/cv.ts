/**
 * The CV in English and Indonesian. The pages /cv and /cv/id show it, and `npm run cv` prints them to the two PDF files in public/.
 * After a change here, run that command and commit the PDFs with it. Both have to stay on two pages.
 */
export type Lang = "en" | "id";

type Entry = { title: string; org?: string; period: string; points?: string[] };
type Work = { name: string; href: string; code: string; stack: string; text: string };
type Pair = { term: string; text: string; href?: string; date?: string };

export type Cv = {
  /** What the page itself says around the CV. */
  page: { title: string; description: string; download: string; other: string; otherHref: string; pdf: string; photo: string; code: string };
  headline: string;
  place: string;
  labels: { profile: string; experience: string; education: string; publication: string; research: string; engineering: string; skills: string; certifications: string; languages: string };
  profile: string;
  experience: Entry[];
  education: Entry[];
  publication: { text: string; note: string; doi: string };
  research: Work[];
  engineering: Work[];
  more: { label: string; items: { name: string; href: string; text: string }[] };
  /** Stands under the research software and covers the engineering projects, too. */
  method: string;
  /** Has public code but no live site. */
  coursework: { name: string; href: string; text: string };
  skills: Pair[];
  certifications: Pair[];
  languages: Pair[];
};

export const contact = {
  name: "Andi Bachdar DD, S.Kom.",
  email: "andibahdar44@gmail.com",
  site: "andi-bachdar-dd.vercel.app",
  linkedin: "linkedin.com/in/andi-bachdar-dd-62084a380",
  github: "github.com/ANDI-BACHDAR-DD",
};

const repo = (name: string) => `https://github.com/ANDI-BACHDAR-DD/${name}`;
const doi = "10.1109/ICITEE71123.2026.11831745";
const paper = "A. B. D. Daimina, Widyawan, A. E. Permanasari, “Adaptive Coordinate Gap Interpolation (ACGI): a Threshold-based Algorithm for Trajectory Reconstruction from Sparse GPS Mobility Data”, ICITEE 2026, Lombok, pp. 341–346.";
const credly = "https://www.credly.com/users/andi-bachdar-dd.56ddb0f6";

/** Names, addresses and tools are the same in both languages. */
const base = {
  cognipath: { name: "CogniPath-ETH", href: "https://cognipath-eth.vercel.app", code: repo("cognipath-eth"), stack: "TypeScript, Canvas, Web Workers, PostgreSQL" },
  synthmove: { name: "SynthMove-ETH", href: "https://synthmove-eth.vercel.app", code: repo("synthmove-eth"), stack: "TypeScript, PostGIS, deck.gl" },
  chronomove: { name: "ChronoMove", href: "https://chronomove-mie.vercel.app", code: repo("chronomove-mie"), stack: "TypeScript, Python, PostGIS, deck.gl" },
  racegate: { name: "RaceGate", href: "https://racegate-ticketing.vercel.app", code: repo("racegate-ticketing"), stack: "Next.js, PostgreSQL, Redis Lua, Midtrans" },
  traceeval: { name: "TraceEval Studio", href: "https://traceeval-studio.vercel.app", code: repo("traceeval-studio"), stack: "Next.js, PostgreSQL, Gemini, MCP" },
  deceng: { name: "Deceng PDF", href: "https://deceng-pdf.vercel.app", code: repo("deceng-pdf"), stack: "Next.js, WebAssembly, Web Workers, Supabase" },
  media: { name: "Deceng Media", href: "https://deceng-media.vercel.app", code: repo("deceng-media"), stack: "Next.js, FFmpeg, Whisper, ONNX Runtime, Gemini" },
  brankas: { name: "Deceng Brankas", href: "https://deceng-brankas.vercel.app", code: repo("deceng-brankas"), stack: "Next.js, Web Crypto, PostgreSQL, Supabase" },
  link: { name: "Deceng Link & QR", href: "https://deceng-link-qr.vercel.app", code: repo("deceng-link-qr"), stack: "Next.js, Web Crypto, Supabase, Drizzle" },
  obat: { name: "Deceng Obat", href: "https://deceng-obat.vercel.app", code: repo("deceng-obat"), stack: "Next.js, IndexedDB, Gemini, Supabase" },
  trip: { name: "Deceng Trip", href: "https://deceng-trip.vercel.app", code: repo("deceng-trip"), stack: "Next.js, IndexedDB, Web Crypto, Gemini" },
  kas: { name: "Deceng Kas", href: "https://deceng-kas.vercel.app", code: repo("deceng-kas"), stack: "Next.js, IndexedDB, Gemini, Supabase" },
  pasal: { name: "Deceng Pasal", href: "https://deceng-pasal.vercel.app", code: repo("deceng-pasal"), stack: "Next.js, Gemini, PDF.js, Web Crypto" },
  kompas: { name: "Deceng Kompas", href: "https://deceng-kompas.vercel.app", code: repo("deceng-kompas"), stack: "Next.js, MapLibre, IndexedDB, Web Audio" },
} as const;
const live = {
  statflow: { name: "StatFlow", href: "https://statflow-wasm.vercel.app" },
  trailguard: { name: "TrailGuard", href: "https://trailguard-command.vercel.app" },
  pulselake: { name: "PulseLake", href: "https://pulselake-analytics.vercel.app" },
  civitas: { name: "CivitasCAT", href: "https://civitas-cat.vercel.app" },
  archboard: { name: "ArchBoard AI", href: "https://archboard-ai.vercel.app" },
  flowforge: { name: "FlowForge AI", href: "https://flowforge-ai-lyart.vercel.app" },
  slotpay: { name: "SlotPay POS", href: "https://slotpay-pos.vercel.app" },
  hirepulse: { name: "HirePulse AI", href: "https://hirepulse-ai-orpin.vercel.app" },
  rutekita: { name: "Rutekita", href: "https://rutekita-five.vercel.app" },
} as const;

export const cv: Record<Lang, Cv> = {
  en: {
    page: { title: "CV", description: "CV of Andi Bachdar DD, full-stack engineer and master’s student in Yogyakarta, Indonesia, with research on human mobility.", download: "Download PDF", other: "Bahasa Indonesia", otherHref: "/cv/id", pdf: "/andi-bachdar-dd-cv-en.pdf", photo: "Portrait of Andi Bachdar DD", code: "Code" },
    headline: "Full-stack engineer and human mobility researcher",
    place: "Yogyakarta, Indonesia (UTC+7)",
    labels: { profile: "Profile", experience: "Experience", education: "Education", publication: "Publication", research: "Research software", engineering: "Engineering projects", skills: "Skills", certifications: "Certifications", languages: "Languages and achievements" },
    profile:
      "Master’s student in Information Technology at Universitas Gadjah Mada and AWS Certified Solutions Architect – Associate. I build TypeScript, Node.js and PostgreSQL applications that stay correct when many people use them at once, and research software on how people move: gaps in GPS tracks, synthetic populations and evacuation. First author of a paper at ICITEE 2026.",
    experience: [
      {
        title: "Back End Developer (freelance)", org: "PT Stechoq Robotika Indonesia, Sleman", period: "Jun – Sep 2026",
        points: ["Built and maintained server-side applications, APIs and databases.", "Integrated APIs with front-end developers, and debugged and tested for performance, security and stability.", "Wrote API and system documentation, and supported deployments."],
      },
      { title: "Android Developer (intern)", org: "Amikom Center and PT GIT Solution", period: "Mar – May 2023" },
      { title: "Secretarial Assistant (intern)", org: "Airport Authority Office Region V, Makassar", period: "Jan – Apr 2019" },
    ],
    education: [
      { title: "Master of Information Technology", org: "Universitas Gadjah Mada", period: "2025 – present" },
      { title: "Bachelor of Information Technology (S.Kom.)", org: "Universitas Amikom Yogyakarta, GPA 3.58 of 4", period: "2020 – 2024" },
    ],
    publication: { text: paper, note: "Published under my full name, Andi Bachdar Dachlan Daimina.", doi },
    research: [
      { ...base.cognipath, text: "Evacuation simulator in which people know only what they can see. On the same ten crowds, two added signs clear a model of Yogyakarta airport 12% sooner and one of Zurich main station 2% sooner. Results come with confidence intervals." },
      { ...base.synthmove, text: "Synthetic population of 1,500 people in Zurich and Yogyakarta for testing bridge closures and EV chargers without tracking anyone. Its fidelity lab reports openly which published statistics the model misses." },
      { ...base.chronomove, text: "Rebuilds GPS gaps and measures location privacy. On 12,418 gaps of 91 people held out from tuning, my method ACGI-2 is off by 232.7 m on average, map matching by 241.2 m." },
    ],
    engineering: [
      { ...base.racegate, text: "Race registration: when 50 bots race for the last 3 places, exactly 3 get one. 67 tests." },
      { ...base.traceeval, text: "AI agents that wait for a person before money moves, with full traces. 162 tests." },
      { ...base.deceng, text: "Nine PDF tools in the browser, from scanning to AES-256 locking. No uploads. 155 tests." },
      { ...base.media, text: "Compresses, trims, transcribes and makes ID photos without uploads. 179 tests." },
      { ...base.brankas, text: "Zero-knowledge family vault. Any two of three key shares open it. 111 tests." },
      { ...base.link, text: "Fills the bill into a static QRIS, and sends notes that open once. 322 tests." },
      { ...base.obat, text: "Family medicine schedule: label scans, offline interaction rules, ER card. 214 tests." },
      { ...base.kompas, text: "Offline volcano maps, off-trail alarm, hazard zones, SOS signals. 314 tests." },
      { ...base.trip, text: "Trips offline: tickets, bag weights, debts settled in fewest transfers. 86 tests." },
      { ...base.kas, text: "Turns one sentence into expenses, and says what is safe to spend. 223 tests." },
      { ...base.pasal, text: "Flags unfair contract clauses, drafts fair ones, detects altered PDFs. 202 tests." },
    ],
    more: {
      label: "Also live",
      items: [
        { ...live.statflow, text: "statistics" }, { ...live.trailguard, text: "race control" }, { ...live.pulselake, text: "API monitoring" }, { ...live.civitas, text: "practice exams" }, { ...live.archboard, text: "diagrams" },
        { ...live.flowforge, text: "workflows" }, { ...live.slotpay, text: "booking and POS" }, { ...live.hirepulse, text: "hiring" }, { ...live.rutekita, text: "travel API" },
      ],
    },
    method: "Personal projects (research and apps), 2026: public code, AI-assisted, automated tests.",
    coursework: { name: "Warehouse Management System", href: repo("wms-fullstack-portfolio"), text: "UGM bootcamp project, rated “Excellent” (code only)" },
    skills: [
      { term: "Languages", text: "TypeScript, JavaScript, Python, SQL, Dart" },
      { term: "Back end", text: "Node.js, Express, FastAPI, REST and OpenAPI, PostgreSQL (row-level security, partitioning), PostGIS, Redis, MongoDB, Prisma, Drizzle" },
      { term: "Front end", text: "React, Next.js, Tailwind CSS, MapLibre and deck.gl, Web Workers, Flutter" },
      { term: "Data", text: "pandas, NumPy, scikit-learn, Matplotlib, Seaborn, DuckDB, ETL" },
      { term: "Delivery", text: "Git, GitHub Actions, Vitest, AWS, Vercel, Supabase, Docker (training)" },
    ],
    certifications: [
      { term: "AWS Certified Solutions Architect – Associate", text: "valid until Dec 2029", href: credly, date: "Dec 2026" },
      { term: "Cloud Web Application Builder, Cloud Architecting", text: "AWS Academy Graduate", date: "2026" },
      { term: "Associate Data Scientist and Python", text: "Komdigi Digital Talent, 31 hours", date: "Jul 2026" },
      { term: "Generative AI and Machine Learning Systems", text: "Microsoft Elevate, 150 hours", date: "Jun 2026" },
      { term: "Junior Cybersecurity Analyst Career Path", text: "Cisco Networking Academy", date: "Jun 2026" },
      { term: "IDCamp 2025 Data Scientist, Expert level", text: "Indosat and Dicoding, 110 hours", date: "May 2026" },
      { term: "Networking Devices and Initial Configuration", text: "Cisco Networking Academy", date: "Jan 2026" },
      { term: "Data Classification and Summarization Using IBM Granite", text: "IBM SkillsBuild", date: "Aug 2025" },
    ],
    languages: [
      { term: "Indonesian", text: "native, UKBI 679, “Sangat Unggul” (2026)" },
      { term: "English", text: "TOEFL ITP 520 (2025)" },
      { term: "Aptitude test", text: "TPA Bappenas 562.83 (2025)" },
      { term: "Taekwondo", text: "two national titles (2022)" },
    ],
  },
  id: {
    page: { title: "CV Bahasa Indonesia", description: "CV Andi Bachdar DD, full-stack engineer dan mahasiswa magister di Yogyakarta, dengan riset mobilitas manusia.", download: "Unduh PDF", other: "English", otherHref: "/cv", pdf: "/andi-bachdar-dd-cv-id.pdf", photo: "Foto Andi Bachdar DD", code: "Kode" },
    headline: "Full-stack engineer dan peneliti mobilitas manusia",
    place: "Yogyakarta, Indonesia",
    labels: { profile: "Profil", experience: "Pengalaman", education: "Pendidikan", publication: "Publikasi", research: "Perangkat lunak riset", engineering: "Proyek aplikasi", skills: "Keahlian", certifications: "Sertifikasi", languages: "Bahasa dan prestasi" },
    profile:
      "Mahasiswa Magister Teknologi Informasi Universitas Gadjah Mada dan pemegang sertifikasi AWS Certified Solutions Architect – Associate. Saya membangun aplikasi TypeScript, Node.js, dan PostgreSQL yang tetap benar saat dipakai banyak orang bersamaan, serta perangkat lunak riset tentang pergerakan manusia: celah pada jejak GPS, populasi sintetis, dan evakuasi. Penulis pertama makalah di ICITEE 2026.",
    experience: [
      {
        title: "Back End Developer (freelance)", org: "PT Stechoq Robotika Indonesia, Sleman", period: "Jun – Sep 2026",
        points: ["Membangun dan memelihara aplikasi sisi server, API, dan basis data.", "Mengintegrasikan API bersama front end developer, serta menguji performa, keamanan, dan stabilitas sistem.", "Menyusun dokumentasi API dan sistem, serta membantu proses deployment."],
      },
      { title: "Android Developer (magang)", org: "Amikom Center dan PT GIT Solution", period: "Mar – Mei 2023" },
      { title: "Asisten Sekretaris (magang)", org: "Kantor Otoritas Bandar Udara Wilayah V, Makassar", period: "Jan – Apr 2019" },
    ],
    education: [
      { title: "S2 Magister Teknologi Informasi", org: "Universitas Gadjah Mada", period: "2025 – sekarang" },
      { title: "S1 Teknologi Informasi (S.Kom.)", org: "Universitas Amikom Yogyakarta, IPK 3,58 dari 4", period: "2020 – 2024" },
    ],
    publication: { text: paper, note: "Terbit dengan nama lengkap saya, Andi Bachdar Dachlan Daimina.", doi },
    research: [
      { ...base.cognipath, text: "Simulator evakuasi yang orang-orangnya hanya tahu apa yang mereka lihat. Pada sepuluh kerumunan yang sama, dua rambu tambahan mempercepat evakuasi model bandara Yogyakarta 12% dan model stasiun Zurich 2%, dengan selang kepercayaan." },
      { ...base.synthmove, text: "Populasi sintetis 1.500 orang di Zurich dan Yogyakarta untuk menguji penutupan jembatan dan lokasi pengisian mobil listrik tanpa melacak siapa pun. Statistik resmi yang tidak dicapai modelnya ditampilkan apa adanya." },
      { ...base.chronomove, text: "Memulihkan celah GPS dan menguji privasi lokasi. Pada 12.418 celah 91 orang di luar data penyetelan, metode saya ACGI-2 rata-rata meleset 232,7 m, map matching 241,2 m." },
    ],
    engineering: [
      { ...base.racegate, text: "Pendaftaran lomba: 50 bot berebut 3 tempat terakhir, tepat 3 yang dapat. 67 tes." },
      { ...base.traceeval, text: "Agen AI yang menunggu persetujuan manusia sebelum uang berpindah. 162 tes." },
      { ...base.deceng, text: "Sembilan alat PDF di browser, dari pindai sampai kunci AES-256. Tanpa unggah. 155 tes." },
      { ...base.media, text: "Kompres, potong, transkrip, dan pas foto di browser tanpa unggah. 179 tes." },
      { ...base.brankas, text: "Brankas keluarga yang tidak terbaca server. Dua dari tiga kunci membukanya. 111 tes." },
      { ...base.link, text: "Mengisi nominal ke QRIS statis dan mengirim catatan sekali buka. 322 tes." },
      { ...base.obat, text: "Jadwal obat keluarga: pindai etiket, cek interaksi offline, kartu IGD. 214 tes." },
      { ...base.kompas, text: "Peta gunung offline, alarm keluar jalur, zona bahaya, sinyal SOS. 314 tes." },
      { ...base.trip, text: "Perjalanan offline: tiket, berat koper, patungan dengan transfer tersedikit. 86 tes." },
      { ...base.kas, text: "Satu kalimat jadi catatan keuangan, plus jatah aman belanja harian. 223 tes." },
      { ...base.pasal, text: "Menandai pasal kontrak yang berat sebelah dan PDF yang diubah. 202 tes." },
    ],
    more: {
      label: "Juga tayang",
      items: [
        { ...live.statflow, text: "statistik" }, { ...live.trailguard, text: "kendali lomba" }, { ...live.pulselake, text: "pemantauan API" }, { ...live.civitas, text: "latihan CAT CPNS" }, { ...live.archboard, text: "diagram" },
        { ...live.flowforge, text: "alur kerja" }, { ...live.slotpay, text: "booking dan kasir" }, { ...live.hirepulse, text: "rekrutmen" }, { ...live.rutekita, text: "API perjalanan" },
      ],
    },
    method: "Proyek pribadi (riset dan aplikasi), 2026: kode terbuka, dibantu AI, diuji otomatis.",
    coursework: { name: "Warehouse Management System", href: repo("wms-fullstack-portfolio"), text: "proyek akhir bootcamp UGM, “Excellent” (kode saja)" },
    skills: [
      { term: "Bahasa", text: "TypeScript, JavaScript, Python, SQL, Dart" },
      { term: "Back end", text: "Node.js, Express, FastAPI, REST dan OpenAPI, PostgreSQL (row-level security, partisi), PostGIS, Redis, MongoDB, Prisma, Drizzle" },
      { term: "Front end", text: "React, Next.js, Tailwind CSS, MapLibre dan deck.gl, Web Workers, Flutter" },
      { term: "Data", text: "pandas, NumPy, scikit-learn, Matplotlib, Seaborn, DuckDB, ETL" },
      { term: "Alat", text: "Git, GitHub Actions, Vitest, AWS, Vercel, Supabase, Docker (pelatihan)" },
    ],
    certifications: [
      { term: "AWS Certified Solutions Architect – Associate", text: "berlaku sampai Des 2029", href: credly, date: "Des 2026" },
      { term: "Cloud Web Application Builder, Cloud Architecting", text: "AWS Academy Graduate", date: "2026" },
      { term: "Associate Data Scientist dan Python", text: "Komdigi Digital Talent, 31 jam", date: "Jul 2026" },
      { term: "Generative AI dan Sistem Machine Learning", text: "Microsoft Elevate, 150 jam", date: "Jun 2026" },
      { term: "Junior Cybersecurity Analyst Career Path", text: "Cisco Networking Academy", date: "Jun 2026" },
      { term: "IDCamp 2025 Data Scientist, level Expert", text: "Indosat dan Dicoding, 110 jam", date: "Mei 2026" },
      { term: "Networking Devices and Initial Configuration", text: "Cisco Networking Academy", date: "Jan 2026" },
      { term: "Data Classification and Summarization Using IBM Granite", text: "IBM SkillsBuild", date: "Agu 2025" },
    ],
    languages: [
      { term: "Indonesia", text: "penutur asli, UKBI 679, “Sangat Unggul” (2026)" },
      { term: "Inggris", text: "TOEFL ITP 520 (2025)" },
      { term: "Tes potensi", text: "TPA Bappenas 562,83 (2025)" },
      { term: "Taekwondo", text: "dua kali juara 1 nasional (2022)" },
    ],
  },
};
