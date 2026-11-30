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

المشروع منشور على Vercel. ملف `vercel.json` فيه rewrite بيرجّع `index.html` لأي رابط، لحتى الروابط المباشرة متل `/recipes/3` تشتغل.
