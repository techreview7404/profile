# Manish Sharma Portfolio

Premium static-export portfolio built with Next.js 14, TypeScript, TailwindCSS, Framer Motion, and shadcn/ui-style primitives for GitHub Pages deployment.

## Stack

- Next.js 14 App Router
- TypeScript with `strict: true`
- TailwindCSS
- Framer Motion
- shadcn/ui-compatible setup via `components.json`

## Local Development

```bash
npm install
npm run dev
```

Build the static export with:

```bash
npm run build
```

The exported site is generated in `out/`.

## GitHub Pages

This repo is configured for GitHub Pages static deployment with:

- `output: "export"`
- `images.unoptimized: true`
- `trailingSlash: true`
- base path support via `NEXT_PUBLIC_BASE_PATH`

The included workflow publishes `./out` using `peaceiris/actions-gh-pages`.

## Content Source of Truth

- Personal resume data: `src/data/resume.ts`
- Skills and marquee data: `src/data/skills.ts`
- Placeholder project/blog/system design content: `src/data/projects.ts`

## Asset Replacement

Replace these placeholders before production use:

- `public/avatar.jpg`
- `public/resume.pdf`

## Notes

- The blog section is CMS-ready and can later connect to Hashnode or Dev.to.
- GitHub widgets are embedded as external images to remain compatible with static export...
