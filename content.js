// All site content lives here. Edit this file, commit, and the site updates.
// Every text has two versions: mn (Mongolian) and en (English).
const SITE = {
  github: "https://github.com/shikitowa0217",

  // Extra contact links. Anything added here is public.
  // Example: { label: "LinkedIn", url: "https://www.linkedin.com/in/..." }
  links: [],

  text: {
    "title": { mn: "Вэб систем, 3D интерфэйс хөгжүүлдэг software engineer", en: "Software engineer building web systems and 3D interfaces" },
    "intro": { mn: "Чирж эргүүлээрэй. Дээр нь дарвал сакура хийсэнэ.", en: "Drag to spin it. Tap to shake the cherry trees." },
    "projects": { mn: "Төслүүд", en: "Projects" },
    "tools": { mn: "Технологи", en: "Tools" },
    "about": { mn: "Миний тухай", en: "About me" },
    "contact": { mn: "Холбогдох", en: "Contact" },
    "contact.text": { mn: "Код, шинэ төслүүд минь GitHub дээр бий.", en: "My code and newer projects are on GitHub." },
    "live": { mn: "Сайтыг үзэх", en: "Visit site" },
    "code": { mn: "Код", en: "Code" },
  },

  // color: the panel. ink: text on it, "#fff" or a dark colour, whichever reads better.
  // image: a screenshot about 1200 px wide. cutout: true for a picture with a transparent background.
  // Without an image, `commands` is shown as a terminal.
  projects: [
    {
      name: "Cosplay X-Mas with Tsakhirmaa",
      color: "#1459d9",
      ink: "#fff",
      image: "img/xmas-tall.webp",
      text: {
        mn: "2027 оны 1 сарын 17-ны косплей өдөрлөгийн сайт. Тасалбар захиалга, QPay төлбөр, косплей тэмцээний бүртгэл, зохион байгуулагчдын админ хэсэгтэй.",
        en: "Site for a cosplay event on 17 January 2027, with ticket orders, QPay payments, contest registration and an admin area for the organisers.",
      },
      tags: ["TypeScript", "Next.js", "React", "Python", "Django", "PostgreSQL", "Docker", "nginx"],
      live: "https://tsahirmaa-haru.com/xmas2026",
      code: "https://github.com/shikitowa0217/tsakhirmaa-xmas2026",
    },
    {
      name: "Tsakhirmaa Cup: One Piece Card Game",
      color: "#f4bd3a",
      ink: "#1d1405",
      image: "img/optcg-tall.webp",
      text: {
        mn: "Картын тоглоомын тэмцээний бүртгэлийн сайт. Өөрийн гэсэн дизайнтай ч backend, нэвтрэлт нь өдөрлөгийн сайттай нэг.",
        en: "Registration site for a card game tournament. It has its own design but shares one backend and sign-in with the event site.",
      },
      tags: ["TypeScript", "Next.js", "React", "Python", "Django", "PostgreSQL"],
      live: "https://tsahirmaa-haru.com/optcg",
      code: "https://github.com/shikitowa0217/tsakhirmaa-xmas2026/tree/HEAD/optcg",
    },
    {
      name: "Office",
      color: "#a9dd7c",
      ink: "#14240a",
      image: "img/island.webp",
      house: true, // shows the live 3D house; the image is used where 3D is not available
      text: {
        mn: "AI bot-уудын ажлын төлөвийг хоёр давхар 3D байшин дотор шууд харуулна. Ажил эхлэхэд bot шатаар өгсөж, ширээндээ сууна.",
        en: "Shows what AI bots are doing, live, inside a two-storey 3D house. When work starts, the bot climbs the stairs and sits down at the desk.",
      },
      tags: ["TypeScript", "Three.js", "Vite", "Cloudflare Workers"],
      code: "https://github.com/shikitowa0217/Office",
    },
    {
      name: "Arch + Hyprland setup",
      color: "#3a3d46",
      ink: "#fff",
      commands: ["./setup end4_dots", "./setup hyprland", "./setup sddm", "./setup cursor", "./setup kitty"],
      text: {
        mn: "Arch Linux дээрх Hyprland орчныг скриптээр суулгадаг тохиргоо. Дэлгэц, нэвтрэх хэсэг, курсор, терминалаас хэрэгтэйгээ сонгоод суулгана.",
        en: "Scripts that set up a Hyprland desktop on Arch Linux. Pick the parts you want: window manager, login screen, cursor or terminal.",
      },
      tags: ["Arch", "Hyprland", "Bash", "Lua"],
      code: "https://github.com/shikitowa0217/arch-hyprland-end4-ado",
    },
  ],

  tools: [
    { name: { mn: "Вэб", en: "Web" }, items: ["TypeScript", "Next.js", "React", "Three.js", "Vite"] },
    { name: { mn: "Backend", en: "Backend" }, items: ["Python", "Django", "PostgreSQL"] },
    { name: { mn: "Deploy", en: "Deployment" }, items: ["Docker", "nginx", "Cloudflare Workers"] },
    { name: { mn: "Linux", en: "Linux" }, items: ["Arch", "Hyprland", "Bash", "Lua"] },
  ],

  about: {
    // While sample is true, the About section is hidden. Set it to false once the text is your own.
    sample: true,
    text: {
      mn: [
        "Монголын software engineer. Санаанаас эхлээд хүмүүсийн бодитоор ашигладаг сайт болтол нь хөгжүүлэх дуртай.",
        "Энд ажлын туршлага, сурсан сургууль, одоо сонирхож байгаа зүйлээ 2–3 өгүүлбэрээр бичнэ.",
      ],
      en: [
        "A software engineer from Mongolia who likes taking an idea all the way to a site people really use.",
        "Two or three sentences on work experience, education and current interests go here.",
      ],
    },
  },
};
