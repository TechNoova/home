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

- Solo se mueve el campo de puntos del hero. Se pausa fuera de pantalla y con la pestaña oculta; con `prefers-reduced-motion` queda quieto.
- Transiciones de 200 ms, solo de color, opacidad y los 4 px de la flecha.

## Demos

- Un único negocio de prueba (una cafetería) compartido por todos los módulos en [`src/demos/store.ts`](src/demos/store.ts). Una venta actualiza stock, CRM, contabilidad, panel y automatizaciones.
- La isla se carga con `client:visible`: la página no descarga JavaScript de las demos hasta que el usuario llega a ellas.
- Los datos se guardan en `localStorage` y el botón «Restablecer datos» vuelve al estado inicial.
- El asistente responde en el navegador con reglas sobre los datos de la demo y lo dice; no se presenta como un modelo de IA real.

## Prohibido

Degradados en texto o botones · glow y neón · iconos decorativos · emojis · carruseles · más de un acento · contadores inventados («+500 clientes») · animaciones que no sean el campo de puntos.
