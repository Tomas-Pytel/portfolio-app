# Portfólio – Tomáš Pytel

Osobné portfólio: <https://tomas-pytel.github.io/portfolio-app/>

React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui, Framer Motion a React Router.

## Príkazy

| Príkaz              | Popis                             |
| ------------------- | --------------------------------- |
| `npm install`       | inštalácia závislostí             |
| `npm run dev`       | vývojový server                   |
| `npm run build`     | produkčný build do `dist`         |
| `npm run preview`   | náhľad buildu                     |
| `npm run lint`      | ESLint                            |
| `npm run typecheck` | kontrola typov                    |
| `npm run deploy`    | build a nasadenie na GitHub Pages |

## Kde čo upraviť

- **Projekty:** `src/pages/projects.tsx` (všetky) a `src/components/projects-hero.tsx` (úvodná stránka), obrázky v `public/`
- **Pracovná a študijná cesta:** `src/pages/about.tsx`
- **Technológie:** `src/components/tech-stack.tsx`, ikony v `public/icons/`
- **SEO titulky a popisy:** `src/lib/seo.json`

`postbuild.js` po builde vytvorí zo `seo.json` HTML pre každú podstránku a `sitemap.xml`. Nová stránka potrebuje cestu v `src/routes.tsx` aj záznam v `seo.json`.
