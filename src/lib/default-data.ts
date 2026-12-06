import {
  AchievementItem,
  BlogPost,
  BoardPin,
  ExperienceItem,
  ProjectItem,
  SiteSettings,
  SkillItem,
  StickerItem,
} from "@/types/portfolio";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brand_monogram: "FA",
  hero_eyebrow_en: "HI, I'M",
  hero_eyebrow_id: "HAI, SAYA",
  hero_name: "Fadhil Afiq",
  hero_subtitle_en: "Programmer · Full-Stack, Mobile & IoT Developer",
  hero_subtitle_id: "Programmer · Pengembang Full-Stack, Mobile & IoT",
  marquee_top_en: [
    "FULL-STACK DEVELOPER",
    "WEB & ANDROID BUILDER",
    "DATABASE MANAGEMENT",
    "INTERNET OF THINGS (IOT)",
    "UI/UX DESIGN",
    "CLEAN ARCHITECTURE",
  ],
  marquee_top_id: [
    "FULL-STACK DEVELOPER",
    "PEMBANGUN WEB & ANDROID",
    "MANAJEMEN DATABASE",
    "INTERNET OF THINGS (IOT)",
    "DESAIN UI/UX",
    "ARSITEKTUR BERSIH",
  ],
  marquee_bottom_en: [
    "1ST PLACE PROJECT FESTIVAL",
    "END-TO-END SYSTEM BUILDER",
    "OPEN SOURCE CONTRIBUTOR",
    "CONTINUOUS LEARNER",
    "PROBLEM SOLVER",
    "TECH COMMUNITY MEMBER",
  ],
  marquee_bottom_id: [
    "JUARA 1 PROJECT FESTIVAL",
    "SISTEM END-TO-END",
    "KONTRIBUTOR OPEN SOURCE",
    "PEMBELAJAR ADAPTIF",
    "PEMECAH MASALAH",
    "KOMUNITAS TEKNOLOGI",
  ],

  about_full_name: "Fadhil Afiq Badruzzaman",
  about_role_en: "Programmer · Informatics Engineering (Semester 5)",
  about_role_id: "Programmer · Mahasiswa S1 Teknik Informatika (Semester 5)",
  about_bio_en:
    "Informatics Engineering student at Universitas Esa Unggul experienced in building end-to-end systems from UI to database across 5+ projects, including the Masjid Gading Android APK, Website Apotek, and campus IoT prototypes. 1st Place winner at Universitas Esa Unggul Project Festival (SE, OOP, Database).",
  about_bio_id:
    "Mahasiswa S1 Teknik Informatika semester 5 di Universitas Esa Unggul yang terbiasa mengerjakan sistem dari tampilan hingga database di berbagai proyek, termasuk aplikasi Android Masjid Gading, Website Apotek, dan proyek IoT. Meraih Juara 1 Project Festival Universitas Esa Unggul untuk RPL, PBO, dan Basis Data.",
  globe_title_en: "TIMEZONE FLEXIBLE",
  globe_title_id: "ZONA WAKTU FLEKSIBEL",
  globe_subtitle_en: "Based in Tangerang, Indonesia · available globally.",
  globe_subtitle_id: "Berbasis di Tangerang, Indonesia · siap kolaborasi global.",
  globe_lat: -6.258,
  globe_lng: 106.525,

  edu_school: "Universitas Esa Unggul, Tangerang",
  edu_degree_en: "S1 Informatics Engineering (Semester 5)",
  edu_degree_id: "S1 Teknik Informatika (Semester 5)",
  edu_badge_en: "Active",
  edu_badge_id: "Aktif",
  edu_period: "AGU 2024 – SEKARANG",

  available_for_work: true,
  available_badge_en: "AVAILABLE FOR WORK",
  available_badge_id: "SIAP BERKONTRIBUSI",
  available_eyebrow_en: "GOT A VISION?",
  available_eyebrow_id: "BUTUH DEVELOPER?",
  available_heading_prefix_en: "LET'S BUILD IT",
  available_heading_accent_en: "together.",
  available_heading_prefix_id: "MARI WUJUDKAN",
  available_heading_accent_id: "bersama.",
  cv_url: "/cv.pdf",

  quote_text_en: "Real artists ship.",
  quote_text_id: "Karya nyata adalah yang dirilis.",
  quote_author: "STEVE JOBS",

  kpis: [
    { value: "17+", label_en: "GitHub Repositories", label_id: "Repositori GitHub", color: "#9e1b1b" },
    { value: "5+", label_en: "End-to-End Projects", label_id: "Proyek End-to-End", color: "#3b82f6" },
    { value: "1st", label_en: "Project Festival Winner", label_id: "Juara 1 Project Festival", color: "#10b981" },
    { value: "6+", label_en: "Core Languages", label_id: "Bahasa Pemrograman", color: "#f59e0b" },
  ],

  github_username: "fadhilafiqbadruzzaman",
  misc_link_text_en: "wanna leave your mark? pin something on the visitor wall",
  misc_link_text_id: "mau tinggalkan jejak? tempel gambar di visitor wall",

  cta_eyebrow_en: "Ready to Connect?",
  cta_eyebrow_id: "Siap Berkolaborasi?",
  cta_title_prefix_en: "FROM IDEA TO",
  cta_title_accent_en: "IMPACT",
  cta_title_prefix_id: "DARI IDE MENJADI",
  cta_title_accent_id: "DAMPAK",
  cta_subtitle_en: "LET'S BUILD SOMETHING REAL.",
  cta_subtitle_id: "MARI BANGUN SESUATU YANG NYATA.",
  cta_availability_en: "Open for IT internships, full-stack roles & collaborative tech projects.",
  cta_availability_id: "Terbuka untuk magang IT, posisi full-stack & proyek kolaborasi.",

  footer_quote_en: "{ Build useful software from UI to database with clarity and purpose. }",
  footer_quote_id: "{ Membangun sistem dari tampilan hingga database dengan ketelitian dan tujuan. }",
  copyright_name: "Fadhil Afiq Badruzzaman",

  social_github: "https://github.com/fadhilafiqbadruzzaman",
  social_linkedin: "https://linkedin.com",
  social_email: "fadhilafiqbadruzzaman2402@gmail.com",
  booking_url: "https://cal.com",
};

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    sort_order: 1,
    period: "NOV 2025 – AGU 2026",
    role_en: "Web, Mobile & IoT Developer",
    role_id: "Web Developer (Proyek Pribadi / Akademik)",
    company: "Personal & Academic Projects",
    location: "Tangerang, ID",
    description_en:
      "5th-semester Informatics Engineering developer building full-stack websites, Android APK apps (Masjid Gading), relational databases, and campus IoT prototypes.",
    description_id:
      "Mahasiswa S1 Teknik Informatika semester 5 dengan pengalaman mengerjakan berbagai proyek website, aplikasi mobile Android, manajemen database, dan IoT dalam kegiatan akademik.",
    icon: "code",
    color: "#9e1b1b",
  },
  {
    id: "exp-2",
    sort_order: 2,
    period: "JAN 2026",
    role_en: "1st Place — Project Festival PAS",
    role_id: "Juara 1 Project Festival PAS (RPL, PBO, Basis Data)",
    company: "Universitas Esa Unggul",
    location: "Tangerang, ID",
    description_en:
      "Awarded 1st Place across Software Engineering, Object-Oriented Programming, and Database Systems tracks.",
    description_id:
      "Meraih Juara 1 pada Project Festival Universitas Esa Unggul untuk bidang Rekayasa Perangkat Lunak, Pemrograman Berorientasi Objek, dan Basis Data.",
    icon: "book",
    color: "#3b82f6",
  },
  {
    id: "exp-3",
    sort_order: 3,
    period: "AGU 2024 – SEKARANG",
    role_en: "Informatics Engineering Undergraduate",
    role_id: "Mahasiswa S1 Teknik Informatika",
    company: "Universitas Esa Unggul",
    location: "Tangerang, ID",
    description_en:
      "Focused on web development, full-stack systems, database design, IoT hardware-software integration, and tech community seminars.",
    description_id:
      "Berfokus pada web development, full-stack development, manajemen database, Internet of Things (IoT), serta aktif mengikuti seminar teknologi & GDG.",
    icon: "smartphone",
    color: "#10b981",
  },
  {
    id: "exp-4",
    sort_order: 4,
    period: "JUL 2021 – MEI 2024",
    role_en: "High School Diploma",
    role_id: "Pendidikan Menengah Atas",
    company: "SMAN 1 Kabupaten Tangerang",
    location: "Tangerang, ID",
    description_en:
      "Built foundational analytical skills and early programming curiosity before majoring in Informatics Engineering.",
    description_id:
      "Menyelesaikan pendidikan SMA di Kabupaten Tangerang sebelum melanjutkan studi S1 Teknik Informatika.",
    icon: "globe",
    color: "#f59e0b",
  },
];

export const DEFAULT_SKILLS: SkillItem[] = [
  { id: "sk-1", sort_order: 1, name: "PHP", category: "Language", icon_key: "php", color: "#777bb4" },
  { id: "sk-2", sort_order: 2, name: "TypeScript", category: "Language", icon_key: "typescript", color: "#3178c6" },
  { id: "sk-3", sort_order: 3, name: "JavaScript", category: "Language", icon_key: "javascript", color: "#eab308" },
  { id: "sk-4", sort_order: 4, name: "Python", category: "Language", icon_key: "python", color: "#3776ab" },
  { id: "sk-5", sort_order: 5, name: "Java", category: "Language", icon_key: "java", color: "#ea2d2e" },
  { id: "sk-6", sort_order: 6, name: "C++", category: "Language", icon_key: "cpp", color: "#00599c" },
  { id: "sk-7", sort_order: 7, name: "Next.js", category: "Frontend", icon_key: "nextjs", color: "#1a1a2e" },
  { id: "sk-8", sort_order: 8, name: "React", category: "Frontend", icon_key: "react", color: "#087ea4" },
  { id: "sk-9", sort_order: 9, name: "Tailwind CSS", category: "Frontend", icon_key: "tailwind", color: "#0284c7" },
  { id: "sk-10", sort_order: 10, name: "PostgreSQL", category: "Database", icon_key: "sql", color: "#336791" },
  { id: "sk-11", sort_order: 11, name: "Supabase", category: "Backend", icon_key: "supabase", color: "#16a34a" },
  { id: "sk-12", sort_order: 12, name: "IoT Systems", category: "Hardware", icon_key: "code", color: "#10b981" },
  { id: "sk-13", sort_order: 13, name: "GSAP", category: "Motion", icon_key: "gsap", color: "#65a30d" },
  { id: "sk-14", sort_order: 14, name: "GitHub", category: "Tools", icon_key: "github", color: "#18181b" },
  { id: "sk-15", sort_order: 15, name: "Figma", category: "Design", icon_key: "figma", color: "#f24e1e" },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    sort_order: 1,
    slug: "masjid-gading-mobile",
    title: "Masjid Gading (APK)",
    category_en: "Android Mobile & Web",
    category_id: "Aplikasi Mobile Android & Web",
    period: "2025",
    summary_en:
      "Android mobile application and digital information portal for Masjid Gading covering schedules, announcements, and community management.",
    summary_id:
      "Aplikasi Android (APK) dan sistem informasi Masjid Gading untuk pengelolaan jadwal kegiatan, pengumuman jamaah, dan database terpadu.",
    description_en:
      "Built end-to-end from mobile interface to database integration, Masjid Gading helps congregation members access prayer times, mosque announcements, and community programs directly from Android.",
    description_id:
      "Dikembangkan menyeluruh dari antarmuka mobile hingga integrasi database, Aplikasi Mobile Masjid Gading memudahkan jamaah memantau jadwal ibadah, informasi kas/kegiatan, dan pengumuman masjid.",
    icon_url: "",
    screenshots: [],
    tech_stack: ["Android APK", "PHP", "Database", "UI/UX"],
    features_en: [
      "Android APK interface connected to centralized backend database",
      "Mosque schedule, activity updates, and community announcements",
      "Clean, accessible mobile layout for daily congregation use",
    ],
    features_id: [
      "Antarmuka Android APK yang terhubung ke database terpusat",
      "Manajemen jadwal kegiatan, pengumuman, dan informasi masjid",
      "Desain mobile bersih dan mudah digunakan oleh jamaah",
    ],
    metrics: [
      { label_en: "Platform", label_id: "Platform", value: "Android" },
      { label_en: "Architecture", label_id: "Arsitektur", value: "End-to-End" },
    ],
    links: {
      github: "https://github.com/fadhilafiqbadruzzaman/MasjidGading",
    },
    accent_color: "#10b981",
    featured: true,
  },
  {
    id: "proj-2",
    sort_order: 2,
    slug: "motocare",
    title: "MotoCare",
    category_en: "Web Platform · PHP",
    category_id: "Platform Web · PHP",
    period: "2026",
    summary_en:
      "Web-based motorcycle workshop management platform with service booking, mileage reminders, spare-part inventory, loyalty points, and digital invoices.",
    summary_id:
      "Platform manajemen bengkel motor berbasis web dengan booking servis, pengingat kilometer, manajemen sparepart, loyalty point, dan invoice digital.",
    description_en:
      "MotoCare is a web-based motorcycle workshop management platform helping vehicle owners and workshop teams handle digital maintenance workflows—covering online service booking, kilometer-based reminders, service history, spare-part stock, loyalty points, digital invoicing, and an integrated operational dashboard.",
    description_id:
      "MotoCare adalah platform manajemen bengkel motor berbasis web yang membantu pemilik kendaraan dan pengelola bengkel menangani perawatan secara digital—mencakup booking servis online, pengingat servis berdasarkan kilometer, riwayat servis, stok sparepart, loyalty point, invoice digital, dan dashboard operasional terintegrasi.",
    icon_url: "",
    screenshots: [],
    tech_stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    features_en: [
      "Online service booking & kilometer-based maintenance reminders",
      "Spare-part inventory tracking & digital invoice generation",
      "Customer loyalty points & integrated workshop operations dashboard",
    ],
    features_id: [
      "Booking servis online & pengingat perawatan berbasis kilometer",
      "Manajemen stok sparepart & pembuatan invoice digital otomatis",
      "Sistem loyalty point pelanggan & dashboard operasional bengkel",
    ],
    metrics: [
      { label_en: "Primary Stack", label_id: "Stack Utama", value: "PHP" },
      { label_en: "Core Modules", label_id: "Modul Utama", value: "7+" },
    ],
    links: {
      github: "https://github.com/fadhilafiqbadruzzaman/motocare",
    },
    accent_color: "#9e1b1b",
    featured: true,
  },
  {
    id: "proj-3",
    sort_order: 3,
    slug: "website-apotek-gading",
    title: "Website Apotek Gading",
    category_en: "Web Application · PHP",
    category_id: "Website Apotek · PHP",
    period: "2025",
    summary_en:
      "Pharmacy management & medicine catalog website built from frontend UI to relational database.",
    summary_id:
      "Website Apotek Gading untuk pengelolaan katalog obat, stok farmasi, dan transaksi berbasis database relasional.",
    description_en:
      "Full-stack pharmacy web application managing medicine catalog, stock levels, categories, and operational records cleanly.",
    description_id:
      "Aplikasi web apotek full-stack yang mengelola katalog obat, stok, kategori, serta pencatatan data operasional secara terstruktur.",
    icon_url: "",
    screenshots: [],
    tech_stack: ["PHP", "Database", "HTML", "CSS"],
    features_en: [
      "Medicine catalog & stock management dashboard",
      "Structured relational database queries",
      "Responsive web UI for desktop and mobile",
    ],
    features_id: [
      "Katalog obat & dashboard manajemen stok",
      "Query database relasional yang terstruktur",
      "Tampilan web responsif untuk laptop dan HP",
    ],
    metrics: [{ label_en: "Stack", label_id: "Teknologi", value: "PHP & SQL" }],
    links: {
      github: "https://github.com/fadhilafiqbadruzzaman/apotekgading",
    },
    accent_color: "#3b82f6",
    featured: true,
  },
  {
    id: "proj-4",
    sort_order: 4,
    slug: "bookmark-komik",
    title: "BookmarkKomik",
    category_en: "Desktop App · JavaFX",
    category_id: "Aplikasi Desktop · JavaFX",
    period: "2025",
    summary_en:
      "Desktop comic bookmark manager for both physical and online collections built with JavaFX and PostgreSQL.",
    summary_id:
      "Aplikasi desktop manajemen bookmark komik fisik maupun online yang dibangun menggunakan JavaFX dan PostgreSQL.",
    description_en:
      "BookmarkKomik organizes physical and online comic reading progress using JavaFX for the desktop GUI and PostgreSQL for persistent storage.",
    description_id:
      "BookmarkKomik mencatat progres baca komik fisik maupun online menggunakan JavaFX untuk antarmuka desktop dan PostgreSQL untuk penyimpanan data.",
    icon_url: "",
    screenshots: [],
    tech_stack: ["Java", "JavaFX", "PostgreSQL", "OOP"],
    features_en: [
      "Unified catalog for physical volumes and online chapters",
      "PostgreSQL persistent bookmarking",
    ],
    features_id: [
      "Katalog terpadu untuk komik fisik maupun chapter online",
      "Penyimpanan bookmark persisten dengan PostgreSQL",
    ],
    metrics: [
      { label_en: "Language", label_id: "Bahasa", value: "Java" },
      { label_en: "Database", label_id: "Database", value: "PostgreSQL" },
    ],
    links: {
      github: "https://github.com/fadhilafiqbadruzzaman/BookmarkKomik",
    },
    accent_color: "#8b5cf6",
    featured: true,
  },
  {
    id: "proj-5",
    sort_order: 5,
    slug: "bot-telegram-magang",
    title: "Bot Telegram Magang",
    category_en: "Automation · Python",
    category_id: "Otomasi · Python",
    period: "2026",
    summary_en:
      "Python-powered Telegram bot built to streamline internship reporting, reminders, and team updates.",
    summary_id:
      "Bot Telegram berbasis Python untuk mempermudah pelaporan magang, pengingat jadwal, dan pembaruan tim.",
    description_en:
      "A practical Python Telegram bot automating daily internship check-ins and structured log submissions inside Telegram.",
    description_id:
      "Bot Telegram praktis berbasis Python yang mengotomasi pencatatan laporan harian magang langsung di Telegram.",
    icon_url: "",
    screenshots: [],
    tech_stack: ["Python", "Telegram API", "Automation"],
    features_en: ["Interactive Telegram commands", "Automated daily summaries"],
    features_id: ["Perintah Telegram interaktif", "Ringkasan laporan harian otomatis"],
    metrics: [{ label_en: "Language", label_id: "Bahasa", value: "Python" }],
    links: {
      github: "https://github.com/fadhilafiqbadruzzaman/Bot-Telegram-Magang",
    },
    accent_color: "#f59e0b",
    featured: true,
  },
  {
    id: "proj-6",
    sort_order: 6,
    slug: "ai-peforma-siswa",
    title: "AI Peforma Siswa",
    category_en: "AI & Analytics",
    category_id: "AI & Analitik",
    period: "2026",
    summary_en:
      "AI-assisted student performance tracking and evaluation project designed to surface academic insights.",
    summary_id:
      "Proyek evaluasi dan analisis performa siswa berbasis AI untuk memetakan capaian akademik.",
    description_en:
      "Experimental AI & analytics project focused on evaluating student learning metrics.",
    description_id:
      "Proyek AI dan analitik yang berfokus pada evaluasi metrik belajar siswa.",
    icon_url: "",
    screenshots: [],
    tech_stack: ["Python", "AI / ML"],
    features_en: ["Academic metric evaluation"],
    features_id: ["Evaluasi indikator akademik"],
    metrics: [{ label_en: "Domain", label_id: "Domain", value: "EdTech AI" }],
    links: {
      github: "https://github.com/fadhilafiqbadruzzaman/AI-Peforma-Siswa",
    },
    accent_color: "#ec4899",
    featured: false,
  },
  {
    id: "proj-7",
    sort_order: 7,
    slug: "landing-pages-coffee-alat-berat",
    title: "Landing Page Coffee & Alat Berat",
    category_en: "Web & UI/UX",
    category_id: "Web & Desain UI/UX",
    period: "2025",
    summary_en:
      "Responsive commercial landing pages crafted for a coffee brand and a heavy equipment company.",
    summary_id:
      "Landing page bisnis responsif untuk brand kopi dan perusahaan alat berat dengan fokus konversi & UI/UX.",
    description_en:
      "Designed and built responsive company profile and brand landing pages tailored for both desktop and mobile visitors.",
    description_id:
      "Merancang dan membangun landing page profil perusahaan alat berat serta brand coffee yang responsif di desktop maupun HP.",
    icon_url: "",
    screenshots: [],
    tech_stack: ["TypeScript", "HTML", "CSS", "UI/UX"],
    features_en: ["Responsive layout across mobile & laptop", "Clean product showcase"],
    features_id: ["Tampilan responsif HP & laptop", "Etalase produk & profil perusahaan"],
    metrics: [{ label_en: "Projects", label_id: "Proyek", value: "2 Sites" }],
    links: {
      github: "https://github.com/fadhilafiqbadruzzaman",
    },
    accent_color: "#0ea5e9",
    featured: false,
  },
];

export const DEFAULT_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    sort_order: 1,
    title_en: "1st Place — Project Festival PAS (SE, OOP, Database)",
    title_id: "Juara 1 Project Festival PAS (RPL, PBO, Basis Data)",
    issuer: "Universitas Esa Unggul",
    date_label: "JAN 2026",
    description_en:
      "First place winner in Software Engineering, Object-Oriented Programming, and Database Systems.",
    description_id:
      "Meraih peringkat Juara 1 untuk mata kuliah RPL, PBO, dan Basis Data di Universitas Esa Unggul.",
    icon: "trophy",
    color: "#f59e0b",
    has_particles: true,
  },
  {
    id: "ach-2",
    sort_order: 2,
    title_en: "Beyond Bitcoin — Blockchain Webinar",
    title_id: "Beyond Bitcoin — Webinar Blockchain",
    issuer: "Sertifikasi & Kegiatan Teknologi",
    date_label: "2025",
    description_en: "Completed blockchain & decentralized technology webinar session.",
    description_id: "Mengikuti webinar mendalam mengenai teknologi blockchain dan arsitektur terdesentralisasi.",
    icon: "lightbulb",
    color: "#3b82f6",
    has_particles: false,
  },
  {
    id: "ach-3",
    sort_order: 3,
    title_en: "Code Summit — Technology Seminar",
    title_id: "Code Summit — Seminar Teknologi",
    issuer: "Tech Conference",
    date_label: "2025",
    description_en: "Participated in software engineering & modern web architecture talks.",
    description_id: "Berpartisipasi dalam seminar pengembangan perangkat lunak dan arsitektur web modern.",
    icon: "rocket",
    color: "#10b981",
    has_particles: false,
  },
  {
    id: "ach-4",
    sort_order: 4,
    title_en: "Google Developer Groups (GDG)",
    title_id: "Google Developer Groups — Komunitas Teknologi",
    issuer: "GDG Community Event",
    date_label: "2025",
    description_en: "Active participant in Google Developer Groups community sessions.",
    description_id: "Aktif mengikuti acara komunitas pengembang Google Developer Groups.",
    icon: "medal",
    color: "#a855f7",
    has_particles: false,
  },
  {
    id: "ach-5",
    sort_order: 5,
    title_en: "17+ Public Repositories Shipped on GitHub",
    title_id: "17+ Repositori Publik Dirilis di GitHub",
    issuer: "GitHub · @fadhilafiqbadruzzaman",
    date_label: "2024 – 2026",
    description_en: "Multi-language projects across PHP, TypeScript, Python, Java, and C++.",
    description_id: "Proyek lintas bahasa mulai dari PHP, TypeScript, Python, Java, hingga C++.",
    icon: "award",
    color: "#9e1b1b",
    has_particles: false,
  },
];

export const DEFAULT_STICKERS: StickerItem[] = [
  {
    id: "st-1",
    sort_order: 1,
    label: "TypeScript",
    kind: "badge",
    image_url: "",
    quote_text: "⚡ TypeScript",
    x_percent: 10,
    y_percent: 18,
    rotation: -8,
  },
  {
    id: "st-2",
    sort_order: 2,
    label: "IoT",
    kind: "badge",
    image_url: "",
    quote_text: "📡 IoT Builder",
    x_percent: 38,
    y_percent: 14,
    rotation: 5,
  },
  {
    id: "st-3",
    sort_order: 3,
    label: "Quote",
    kind: "quote",
    image_url: "",
    quote_text: "UI to Database.",
    x_percent: 58,
    y_percent: 20,
    rotation: -4,
  },
  {
    id: "st-4",
    sort_order: 4,
    label: "Badminton",
    kind: "badge",
    image_url: "",
    quote_text: "🏸 Bulu Tangkis",
    x_percent: 18,
    y_percent: 58,
    rotation: 7,
  },
  {
    id: "st-5",
    sort_order: 5,
    label: "Traveling",
    kind: "badge",
    image_url: "",
    quote_text: "✈️ Traveling",
    x_percent: 46,
    y_percent: 62,
    rotation: -6,
  },
  {
    id: "st-6",
    sort_order: 6,
    label: "Tangerang",
    kind: "badge",
    image_url: "",
    quote_text: "📍 Tangerang, ID",
    x_percent: 56,
    y_percent: 46,
    rotation: 8,
  },
];

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "membangun-motocare-sistem-bengkel-digital",
    title_en: "Building MotoCare: Designing a Digital Workshop Platform with PHP",
    title_id: "Membangun MotoCare: Merancang Platform Bengkel Motor Digital",
    excerpt_en:
      "Architecture notes behind service booking, mileage reminders, spare-part stock, and digital invoicing.",
    excerpt_id:
      "Catatan arsitektur di balik fitur booking servis, pengingat kilometer, stok sparepart, dan invoice digital.",
    content_en:
      "MotoCare started from a real-world need: helping motorcycle owners track periodic service intervals by mileage while giving workshops an integrated operational dashboard.",
    content_id:
      "MotoCare lahir dari kebutuhan nyata: membantu pemilik motor memantau jadwal servis berkala berdasarkan kilometer sekaligus memberi bengkel dashboard operasional yang terintegrasi.",
    cover_url: "",
    tags: ["PHP", "Database", "MotoCare"],
    featured: true,
    published: true,
    published_at: "2026-03-18T10:00:00Z",
    reading_minutes: 5,
  },
  {
    id: "blog-2",
    slug: "juara-1-project-festival-rpl-pbo-basis-data",
    title_en: "Lessons from Winning 1st Place at Project Festival (SE, OOP, Database)",
    title_id: "Catatan Meraih Juara 1 Project Festival (RPL, PBO & Basis Data)",
    excerpt_en:
      "How combining clean OOP modeling, normalized databases, and usable UI delivered a winning project.",
    excerpt_id:
      "Bagaimana memadukan desain PBO, basis data ternormalisasi, dan tampilan yang rapi di Project Festival Universitas Esa Unggul.",
    content_en:
      "Working end-to-end from UI design down to relational database normalization made testing and demonstration seamless.",
    content_id:
      "Mengerjakan sistem secara menyeluruh dari desain tampilan sampai normalisasi basis data membuat aplikasi stabil dan mudah didemokan.",
    cover_url: "",
    tags: ["RPL", "PBO", "Database"],
    featured: false,
    published: true,
    published_at: "2026-01-28T10:00:00Z",
    reading_minutes: 4,
  },
  {
    id: "blog-3",
    slug: "javafx-dan-postgresql-di-bookmark-komik",
    title_en: "Pairing JavaFX & PostgreSQL in BookmarkKomik",
    title_id: "Memadukan JavaFX & PostgreSQL di Aplikasi BookmarkKomik",
    excerpt_en:
      "Lessons learned structuring desktop UI state and relational database queries in Java.",
    excerpt_id:
      "Pelajaran menyusun state antarmuka desktop JavaFX dan query relasional PostgreSQL.",
    content_en:
      "Combining JavaFX views with clean DAO layers backed by PostgreSQL makes desktop collection management fast and predictable.",
    content_id:
      "Menggabungkan tampilan JavaFX dengan lapisan DAO yang bersih di atas PostgreSQL membuat manajemen koleksi komik menjadi cepat dan terstruktur.",
    cover_url: "",
    tags: ["Java", "JavaFX", "PostgreSQL"],
    featured: false,
    published: true,
    published_at: "2025-11-15T10:00:00Z",
    reading_minutes: 4,
  },
];

export const DEFAULT_BOARD_PINS: BoardPin[] = [
  {
    id: "pin-1",
    author_name: "Fadhil Afiq",
    author_handle: "@fadhilafiqbadruzzaman",
    avatar_url: "",
    drawing_url: "",
    note: "Halo! Silakan corat-coret & tinggalkan jejak di Visitor Wall ini.",
    color: "#9e1b1b",
    created_at: "2026-04-01T08:00:00Z",
  },
  {
    id: "pin-2",
    author_name: "Rafi K.",
    author_handle: "@rafikode",
    avatar_url: "",
    drawing_url: "",
    note: "Selamat atas Juara 1 Project Festival & keren portofolionya!",
    color: "#3b82f6",
    created_at: "2026-04-02T12:30:00Z",
  },
];
