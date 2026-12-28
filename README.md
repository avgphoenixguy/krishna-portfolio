# Krishna Lahoti - Portfolio Website

A clean, corporate, responsive portfolio built with Next.js App Router, TypeScript and custom CSS.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Where to edit content

Most portfolio text and lists are centralised in `src/data/portfolio.ts`:

- Name, LinkedIn, GitHub and email
- Focus areas
- Projects and research
- Education, credentials and coursework
- Technical toolkit

The page layout is in `src/app/page.tsx`. Visual styling is in `src/app/globals.css`.

## Before publishing

1. Replace `YOUR_EMAIL@example.com` in `src/data/portfolio.ts` with the email address you want to publish.
2. Verify the credential wording and status, especially CFA and FRM exam descriptions.
3. Confirm the Fusion Finance employment title, dates and role description. The current page deliberately avoids inventing these details.
4. Add your resume as `public/resume.pdf` if you want a downloadable resume link in a future iteration.
5. Add your final domain to the site metadata when you choose one.
6. Review project descriptions for confidentiality before making the website public.

## Notes

- This project uses custom CSS and does not require Tailwind utility classes, despite including the standard Next.js setup conventions.
- The font stylesheet uses Google Fonts. System fallbacks are provided if the fonts cannot load.
