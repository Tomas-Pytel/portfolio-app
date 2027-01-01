# Tomáš Pytel – portfólio

Som full-stack developer. Viac ako rok som v IPESOFTe pracoval na informačných systémoch (React, TypeScript, Java, PostgreSQL) a študujem Ing. na FRI UNIZA. Hľadám prácu na pozícii full-stack developer.

[Web](https://tomas-pytel.github.io/portfolio-app/) · [Životopis (PDF)](public/CV_Tomas_Pytel.pdf) · [LinkedIn](https://www.linkedin.com/in/tom%C3%A1%C5%A1-pytel-6272863a4/) · [tomas.pytel12@gmail.com](mailto:tomas.pytel12@gmail.com)

[![Úvodná stránka portfólia](public/portfolio.webp)](https://tomas-pytel.github.io/portfolio-app/)

## O projekte

Zdrojový kód môjho osobného webu. Použité technológie: React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui, Framer Motion a React Router.

- GitHub Pages nevie obslúžiť cesty single-page aplikácie. [`postbuild.js`](postbuild.js) preto po builde vytvorí HTML súbor pre každú podstránku s vlastným titulkom a popisom a k tomu `sitemap.xml`.
- Každý merge do `main` spustí v GitHub Actions ESLint, kontrolu typov, build a nasadenie.

### Podstránka Projekty

![Podstránka Projekty](docs/screenshots/project-detail.webp)

### Prax a štúdium

![Časová os praxe a štúdia](docs/screenshots/about.webp)

### Mobil

<p>
  <img src="docs/screenshots/mobile-home.webp" alt="Úvodná stránka na mobile" width="32%">
  <img src="docs/screenshots/mobile-projects.webp" alt="Podstránka Projekty na mobile" width="32%">
  <img src="docs/screenshots/mobile-about.webp" alt="Časová os na mobile" width="32%">
</p>

## Spustenie

Používam Node.js 24.

```bash
npm install
npm run dev
```

Web potom beží na <http://localhost:5173/portfolio-app/>. Produkčný build spustí `npm run build`.
