// All site content lives here. Edit this file, commit, and the site updates.
// Every text has two versions: mn (Mongolian) and en (English).
const SITE = {
  github: "https://github.com/shikitowa0217",

  // Extra contact links. Anything added here is public.
  // Example: { label: "LinkedIn", url: "https://www.linkedin.com/in/..." }
  links: [],

  text: {
    "hero.title": { mn: "Сайн уу, би Shiki", en: "Hi, I'm Shiki" },
    "hero.text": {
      mn: "Software engineer. Вэб систем, 3D интерфэйс хөгжүүлж, Linux орчноо өөрийнхөөрөө тохируулдаг.",
      en: "Software engineer. I build web systems and 3D interfaces, and shape my own Linux desktop.",
    },
    "hero.alt": { mn: "Сакура модтой арал дээрх 3D байшин", en: "A 3D house on a floating island with cherry trees" },
    "projects.title": { mn: "Төслүүд", en: "Projects" },
    "projects.sub": { mn: "Карт сонгоод дэлгэрэнгүйг үзээрэй", en: "Pick a card to see the details" },
    "tools.title": { mn: "Технологи", en: "Tools" },
    "tools.sub": { mn: "Юуг юугаар хийснийг үзээрэй", en: "See what each project is built with" },
    "tools.used": { mn: "Ашигласан төслүүд", en: "Used in" },
    "contact.title": { mn: "Холбогдох", en: "Contact" },
    "contact.sub": { mn: "Код, шинэ төслүүд GitHub дээр бий", en: "Code and newer projects on GitHub" },
    "contact.text": { mn: "Код, шинэ төслүүд минь GitHub дээр бий.", en: "My code and newer projects are on GitHub." },
    "about.title": { mn: "Миний тухай", en: "About me" },
    "back": { mn: "Буцах", en: "Back" },
    "sound": { mn: "Дуу", en: "Sound" },
    "menu": { mn: "Үндсэн цэс", en: "Main menu" },
    "keys": { mn: "Сумаар сонгоно, Enter дарж орно, Esc дарж буцна", en: "Arrows to choose, Enter to open, Esc to go back" },
    "live": { mn: "Сайтыг үзэх", en: "Visit site" },
    "code": { mn: "Код", en: "Code" },
  },

  // id: used in the address (#office). short: the name on the card. kind: web, three or linux (card colour).
  // card: a 3:4 picture (600x800), image: a wide one (about 1200 px). Without them, `commands` is shown instead.
  // tags: every name here that is also in `tools` below links the project to that tool.
  projects: [
    {
      id: "xmas",
      kind: "web",
      name: "Cosplay X-Mas with Tsakhirmaa",
      short: "Cosplay X-Mas",
      card: "img/card-xmas.webp",
      image: "img/xmas.webp",
      text: {
        mn: "2027 оны 1 сарын 17-ны косплей өдөрлөгийн сайт. Тасалбар захиалга, QPay төлбөр, косплей тэмцээний бүртгэл, зохион байгуулагчдын админ хэсэгтэй.",
        en: "Site for a cosplay event on 17 January 2027, with ticket orders, QPay payments, contest registration and an admin area for the organisers.",
      },
      tags: ["TypeScript", "Next.js", "React", "Python", "Django", "PostgreSQL", "Docker", "nginx"],
      live: "https://tsahirmaa-haru.com/xmas2026",
      code: "https://github.com/shikitowa0217/tsakhirmaa-xmas2026",
    },
    {
      id: "optcg",
      kind: "web",
      name: "Tsakhirmaa Cup: One Piece Card Game",
      short: "Tsakhirmaa Cup",
      card: "img/card-optcg.webp",
      image: "img/optcg.webp",
      text: {
        mn: "Картын тоглоомын тэмцээний бүртгэлийн сайт. Өөрийн гэсэн дизайнтай ч backend, нэвтрэлт нь өдөрлөгийн сайттай нэг.",
        en: "Registration site for a card game tournament. It has its own design but shares one backend and sign-in with the event site.",
      },
      tags: ["TypeScript", "Next.js", "React", "Python", "Django", "PostgreSQL"],
      live: "https://tsahirmaa-haru.com/optcg",
      code: "https://github.com/shikitowa0217/tsakhirmaa-xmas2026/tree/HEAD/optcg",
    },
    {
      id: "office",
      kind: "three",
      name: "Office",
      short: "Office",
      card: "img/card-office.webp",
      image: "img/office.webp",
      text: {
        mn: "AI bot-уудын ажлын төлөвийг хоёр давхар 3D байшин дотор шууд харуулна. Ажил эхлэхэд bot шатаар өгсөж, ширээндээ сууна.",
        en: "Shows what AI bots are doing, live, inside a two-storey 3D house. When work starts, the bot climbs the stairs and sits down at the desk.",
      },
      tags: ["TypeScript", "Three.js", "Vite", "Cloudflare Workers"],
      code: "https://github.com/shikitowa0217/Office",
    },
    {
      id: "hyprland",
      kind: "linux",
      name: "Arch + Hyprland setup",
      short: "Hyprland",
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
