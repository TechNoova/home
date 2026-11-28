# TechNoova — landing

Landing de TechNoova en **Astro + TypeScript**, estática y en cinco idiomas (es, en, fr, de, zh). Tiene demos interactivas (Preact + signals) que se cargan solo cuando el usuario llega a ellas, y movimiento con GSAP y Lenis.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build a dist/
npm run preview
```

Requiere Node 22.12 o superior.

- Textos: [`src/i18n/landing/`](src/i18n/landing) y [`src/demos/text/`](src/demos/text); datos fijos en [`src/data/site.ts`](src/data/site.ts)
- Tokens de diseño: [`src/styles/global.css`](src/styles/global.css) · reglas en [`DESIGN.md`](DESIGN.md)
- Demos: [`src/demos/`](src/demos) (estado compartido en `store.ts`, vistas en `views/`)

## Despliegue

Vercel (proyecto `technoova-home`, plan Hobby) despliega solo cada push a `main`. El dominio `technoova.es` usa las DNS de Cloudflare, que apuntan a Vercel.
