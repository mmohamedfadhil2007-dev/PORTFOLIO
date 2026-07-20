# Mohamed Fadhil M — Portfolio

A production-ready personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, React Three Fiber, Drei, GSAP ScrollTrigger, Motion, and Lucide icons.

The design combines editorial typography and off-white surfaces with a small set of expressive yellow, red, and sky-blue accents. The hero's 3D stack represents code and interface panels assembling into an identity; the rest of the site uses restrained scroll-driven typography, project-window depth, and section colour transitions. All essential content remains standard, semantic HTML.

## Local setup

Requires Node.js 20.9 or newer and npm.

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Content updates

Most portfolio content and external links live in `src/data/portfolio.ts`. Section layouts live in `src/app/page.tsx` and the contact experience is split into `src/components/sections/contact.tsx` and `src/components/ui/contact-form.tsx`.

### Resume

Add the real PDF at:

```text
public/resume/Mohamed-Fadhil-M-Resume.pdf
```

Keep that filename unchanged. The repository includes `public/resume/README.md` as a reminder; the PDF itself is the only required content asset still to supply.

### Project screenshot

The NoteVault showcase currently uses a polished CSS interface mockup, clearly marked as replaceable. If desired, export a compressed WebP/AVIF screenshot to `public/images` and replace the `ProjectVisual` mockup in `src/app/page.tsx` with `next/image`.

## Contact form

The form uses Web3Forms, which is compatible with static and Vercel-hosted Next.js sites.

1. Go to [Web3Forms](https://web3forms.com/).
2. Create an access key for `mmohamedfadhil2007@gmail.com`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the generated key.
5. In Web3Forms, restrict the key to the production domain after deployment.

The form includes native validation, a honeypot, loading/success/error states, and a direct-email fallback. Never commit `.env.local`.

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. Sign in at [vercel.com](https://vercel.com/) and select **Add New → Project**.
3. Import the repository. Vercel will detect Next.js automatically.
4. Keep the defaults: build command `npm run build`, output handled by Next.js.
5. Add these environment variables in **Project Settings → Environment Variables** for Production, Preview, and Development:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — the Web3Forms key.
   - `NEXT_PUBLIC_SITE_URL` — the final production URL, for example `https://your-domain.com`.
6. Deploy.
7. Once the production URL is known, update `NEXT_PUBLIC_SITE_URL` if needed and redeploy so canonical Open Graph, sitemap, and robots URLs are correct.
8. Add the production domain to the Web3Forms domain restriction.

## Performance and accessibility

- Lazy-loaded React Three Fiber canvas with conservative device pixel ratio.
- Simplified mobile rendering and low-complexity procedural geometry.
- WebGL capability detection and a styled CSS fallback.
- Reduced-motion handling and a demand-rendered scene for those visitors.
- Standard HTML for all important text, links, projects, resume, and contact details.
- Sound disabled by default and synthesized only after opt-in.
- Skip link, visible focus treatment, semantic landmarks, keyboard-safe controls, and accessible labels.
- Metadata, generated Open Graph image, sitemap, robots configuration, favicon, and custom 404 page.

## Project structure

```text
src/app                 App Router pages, metadata, SEO routes, and global CSS
src/components/layout   Navigation and scroll orchestration
src/components/sections Page-level sections
src/components/three    Lazy 3D canvas and scene
src/components/ui       Cursor, sound, and form controls
src/data                Typed portfolio content
src/hooks               Responsive browser hooks
src/lib                 Capability detection
public/                  Resume, image, model, and audio asset locations
```
