# Portfolio

Тоглоомын цэс маягийн портфолио. GitHub Pages дээр ажиллах статик сайт. Build хийх шаардлагагүй.

- `content.js`: бүх текст, төсөл, холбоос (mn/en). Ихэнхдээ зөвхөн үүнийг засна.
- `img/`: зургууд. Төслийн зураг 1200px орчим өргөнтэй байхад хангалттай.
- `style.css`, `main.js`, `index.html`: загвар, бүтэц.
- `scene.js`: 3D лого, дэвсгэр. `vendor/` дотор түүнд хэрэгтэй three.js байгаа.

Компьютер дээрээ үзэхдээ `index.html`-ийг browser-оор нээнэ:

```powershell
Start-Process .\index.html   # opens the site in the default browser
```

## Засварлах

- `content.js`-ийг зассан бол өөр юм хийх шаардлагагүй, browser үргэлж шинийг нь татна.
- `style.css`, `main.js` эсвэл `scene.js`-ийг зассан бол `index.html` доторх `?v=4` гэсэн тоог нэмэгдүүлнэ (`?v=5` гэх мэт). Тэгэхгүй бол browser хуучин файлаа 10 минут орчим ашиглана.
