# Reglas de diseño

> **Blanco, azul y nada que sobre.** Un único elemento que se mueve (el campo de puntos del hero) y una interfaz sobria alrededor. Lo que impresiona son las demos, no la decoración.

Todos los tokens viven en `:root` de [`src/styles/global.css`](src/styles/global.css). Los componentes leen variables; **no se escriben colores, tamaños ni fuentes sueltos**. Si algo no encaja, se cambian estas reglas primero.

## Tipografía

| Clase        | Tamaño              | Peso | Uso                                        |
| ------------ | ------------------- | ---- | ------------------------------------------ |
| `t-display`  | 44–96 px (`clamp`)  | 300  | Titular del hero, «Hacemos crecer…», 404   |
| `t-title`    | 32–40 px            | 400  | Títulos de sección                         |
| `t-lead`     | 20–28 px            | 300  | Entradilla                                 |
| `t-item`     | 20–24 px            | 400  | Nombre de servicio, paso del proceso       |
| body         | 18 px               | 400  | Lectura                                    |
| `t-small`    | 15 px               | 400  | Navegación, descripciones                  |
| `t-label`    | 12 px **mono**      | 400  | Metadatos en mayúsculas: «01 — Servicios»  |

Inter (variable) para todo, JetBrains Mono solo para etiquetas.

## Color

| Token          | Valor      | Uso                                              |
| -------------- | ---------- | ------------------------------------------------ |
| `--bg`         | `#FFFFFF`  | Fondo                                            |
| `--bg-soft`    | `#F4F7FB`  | Sección de proceso y superficies de las demos    |
| `--ink`        | `#0A1A33`  | Texto                                            |
| `--muted`      | `#52627A`  | Texto secundario (6:1 sobre blanco)              |
| `--accent`     | `#1D4ED8`  | Botones, enlaces, foco, datos destacados         |
| `--navy`       | `#0A1F44`  | Solo la banda de contacto                        |
| `--ok/warn/bad`| —          | **Solo** estados de datos dentro de las demos    |

## Espacio y layout

- Escala de 8 px. Secciones a 128 px (80 px en móvil). Contenido a 1200 px, márgenes 48 px (20 px en móvil).
- Las listas se separan con líneas, no con tarjetas. La única «tarjeta» es la ventana de la demo.
- Sin scroll horizontal de página en ningún ancho. Dentro de las demos, pestañas y tablero CRM pueden desplazarse.

## Movimiento

- **Scroll suave con Lenis**, sincronizado con GSAP. El scroll táctil del móvil sigue siendo nativo.
- **La página está viva.** El campo de puntos aparece en el hero, los servicios, las demos, el proceso y el contacto:
  - respira con una ola lenta;
  - late con ondas que salen solas cada pocos segundos;
  - se agrupa alrededor del ratón y lanza una onda al hacer clic o tocar;
  - se aviva y se inclina según la velocidad y la dirección del scroll.

  Cada canvas se pausa fuera de pantalla.
- **Al hacer scroll:**
  - los títulos suben palabra por palabra (carácter a carácter en chino);
  - las etiquetas se «descifran»;
  - las entradillas se iluminan palabra a palabra;
  - las filas de servicios se inclinan con la velocidad;
  - la banda de servicios acelera y cambia de sentido;
  - la ventana de demos se asienta;
  - el proceso se queda fijo mientras un riel se llena y cada paso se enciende;
  - una barra bajo el menú marca el progreso.
- **Ratón.** Los botones principales son magnéticos.
- Con `prefers-reduced-motion` no hay scroll suave ni animaciones, y todo se ve desde el principio.
- Reglas técnicas en [AGENTS.md](AGENTS.md#movimiento-gsap--lenis).

## Logo

Una «T» dentro de un anillo abierto, como un botón de encendido. Se dibuja en SVG con `currentColor`, en el azul de acento ([`LogoMark.astro`](src/components/LogoMark.astro)), junto al nombre TechNoova en `--ink`. El favicon es la misma marca.

## Demos

- Un único negocio de prueba (una cafetería) compartido por todos los módulos en [`src/demos/store.ts`](src/demos/store.ts). Una venta actualiza stock, CRM, contabilidad, panel y automatizaciones.
- La isla se carga con `client:visible`: la página no descarga JavaScript de las demos hasta que el usuario llega a ellas.
- Los datos se guardan en `localStorage` y el botón «Restablecer datos» vuelve al estado inicial.
- El asistente responde en el navegador con reglas sobre los datos de la demo y lo dice; no se presenta como un modelo de IA real.

## Prohibido

Degradados en texto o botones · glow y neón · iconos decorativos · emojis · carruseles · más de un acento · contadores inventados («+500 clientes») · animaciones fuera de lo descrito en «Movimiento».
