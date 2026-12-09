# Games App

[![CI](https://github.com/14BryanEspinoza/games-app/actions/workflows/ci.yml/badge.svg)](https://github.com/14BryanEspinoza/games-app/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://games-app-14be.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Arcade de minijuegos construido con **React 19**, **TypeScript**, **Vite 8** y **Tailwind CSS v4**: Piedra, Papel o Tijera, la variante Lagarto y Spock, el Ahorcado y el Laberinto, con tema claro/oscuro, accesibilidad y puntajes persistidos en `localStorage` validados con **Zod**.

![Preview](public/og-image.png)

---

## 🌐 Demo

**<https://games-app-14be.vercel.app/>**

---

## 🚀 Inicio rápido

```bash
pnpm install   # instalar dependencias
pnpm dev       # desarrollo local → http://localhost:5173
pnpm preview   # previsualizar el build
```

**Verificación** — los checks de CI deben pasar en `0`:

```bash
pnpm typecheck     # Type check (tsc -b)
pnpm lint          # ESLint (flat config)
pnpm format:check  # Prettier
pnpm test          # Tests (Vitest + Testing Library)
pnpm build         # Build de producción (tsc -b + vite build)
pnpm size          # Presupuesto del bundle (size-limit)
```

> **Entorno requerido:** Node 26 (el CI lo fija) y pnpm 12.26 (`packageManager` en `package.json`).

---

## ✨ Características

- **Hub de cuatro juegos** — las tarjetas del inicio se generan desde `GAME_CATALOG`, así el hub, las rutas y los títulos no se desincronizan.
- **Reto diario** — un desafío por juego sembrado con la fecha (`YYYYMMDD`): el mismo laberinto y la misma palabra para todos, con resultados del día guardados y reinicio a medianoche.
- **Piedra, Papel o Tijera** — duelo clásico de tres opciones y variante **Lagarto/Spock** de cinco, con formato sin límite o **mejor de 5** (primero a tres victorias), marcador por ronda y racha.
- **Ahorcado** — más de 50 palabras con categoría y pista, revelado letra por letra, teclado en pantalla de la A a la Ñ, seis fallos permitidos y puntaje por partida.
- **Laberinto** — tablero de 15×15 generado en cada partida, movimiento con flechas o `WASD`, controles táctiles, contador de movimientos y detección de salida.
- **Estadísticas por juego** — partidas, victorias, derrotas, empates, mejor racha, racha actual y mejor puntaje, con tabla en `/stats`, estado vacío, borrado global y **reinicio por juego** con confirmación.
- **Persistencia segura** — almacenamiento versionado en `localStorage` (`games-app/stats:v1` y `games-app/daily:v1`), validación estricta con **Zod** y lectura del formato legacy sin versión; un payload corrupto o un navegador que bloquea el storage avisa sin romper la app.
- **Tema claro y oscuro** — tokens con `[data-theme='dark' | 'light']` en `<html>`, resuelto **antes del primer paint** con un script inline para evitar el flash, con oscuro por defecto.
- **Code splitting por ruta** — el hub carga sin traer los juegos; cada pantalla se descarga con `React.lazy` y un fallback accesible dentro de `Suspense`.
- **SEO por ruta** — títulos, descripciones, canonical, Open Graph y Twitter Card sincronizados en cada navegación, con sitemap, robots y tarjeta social.
- **UX cuidada** — enlace de salto al contenido, foco gestionado al cambiar de ruta, anuncios con `role="status"` y respeto por `prefers-reduced-motion`.

---

## 📁 Estructura del proyecto

```text
src/
├── components/
│   ├── Atoms/          # ThemeToggle
│   ├── Molecules/      # Cards, marcadores, teclado, tablero y controles de juego
│   └── Organisms/      # AppLayout, StatsTable
├── context/            # Theme y Stats (provider y hook en archivos separados)
├── hooks/              # useRpsGame, useHangmanGame, useMazeGame, useMazeKeyboard, useDocumentMeta
├── models/             # Tipos, schemas Zod, catálogo, metadata del sitio y palabras
├── pages/              # Home, Rps, Hangman, Maze, Stats y NotFound
├── reducers/           # rpsReducer, hangmanReducer, mazeReducer, statsReducer
├── utils/              # Storage, randomChoice, generador y movimiento del laberinto
├── test/               # Setup de Vitest
├── router.tsx          # Definición del router
├── routes.tsx          # Tabla de rutas
├── App.tsx             # Providers y layout
└── style.css           # Tokens de Tailwind CSS v4 y micro-animaciones
public/
├── favicon.svg
├── og-image.png        # Imagen Open Graph / Twitter Card
├── robots.txt
└── sitemap.xml
```

---

## 🛠️ Comandos

```bash
# Instalar dependencias (pnpm)
pnpm install

# Desarrollo local
pnpm dev

# Build de producción (tsc -b + vite build)
pnpm build

# Preview del build local
pnpm preview

# Type check
pnpm typecheck

# Linter
pnpm lint

# Formateo completo
pnpm format
```

---

## 🌐 Despliegue y CI

- **CI** (`.github/workflows/ci.yml`) — ejecuta `typecheck`, `lint`, `format:check`, `test` y `build` en cada PR y en cada push a `main` o `develop`, con Node 26, pnpm 12.26 y cancelación de runs obsoletos.
- **Vercel** — despliegue continuo desde `main`. Cada push a `main` va a producción y cada PR desde `develop` genera un preview.
- **`vercel.json`** — rewrite de SPA (`/(.*) → /index.html`) para que las rutas profundas funcionen al recargar, cabeceras de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) y caché inmutable de un año para los assets con hash en `/assets`.
- **Archivos estáticos** — `robots.txt`, `sitemap.xml` y `favicon.svg` se copian tal cual a `dist` y se sirven antes del rewrite.
- **Dominio único** — `SITE_URL` en `src/models/site.ts` es la fuente de verdad del canonical, `og:url`, la tarjeta social y el sitemap.
- **Netlify retirado** — la publicación anterior devuelve 404 y el repo ya no recibe deploys desde Netlify.

URL final: **<https://games-app-14be.vercel.app/>**

---

## 🧠 Decisiones de diseño

- **Capas unidireccionales**: `models → utils/reducers → hooks → context → components → pages`. `models/`, `utils/` y `reducers/` no importan React y se testean sin DOM.
- **Estado en reducers puros**: `rpsReducer`, `hangmanReducer`, `mazeReducer` y `statsReducer` reciben acciones tipadas, y TypeScript verifica el manejo exhaustivo.
- **Metadata derivada del catálogo**: `ROUTE_META` en `src/models/site.ts` se construye desde `GAME_CATALOG`; agregar un juego actualiza el hub y el SEO sin tocar el hook.
- **Persistencia versionada y migración**: el payload guarda `{ version: 1, stats }`; al leer se acepta también el formato legacy sin versión y todo se valida con Zod.
- **React Compiler sin memoización manual**: el preset de Babel corre en build y dev; no se usan `useMemo`, `useCallback` ni `memo`.
- **Tokens CSS-first**: colores, sombras y brillos viven en `@theme static` dentro de `src/style.css` y se consumen como utilidades (`bg-bg`, `text-primary`, `border-border`, `shadow-glow`).
- **Identidad v1 preservada**: el código original de `HangmanGame` y `Games` queda en las ramas `legacy/hangman` y `legacy/games`.

---

## ♿ Accesibilidad

- **Saltar al contenido** en cada pantalla y foco movido al landmark `main` al navegar entre rutas; la carga inicial no roba el foco.
- **Jugable con teclado**: `Enter`/`Espacio` en los botones, flechas o `WASD` en el laberinto y teclado en pantalla en el Ahorcado.
- **Anillos de enfoque visibles** (`:focus-visible`) en todos los controles interactivos.
- **Lectores de pantalla**: los cambios de estado se anuncian con `role="status"` y todo control que solo muestra un ícono tiene una etiqueta accesible.
- **`prefers-reduced-motion`**: animaciones y transiciones se reducen automáticamente si el sistema lo solicita.
- **Responsive desde 375 px** con controles táctiles en el laberinto.

---

## 🔧 Stack técnico

| Herramienta              | Versión | Uso                                                         |
| ------------------------ | ------- | ----------------------------------------------------------- |
| React                    | 19.3    | Interfaz de usuario y estado                                |
| TypeScript               | 6.0     | Tipado estricto con `erasableSyntaxOnly` (sin enums)        |
| Vite                     | 8.4     | Servidor de desarrollo, bundler y path aliases nativos      |
| Tailwind CSS             | 4.3     | Estilos utility-first y design tokens (`@tailwindcss/vite`) |
| React Router             | 8.5     | Rutas del hub, los juegos y las estadísticas                |
| Zod                      | 4.6     | Validación de la persistencia y los datos derivados         |
| react-icons              | 5.7     | Iconografía                                                 |
| Vitest + Testing Library | 5.1     | Tests de modelos, reducers, hooks, páginas y rutas          |
| ESLint + Prettier        | 10 / 3  | Linting y formateo automático                               |
| Husky / lint-staged      | 9 / 17  | Hooks de pre-commit                                         |

---

## 🗺️ Roadmap

| Fase | Alcance                                          | Estado |
| ---- | ------------------------------------------------ | ------ |
| 0    | Repo, toolchain, tokens, CI y deploy config      | ✅     |
| 1    | Capa de dominio y motores de juego (sin React)   | ✅     |
| 2    | Shell, router, hub y tema                        | ✅     |
| 3    | Piedra, Papel o Tijera (clásico y Lagarto/Spock) | ✅     |
| 4    | Ahorcado                                         | ✅     |
| 5    | Laberinto (con controles táctiles)               | ✅     |
| 6    | Puntajes y estadísticas globales                 | ✅     |
| 7    | Accesibilidad, responsive, SEO y docs            | ✅     |
| 8    | Deploy y cierre                                  | ✅     |

---

## 🕹️ Agregar un juego

Checklist en orden:

1. Sumar el id a la unión `GameId` en `src/models/game.ts`.
2. Agregar el registro de estadísticas en `src/models/score.ts` y validarlo en `src/models/schema.ts`.
3. Registrar la entrada en `src/models/gameCatalog.ts` con título, descripción y ruta.
4. Definir los modelos del juego en `src/models/`.
5. Implementar el reducer puro en `src/reducers/`.
6. Exponer el estado con un hook en `src/hooks/`.
7. Crear los componentes en `src/components/`.
8. Armar la página en `src/pages/`.
9. Registrar la ruta en `src/routes.tsx`.
10. Confirmar que `ROUTE_META` en `src/models/site.ts` lo toma solo: se deriva del catálogo.
11. Agregar los tests del modelo, el reducer, el hook, la ruta y la página.

---

## 👤 Autor

Hecho por [@14BryanEspinoza](https://github.com/14BryanEspinoza).

---

## 📝 Licencia

MIT — libre para uso personal y educativo. Ver [LICENSE](LICENSE).
