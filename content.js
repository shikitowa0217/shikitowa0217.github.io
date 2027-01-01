// All site content lives here. Edit this file, commit, and the site updates.
// Every text has two versions: mn (Mongolian) and en (English).
const SITE = {
  github: "https://github.com/shikitowa0217",

  // Extra contact links. Anything added here is public.
  // Example: { label: "LinkedIn", url: "https://www.linkedin.com/in/..." }
  links: [],

  text: {
    "nav.projects": { mn: "Төслүүд", en: "Projects" },
    "nav.tools": { mn: "Технологи", en: "Tools" },
    "nav.about": { mn: "Миний тухай", en: "About" },
    "hero.title": { mn: "Сайн уу, би Shiki", en: "Hi, I'm Shiki" },
    "hero.text": {
      mn: "Software engineer. Вэб систем, 3D интерфэйс хөгжүүлж, Linux орчноо өөрийнхөөрөө тохируулдаг.",
      en: "Software engineer. I build web systems and 3D interfaces, and shape my own Linux desktop.",
    },
    "hero.cta": { mn: "Төслүүдийг үзэх", en: "See projects" },
    "hero.alt": { mn: "Office төслийн 3D байшин, сакура модод", en: "The 3D house from the Office project, with cherry trees" },
    "projects.title": { mn: "Төслүүд", en: "Projects" },
    "tools.title": { mn: "Эдгээр төсөлд ашигласан технологи", en: "What these projects are built with" },
    "about.title": { mn: "Миний тухай", en: "About me" },
    "contact.title": { mn: "Холбогдох", en: "Get in touch" },
    "contact.text": { mn: "Код, шинэ төслүүд минь GitHub дээр бий.", en: "My code and newer projects are on GitHub." },
    "live": { mn: "Сайтыг үзэх", en: "Visit site" },
    "code": { mn: "Код", en: "Code" },
  },

  // image: a file in img/ (about 1200 px wide). Without one, `commands` is shown instead.
  projects: [
    {
      name: "Cosplay X-Mas with Tsakhirmaa",
      image: "img/xmas.webp",
      text: {
        mn: "2027 оны 1 сарын 17-ны косплей өдөрлөгийн сайт. Тасалбар захиалга, QPay төлбөр, косплей тэмцээний бүртгэл, зохион байгуулагчдын админ хэсэгтэй.",
        en: "Site for a cosplay event on 17 January 2027, with ticket orders, QPay payments, contest registration and an admin area for the organisers.",
      },
      tags: ["Next.js", "Django REST Framework", "PostgreSQL", "Docker"],
      live: "https://tsahirmaa-haru.com/xmas2026",
      code: "https://github.com/shikitowa0217/tsakhirmaa-xmas2026",
    },
    {
      name: "Tsakhirmaa Cup: One Piece Card Game",
      image: "img/optcg.webp",
      text: {
        mn: "Картын тоглоомын тэмцээний бүртгэлийн сайт. Өөрийн гэсэн дизайнтай ч backend, нэвтрэлт нь өдөрлөгийн сайттай нэг.",
        en: "Registration site for a card game tournament. It has its own design but shares one backend and sign-in with the event site.",
      },
      tags: ["Next.js", "TypeScript", "Django"],
      live: "https://tsahirmaa-haru.com/optcg",
      code: "https://github.com/shikitowa0217/tsakhirmaa-xmas2026/tree/HEAD/optcg",
    },
    {
      name: "Office",
      image: "img/office.webp",
      text: {
        mn: "AI bot-уудын ажлын төлөвийг хоёр давхар 3D байшин дотор шууд харуулна. Ажил эхлэхэд bot шатаар өгсөж, ширээндээ сууна.",
        en: "Shows what AI bots are doing, live, inside a two-storey 3D house. When work starts, the bot climbs the stairs and sits down at the desk.",
      },
      tags: ["Three.js", "TypeScript", "Cloudflare Workers", "Durable Objects"],
      code: "https://github.com/shikitowa0217/Office",
    },
    {
      name: "Arch + Hyprland setup",
      commands: ["./setup end4_dots", "./setup hyprland", "./setup sddm", "./setup cursor", "./setup kitty"],
      text: {
        mn: "Arch Linux дээрх Hyprland орчныг скриптээр суулгадаг тохиргоо. Дэлгэц, нэвтрэх хэсэг, курсор, терминалаас хэрэгтэйгээ сонгоод суулгана.",
        en: "Scripts that set up a Hyprland desktop on Arch Linux. Pick the parts you want: window manager, login screen, cursor or terminal.",
      },
      tags: ["Bash", "Lua", "Hyprland"],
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
