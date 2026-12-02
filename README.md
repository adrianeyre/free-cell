# Free Cell Game

[![CI](https://github.com/adrianeyre/free-cell/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/adrianeyre/free-cell/actions/workflows/ci.yml?query=branch%3Amaster)
[![Coverage](https://codecov.io/gh/adrianeyre/free-cell/graph/badge.svg?branch=master)](https://codecov.io/gh/adrianeyre/free-cell)
[![Release](https://github.com/adrianeyre/free-cell/actions/workflows/release.yml/badge.svg?branch=master)](https://github.com/adrianeyre/free-cell/actions/workflows/release.yml)
[![Pages](https://github.com/adrianeyre/free-cell/actions/workflows/pages.yml/badge.svg?branch=master)](https://github.com/adrianeyre/free-cell/actions/workflows/pages.yml)
[![Latest release](https://img.shields.io/github/v/release/adrianeyre/free-cell?sort=semver)](https://github.com/adrianeyre/free-cell/releases/latest)
[![Node](https://img.shields.io/badge/node-%3E%3D26-339933?logo=node.js&logoColor=white)](package.json)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D12-F69220?logo=pnpm&logoColor=white)](package.json)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-FE5196?logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org)
[![semantic-release](https://img.shields.io/badge/semantic--release-conventionalcommits-e10079?logo=semantic-release)](https://github.com/semantic-release/semantic-release)

#### Technologies: TypeScript, Vite

A remake of the classic game Free Cell

## Index

- [Installation and Run](#Install)
- [Development](#Development)
- [Screen Shots](#Shots)
- [Play Free Cell](#Play)

## <a name="Install">Installation and Run</a>

Node 26 or newer and pnpm 12 or newer are required (see `.nvmrc` and
`devEngines` in `package.json`).

```shell
$ git clone https://github.com/adrianeyre/free-cell
$ cd free-cell
$ pnpm install
$ pnpm start
```

`pnpm start` serves the game on <http://localhost:5173>.

## <a name="Development">Development</a>

| Command                   | What it does                                              |
| ------------------------- | --------------------------------------------------------- |
| `pnpm start` / `pnpm dev` | Vite dev server with hot reload                           |
| `pnpm build`              | Typecheck, then build the production site into `dist/`    |
| `pnpm serve`              | Serve the built `dist/` locally                           |
| `pnpm test`               | Run the test suite once                                   |
| `pnpm test:watch`         | Run the tests in watch mode                               |
| `pnpm test:coverage`      | Run the tests with a coverage report                      |
| `pnpm typecheck`          | `tsc` (TypeScript 7)                                      |
| `pnpm lint`               | ESLint over the whole repository                          |
| `pnpm format`             | Rewrite files with Prettier (`format:check` only reports) |

The game rules — `card`, `deck`, `hand` and `stack` — are deliberately free of
DOM calls so they can be tested in Node without a browser; ESLint enforces that.
Every browser API this game uses lives in `src/canvas.ts` and `src/game.ts`.

### Continuous integration

Every pull request and every push to `master` runs the **CI** workflow, whose
checks — formatting, lint, typecheck, tests with coverage (sent to Codecov) and
the production build — each run as their own job, side by side. `CI passed`
needs them all, so it is the one check to require.

Releases are cut by [semantic-release](https://semantic-release.gitbook.io/) from
conventional-commit messages on `master`: a green CI run on `master` starts the
**Release** workflow, and a finished release starts the **Pages** workflow,
which publishes the site to GitHub Pages. The version in the page footer is the
released version.

## <a name="Shots">Screen Shots</a>

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/free-cell/master/images/screenshot1.png)](https://raw.githubusercontent.com/adrianeyre/free-cell/master/images/screenshot1.png 'Game View')

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/free-cell/master/images/screenshot2.png)](https://raw.githubusercontent.com/adrianeyre/free-cell/master/images/screenshot2.png 'Game View')

## <a name="Play">Play Free Cell</a>

- [Free Cell](http://adrianeyre.co.uk/free-cell)
