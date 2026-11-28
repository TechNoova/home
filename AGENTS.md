# Reglas del proyecto (TechNoova landing)

Léelas antes de tocar código. Se basan en las reglas de código de Mockup Hub, adaptadas a una landing en Astro. El diseño visual está en [DESIGN.md](DESIGN.md).

## Stack

Astro 7 + TypeScript (`strictest`), salida estática. Las islas interactivas usan Preact y `@preact/signals`. Las animaciones van con GSAP (ScrollTrigger, SplitText y ScrambleText) y el scroll suave con Lenis. Node 22.12+ y npm.

```
src/
  constants.ts        todos los números y claves ajustables (un solo archivo)
  data/site.ts        datos que no cambian con el idioma: marca, anclas, servicio → demo
  i18n/               idiomas: locales.ts y landing/<idioma>.ts (textos de la landing)
  styles/global.css   tokens de diseño (colores, tipos, espacios) y helpers
  layouts/            documento HTML base
  components/         una sección o pieza por archivo (.astro)
  scripts/field.ts    el campo de puntos vivo (canvas)
  scripts/motion/     animaciones GSAP: hero, reveal, pointer, scroll
  demos/              isla de demos: store.ts (barril) + state/, views/, ui/, styles/, text/<idioma>.ts
```

## Reglas

1. **KISS > YAGNI > DRY.** Lo más simple que funcione. No hay abstracción hasta el tercer uso real.
2. **Cero valores mágicos.** Los números, claves, selectores y ajustes van en `src/constants.ts` (`Object.freeze`). El texto visible va en los diccionarios de idioma (`src/i18n/landing/` y `src/demos/text/`), nunca en un componente. Las clases CSS y el markup se quedan en su componente. La prueba: si renombrarlo rompe otro archivo, o significa algo para el negocio, es una constante.
3. **Archivos pequeños.** Máximo 400 líneas sin excepción; el objetivo es 250 o menos. Las funciones, unas 25 líneas. Si un archivo que tocas se pasa, lo divides por responsabilidad en el mismo cambio.
4. **Componentes separados.** Una sección por componente `.astro`. En las demos, la lógica vive en `demos/state/` (sin DOM) y las vistas en `demos/views/`, que solo leen y llaman acciones. Lo compartido entre vistas va en `demos/ui/`.
5. **Guard clauses.** Primero lo que falla o no hay que hacer, con `return`. El camino feliz va al final, sin sangría.
6. **Nada de diálogos nativos.** Prohibidos `alert`, `confirm` y `prompt`: se confirma dentro de la página.
7. **Errores visibles.** Un `catch` vacío solo se permite con un comentario que diga por qué (por ejemplo, `localStorage` bloqueado en modo privado).
8. **Dependencias.** Antes de añadir una nueva: qué resuelve, cuánto pesa y por qué la plataforma no basta. Hoy son astro, preact, signals, gsap y las fuentes.
9. **Inglés en el código** (identificadores y comentarios). Español solo en el texto visible.
10. **Accesibilidad.** Botones y enlaces reales, `aria-*` correctos y foco visible. Todo se puede usar con teclado.

## Idiomas

- Hay cinco: español (fuente, en `/`), inglés (`/en/`), francés (`/fr/`), alemán (`/de/`) y chino (`/zh/`). La lista vive en `src/i18n/locales.ts`.
- El español define la forma. Los demás diccionarios se tipan con `LandingText` y `DemoText`, así que si falta una clave el build falla.
- Los diccionarios solo llevan cadenas. Los huecos se marcan con `{nombre}` y se rellenan con `fill()`.
- La isla de demos recibe solo el diccionario de su idioma, como prop. Cada idioma guarda su propio negocio de prueba en `localStorage`.
- Añadir un idioma: el código en `LOCALES` y `LOCALE_META`, un archivo en `src/i18n/landing/`, otro en `src/demos/text/`, sus entradas en los dos `index.ts` y el locale en `astro.config.mjs`.
- En chino los títulos se animan por carácter, no por palabra (`scripts/motion/split.ts`).

## Movimiento (GSAP + Lenis)

- **Cada propiedad animada tiene un solo dueño.** Lenis mueve el scroll, GSAP anima el texto y los bloques, y `field.ts` solo dibuja su canvas. No uses dos librerías sobre lo mismo (por eso no hay anime.js).
- **Un solo reloj.** Lenis corre dentro del ticker de GSAP y avisa a ScrollTrigger en cada scroll. La «energía» del scroll (`motion/energy.ts`) la escribe Lenis y la leen el campo de puntos, la inclinación y la banda.
- **Scroll interno.** Los contenedores con scroll propio (tablas, chat, registros) llevan `data-lenis-prevent`.
- **Nada se queda invisible.** Las revelaciones usan `toggleActions: 'play none none reverse'`, nunca `once`. `html.motion` oculta el contenido antes de la primera pintura y un temporizador de seguridad lo enseña si GSAP no arranca.
- **Los ganchos son atributos `data-*`** (`data-split`, `data-reveal`, `data-reveal-group`, `data-line`, `data-lift`, `data-magnet`, `data-scramble`, `data-skew`, `data-scrub-text`, `data-marquee`, `data-process`), con sus selectores en `MOTION_HOOK`.
- **Solo `transform` y `opacity`.** `quickTo` para lo que sigue al ratón. Con `prefers-reduced-motion` no se anima nada.

## Antes de dar algo por hecho

- [ ] `npm run build` en verde (incluye `astro check`): 0 errores y 0 avisos
- [ ] Probado en el navegador a 1440 px y 390 px, sin scroll horizontal
- [ ] Ningún archivo tocado pasa de 400 líneas
- [ ] Sin valores mágicos nuevos fuera de `constants.ts` y `site.ts`
- [ ] Commit con etiqueta: `[FEAT]`, `[FIX]`, `[DOCS]` o `[REFACTOR]`, y `git add` con rutas explícitas
