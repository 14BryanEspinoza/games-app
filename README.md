# Games App v2

[![CI](https://github.com/14BryanEspinoza/games-app/actions/workflows/ci.yml/badge.svg)](https://github.com/14BryanEspinoza/games-app/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Arcade de minijuegos construido con **React 19**, **TypeScript**, **Vite 8** y **Tailwind CSS v4**: Piedra Papel o Tijera, la variante Lagarto y Spock, el Ahorcado y el Laberinto, con tema claro/oscuro y puntajes persistidos.

Este proyecto es la **v2** de dos proyectos anteriores:

| Versión | Proyecto                                                        | Stack                                        |
| ------- | --------------------------------------------------------------- | -------------------------------------------- |
| v1      | [`HangmanGame`](https://github.com/14BryanEspinoza/HangmanGame) | jQuery + Bootstrap + Sass                    |
| v1      | `Games`                                                         | JavaScript + Tailwind CLI                    |
| **v2**  | **este repo**                                                   | React 19 + TypeScript + Vite 8 + Tailwind v4 |

El código original de ambas v1 queda preservado en las ramas `legacy/hangman` y `legacy/games`.

---

## 🚀 Inicio rápido

```bash
pnpm install   # instalar dependencias
pnpm dev       # desarrollo local → http://localhost:5173
pnpm preview   # previsualizar el build
```

**Entorno requerido:** Node 26 (el CI lo fija) y pnpm 12.26 (`packageManager` en `package.json`).

### Verificación

Los cinco comandos tienen que pasar en `0` antes de abrir un PR:

```bash
pnpm typecheck     # tsc -b
pnpm lint          # ESLint
pnpm format:check  # Prettier
pnpm test          # Vitest
pnpm build         # build de producción
```

---

## 🧱 Stack

- **React 19** con React Compiler habilitado por Babel
- **TypeScript 6** con `erasableSyntaxOnly` (sin enums)
- **Vite 8** con resolución nativa de path aliases (`resolve.tsconfigPaths`)
- **Tailwind CSS v4** CSS-first: tokens en `@theme static` dentro de `src/style.css`
- **React Router 8**
- **Zod 4** para validar formularios y datos persistidos
- **Vitest 5** + Testing Library + jsdom
- **ESLint 10** (flat config) + **Prettier** + **Husky** + **lint-staged**

## 🎨 Sistema de diseño

Los tokens viven en `src/style.css` y se consumen como utilidades (`bg-bg`, `text-primary`, `border-border`, `shadow-glow`). El tema se aplica por atributo en `<html>` (`[data-theme='dark' | 'light']`) y se resuelve **antes del primer paint** con un script inline en `index.html`, así no hay flash de tema.

Por defecto arranca en oscuro (identidad neón del arcade v1) y el usuario puede cambiarlo.

---

## 📁 Estructura

```
src/
  components/
    Atoms/       # piezas mínimas
    Molecules/   # composiciones con una responsabilidad
    Organisms/   # pantallas y layout
  context/       # providers (tema, stats)
  hooks/         # lógica de dominio con estado
  models/        # tipos + schemas Zod
  reducers/      # reducers puros
  utils/         # funciones puras y storage
  test/          # setup de Vitest
```

Las capas `models/`, `utils/` y `reducers/` no importan React.

---

## 🗺️ Roadmap

| Fase | Alcance                                         | Estado |
| ---- | ----------------------------------------------- | ------ |
| 0    | Repo, toolchain, tokens, CI, deploy config      | ✅     |
| 1    | Capa de dominio y motores de juego (sin React)  | ⏳     |
| 2    | Shell, router, hub y tema                       | ⏳     |
| 3    | Piedra Papel o Tijera (clásico y Lagarto/Spock) | ⏳     |
| 4    | Ahorcado                                        | ⏳     |
| 5    | Laberinto (con controles táctiles)              | ⏳     |
| 6    | Puntajes y estadísticas globales                | ⏳     |
| 7    | Accesibilidad, responsive, SEO y docs           | ⏳     |
| 8    | Deploy y cierre                                 | ⏳     |

---

## 🔀 Flujo de trabajo

- Cada fase se desarrolla en `feat/phase-N` y se mergea **local** a `develop`.
- `main` solo recibe PRs desde `develop`, con merge commit.
- CI valida `typecheck`, `lint`, `format`, `test` y `build` en cada push a `main`/`develop` y en cada PR.

---

## 📄 Licencia

[MIT](LICENSE) © 2026 Bryan Espinoza
