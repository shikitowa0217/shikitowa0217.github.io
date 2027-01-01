# Portfolio

GitHub Pages дээр ажиллах статик сайт. Build хийх шаардлагагүй.

- `content.js`: бүх текст, төсөл, өнгө, холбоос (mn/en). Ихэнхдээ зөвхөн үүнийг засна.
- `img/`: зургууд. Төслийн зураг 1200px орчим өргөнтэй байхад хангалттай.
- `style.css`, `main.js`, `index.html`: загвар, бүтэц.
- `house.js`: Office төслийн 3D байшингийн бэлэн bundle, гараар засахгүй.

Компьютер дээрээ үзэхдээ:

```powershell
Start-Process .\index.html   # opens the site in the default browser
```

## Засварлах

- `content.js`-ийг зассан бол өөр юм хийх шаардлагагүй, browser үргэлж шинийг нь татна.
- «Миний тухай» хэсгийг гаргахдаа `content.js` доторх `about` текстээ бичээд `sample: false` болгоно.
- `style.css`, `main.js`, `house.js`-ийн аль нэгийг зассан бол `index.html` доторх `?v=6` гэсэн тоог нэмэгдүүлнэ. Тэгэхгүй бол browser хуучин файлаа 10 минут орчим ашиглана.
