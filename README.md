# 💻 My Personal Portfolio

<div align="center">
  <a href="https://javierortizmi.com" target="_blank"><img src="./media/demo_img.jpg" width="600" alt="Website Demo"></a>
</div>

<div align="center">
    <a href="#" target="_blank">
        Preview
    </a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-getting-started">
        Getting Started
    </a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-commands">
        Commands
    </a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-license">
        License
    </a>
</div>

## Overview

Project based in [ByteGrad](https://github.com/ByteGrad) portfolio-website. I wanted to create a nice-looking animated portfolio that shows the most important information about me and skills. Also, I wanted to implement an internationalization functionality. Using different json files, Spanish and English dictionaries are provided to the user.

This website was built with React & Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Vercel hosting.

> **Archived.** This portfolio is no longer maintained and is kept online as a showcase. It is built as a fully static export (no server code, no contact form). See [ADR 0001](docs/decisions/0001-archive-as-static-export.md).

[![Website](https://img.shields.io/badge/VISIT%20THE-WEBSITE-blue?style=for-the-badge&logoColor=white&labelColor=%23545454&color=%238983e6)](https://javierortizmi.com)

## 🛠️ Stack

[![React](https://img.shields.io/badge/REACT-%2361DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-%233178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=black)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/next.js-%23000000?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=black)](https://nextjs.org/)
[![Tailwind_CSS](https://img.shields.io/badge/TAILWIND%20CSS-%2306B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=black)](https://tailwindcss.com/)
[![Framer](https://img.shields.io/badge/framer_motion-%230055FF?style=for-the-badge&logo=framer&logoColor=white&labelColor=black)](https://www.framer.com/)
[![Vercel](https://img.shields.io/badge/Vercel-%23000000?style=for-the-badge&logo=vercel&logoColor=white&labelColor=black)](https://vercel.com/)

## 🚀 Getting Started

Requires Node (see `.node-version`) and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/javierortizmi/portfolio-2024.git
cd portfolio-2024
pnpm install
pnpm dev
```

Open [**http://localhost:3000**](http://localhost:3000/). No environment variables are needed.

## 🧞 Commands

| Command      | Action                                           |
| :----------- | :----------------------------------------------- |
| `pnpm dev`   | Starts the dev server at `localhost:3000`.       |
| `pnpm build` | Builds the static site into `out/`.              |
| `pnpm check` | Runs lint (Biome), typecheck and tests (Vitest). |

To preview the build, serve `out/` with any static file server (e.g. `python3 -m http.server -d out`).

## 🔑 License

<div style="display:flex;flex-direction: column;">
  <a href="LICENSE"><img alt="LICENSE" src="https://img.shields.io/badge/LICENSE-MIT-%23FFCA28?style=for-the-badge&logoColor=white&labelColor=black&color=%23808080"></img></a>
  <p>Created by <a href="https://javierortizmi.com"><b>Javier Ortiz</b></a></p>
</div>

## ✅ To Do

- [x] Add internationalization functionality.
