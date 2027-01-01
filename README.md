# Portfolio

GitHub Pages дээр ажиллах статик сайт. Build хийх шаардлагагүй.

- `content.js`: бүх текст, төсөл, өнгө, холбоос (mn/en). Ихэнхдээ зөвхөн үүнийг засна.
- `img/`: зургууд. Төслийн зураг 1200px орчим өргөнтэй байхад хангалттай.
- `style.css`, `main.js`, `index.html`: загвар, бүтэц.

Компьютер дээрээ үзэхдээ:

```powershell
Start-Process .\index.html   # opens the site in the default browser
```

## Засварлах

- `content.js`-ийг зассан бол өөр юм хийх шаардлагагүй, browser үргэлж шинийг нь татна.
- «Миний тухай» хэсгийг гаргахдаа `content.js` доторх `about` текстээ бичээд `sample: false` болгоно.
- `style.css` эсвэл `main.js`-ийг зассан бол `index.html` доторх `?v=5` гэсэн тоог нэмэгдүүлнэ. Тэгэхгүй бол browser хуучин файлаа 10 минут орчим ашиглана.
