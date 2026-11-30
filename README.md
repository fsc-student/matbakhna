# مطبخنا (Matbakhna)

تطبيق وصفات مبني بالـReact: بحث، وأصناف، وصفحة لكل وصفة، ومفضّلة، وسلة مشتريات، وform لوصفاتكم، وبلغتين (عربي وإنجليزي).

**مشروع تعليمي.** الوصفات والبيانات للتجربة فقط.

## كيف تشغّلوه

```bash
npm install
npm run dev
```

## الأوامر

| الأمر | شو بيعمل |
|---|---|
| `npm run dev` | بيشغّل سيرفر التطوير |
| `npm run lint` | بيفحص الكود |
| `npm run build` | بيجهّز نسخة الـproduction بمجلد `dist` |
| `npm run preview` | بيعرض نسخة الـproduction على جهازكم |

## التقنيات

- React + TypeScript + Vite
- React Router (الصفحات، والبحث بالرابط)
- TanStack Query (بيانات الوصفات)
- Zustand مع persist (المفضّلة والسلة ووصفاتي)
- React Hook Form + Zod (form الوصفة الجديدة)
- Tailwind CSS + components بأسلوب shadcn/ui
- i18next (عربي وإنجليزي، مع الاتجاه)
- صفحات lazy (السلة والوصفة الجديدة)

## البيانات

ما في backend لسا: الوصفات بملف `public/data/recipes.json`، وكل الصفحات بتطلبها من دوال `src/api.ts` بس.

## النشر

المشروع منشور على GitHub Pages: https://fsc-student.github.io/matbakhna/

- `base: '/matbakhna/'` بملف `vite.config.ts`، لأنو الموقع بمجلد باسم المستودع.
- ملف `.github/workflows/deploy.yml` بيعمل `npm ci` و `npm run build` مع كل push على `main`، وبينشر مجلد `dist`.
- بعد الـbuild، الـworkflow بينسخ `index.html` لملف `404.html`، لحتى الروابط المباشرة متل `/matbakhna/recipes/3` تشتغل.
