# Wian Brits' Portfolio

I built this site to introduce myself as Wian Brits, a Junior Full-Stack Software Developer, and show my work to potential employers. It is also my final portfolio project for ITPROG26/FT.

**Deployment URL:** [https://wian-portfolio.vercel.app](https://wian-portfolio.vercel.app)

**Repository:** [https://github.com/Wian2/wian-portfolio](https://github.com/Wian2/wian-portfolio)

## Plan

I want visitors to understand who I am, the kind of role I am looking for, and what I can do from the work I show here. I am keeping the project list to work I can verify; I will add other projects when I have their real details and links.

The site is planned around these pages:

| Route | What I want it to show |
| --- | --- |
| `/` | A short introduction, my target role, and featured work |
| `/about` | More about me and the kind of work I want to do |
| `/projects` | Projects I have confirmed and can show |
| `/projects/[slug]` | A case study: the problem, my role, the stack, screenshots, links, outcome, and what I would do next |
| `/skills` | Skills linked to evidence from my own work |
| `/contact` | Contact details and a form for sending a message |
| `/cv` | My CV and a download link |
| `/admin` | A private area for the portfolio owner to manage project content |

My rough layout is:

```text
Shared header and navigation

Home: introduction and target role | profile and links
      featured project and link to its case study

Other pages: about | projects and case studies | skills | contact | CV

Shared footer
```

On a phone, the content should stack into a single column and the links should remain easy to use. Each project case study should use real details and evidence rather than invented outcomes or sample links.

## Visual system

The site defaults to a dark theme: Deep Slate (`#0F172A`) background, Slate 800 (`#1E293B`) cards with Slate 700 borders, white headings, Slate 300 body copy, and Emerald (`#10B981`) primary actions with dark text. Visitors can switch to a light theme (`#F8FAFC` background, white cards, Slate 200 borders, Slate 900 headings, Slate 700 body copy) using the header toggle. The preference is saved in the browser; Emerald links and white-text buttons use the darker `#047857` shade in light mode for accessible contrast.

### W32 reflection

I am aiming for a Junior Full-Stack Software Developer role. I chose a dark slate palette with emerald accents and simple navigation so visitors can focus on the project work. A classmate suggested that I use my full name, Wian Brits, instead of just Wian. I accepted that feedback and updated the site header and profile card to show my full name.

The W32 wireframes are in [`docs/`](./docs/):

- [Home page wireframe](./docs/wireframe-home.svg)
- [Projects page wireframe](./docs/wireframe-projects.svg)
- [Contact page wireframe](./docs/wireframe-contact.svg)

## Current status

The portfolio is deployed and includes the main public pages, project case studies, skills evidence, contact form, CV download, and private project administration:

- The project table and owner-only row-level security are set up in Supabase. The Projects page, case-study pages, and `/admin` use Supabase. Local owner sign-in and project management have been tested.
- `/admin` requires Supabase Auth sign-in, and only the configured portfolio owner can manage projects. The Projects page has three published entries: My Portfolio, Family Clinic Dashboard, and Client Marketing Site. The latter two disclose their incomplete or unverified work.
- The Contact form saves messages to Supabase and uses a honeypot as basic spam protection. It has been tested locally and deployed; the live honeypot path was also checked.
- The CV page downloads my CV as a Word document.
- My LinkedIn profile is [linkedin.com/in/wian-brits-454b57453](https://www.linkedin.com/in/wian-brits-454b57453).

The deployment URL above serves the W33 Supabase projects integration, W35 contact form and CV, and W36 SEO and profile links. The portfolio capstone case study is published in Supabase and appears on the public Projects page. The contact-message migration is applied in Supabase. I verified the production CV download, LinkedIn links, sitemap, robots file, social preview image, and live contact honeypot behavior.

## Built with

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Vercel (deployment target)
- Supabase is used for project data, authentication, and contact-message storage

## Run locally

You will need Node.js 20.9 or later and npm. Set up Supabase and the environment variables below before starting the app.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To check the project or run a production build:

```bash
npm run lint
npm run build
npm run start
```

Run `npm run start` only after `npm run build`. The project currently has lint and build scripts; it does not have a separate automated test script.

## Configuration and secrets

Create a Supabase project and an Auth user for the portfolio owner. In the Supabase dashboard, copy that user's UUID. Before running the migrations, replace the owner UUID currently in both migration files and `portfolioOwnerId` in [`app/lib/supabase.ts`](./app/lib/supabase.ts) with the Auth user's UUID. Keep the same UUID in all three places so the admin guard and database row-level security policies agree.

Copy [`.env.example`](./.env.example) to `.env.local` and set these values from Supabase Project Settings:

```bash
cp .env.example .env.local
```

In PowerShell, use `Copy-Item .env.example .env.local` instead.

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Run the migrations in order in the Supabase SQL Editor:

1. [`20261126170900_create_projects_table.sql`](./supabase/migrations/20261126170900_create_projects_table.sql) creates the projects table, grants, and owner/public RLS policies.
2. [`20261201124500_create_contact_messages_table.sql`](./supabase/migrations/20261201124500_create_contact_messages_table.sql) creates the contact-message table and its insert/owner-read policies.

The app uses the public anon/publishable key with RLS enabled. Never put a Supabase service-role/secret key in a `NEXT_PUBLIC_` variable, the browser, or source control. `.env.local` is ignored by Git; commit only the empty-name template in `.env.example`. For a Vercel deployment, configure the same two public variables in the project's environment settings and deploy. The live portfolio's credentials and database are not included in this repository.

### Database setup

The [projects migration](./supabase/migrations/20261126170900_create_projects_table.sql) defines project content, links, an image URL, display ordering, publication status, grants, and row-level security. I ran both migrations in the Supabase SQL Editor for my deployed site on 1 December 2026. Its owner-only policies are bound to my Supabase Auth user ID.

I verified that the `projects` table has the expected columns, RLS is enabled, anonymous users have read but no write table privileges, and the four policies allow public reads of published projects and owner-only project management. Signed in as the portfolio owner, I added, edited, and deleted an unpublished test entry through `/admin`. Using the public key without an authenticated session, I confirmed a published temporary project could be read, while separate anonymous INSERT, UPDATE, and DELETE attempts were all rejected with PostgreSQL permission code `42501`. I removed that temporary test row. I later added and published my portfolio capstone case study through `/admin`.

### Known gaps

- The Family Clinic Dashboard production URL redirects signed-out visitors to an Acme-branded login page. Its portfolio image shows that login gate, not the dashboard; the remaining production checks are listed in the [Family Clinic project record](./docs/family-clinic-dashboard-project-draft.md). I have not published demo credentials.
- The Client Marketing Site is still in progress, its repository is private, and I have not confirmed a public demo. The portfolio screenshot redacts client branding and copy; further launch and accessibility checks remain under mentor review.
- No automated test command is configured in `package.json`; I have run the available lint and production-build checks.

Before W37 submission, I reviewed tracked environment-file paths and scanned the current tracked files and reachable Git history for common high-confidence key and token patterns. `.env.example` is the only tracked environment file; `.env.local` is ignored, and the scan found no matches. This check is not a guarantee against every possible secret format; rotate any credential if a provider or reviewer identifies an exposure.

### W33 reflection

I created a `projects` table for project details, links, images, publication status, and display order, and enabled row-level security. Its policies allow visitors to read published projects while restricting writes to my owner account. Using the public anon key without an authenticated session, I confirmed a published temporary project could be read, while separate INSERT, UPDATE, and DELETE attempts were all rejected with PostgreSQL permission code `42501`. I deleted the temporary published row; I later published my portfolio capstone as the first permanent project entry.

### W34 reflection

My live site is [https://wian-portfolio.vercel.app](https://wian-portfolio.vercel.app). I wrote my case study for potential employers and the people assessing my final project. I cut speculative sample projects and kept the entries to work I can accurately describe. I added a [portfolio homepage screenshot](./docs/w34-portfolio-homepage.png) and a [Family Clinic login-gate screenshot](./docs/w34-family-clinic-login-gate.png); the latter shows only the public Acme-branded sign-in screen, not the dashboard. I also added an [anonymized client-site screenshot](./docs/w34-client-site-anonymized.png) with identifying branding and copy redacted, and I continue to disclose incomplete or unverified work.

### W35 contact form progress

The separate [contact-message migration](./supabase/migrations/20261201124500_create_contact_messages_table.sql) has been applied in the Supabase SQL Editor. Its RLS policy allows anonymous inserts and restricts reads to my configured Auth user; anonymous read, update, and delete attempts were rejected with PostgreSQL permission code `42501`. In a SQL transaction using the authenticated role and owner UUID claim, I verified that the owner can read a test message and another authenticated UUID cannot; I then removed the test message.

The Contact form inserts messages using the public anon key and uses a hidden `website` honeypot; a filled honeypot receives a generic confirmation without being stored. I tested normal and honeypot submissions locally, then verified the database contained no test rows. On production, the live honeypot returned its generic confirmation, and a controlled normal submission was stored successfully; I deleted that exact test row and verified it was gone. I also verified that the CV downloads from `/wian-brits-cv.docx`. I checked the main routes at 320px, 375px, 768px, 1024px, and 1440px; none had horizontal overflow. I also checked the site on my phone and found no bugs or broken layouts. Visible links and form controls were keyboard reachable, and the text contrast scan found no failures against WCAG AA text contrast thresholds. No layout bug surfaced in these checks, so I have not claimed a layout bug fix. W35 changes are deployed.

### W35 reflection

My live site is [https://wian-portfolio.vercel.app](https://wian-portfolio.vercel.app). I chose a hidden honeypot field as basic spam protection; a filled field receives a generic confirmation and is not saved. I checked the layout at phone, tablet, and desktop widths and found no layout bug to fix, so I will not invent one for this reflection. I also checked keyboard reachability, text contrast, the working CV download, and the contact form's production behavior.

### W36 SEO and profile-link progress

The public pages have page-specific titles, descriptions, canonical URLs, Open Graph metadata, and large social preview cards. The sitemap lists public pages without `/admin`, and robots disallows crawling `/admin`. My GitHub and [LinkedIn](https://www.linkedin.com/in/wian-brits-454b57453) profiles are linked from the Home and Contact pages. I have added the portfolio URL to my LinkedIn profile. A Lighthouse audit of the live site on 3 December 2026 scored 100 for Accessibility and 100 for SEO. The [Lighthouse score screenshot](./docs/w36-lighthouse-scores.png) records that production result.

### W36 reflection

My live site is [https://wian-portfolio.vercel.app](https://wian-portfolio.vercel.app), and my latest production Lighthouse scores are 100 for Accessibility and 100 for SEO. The most actionable issue I found was a Lighthouse warning that the theme toggle's static accessible name did not match its visible label. I removed the static `aria-label` so the visible “Light mode” or “Dark mode” text names the button, then reran Lighthouse and confirmed both scores were 100. I also provide the Lighthouse screenshot above as evidence.

### W37 reflection and walkthrough

My [portfolio walkthrough video](https://youtu.be/mgR62jfNUYI) introduces me, tours the site, presents the portfolio case study, and explains how Supabase Auth and row-level security are used.

With another two weeks, I would first complete the remaining production checks for the Family Clinic Dashboard and update its case study with evidence I can safely share. I would continue the client marketing site through its mentor-reviewed design and accessibility checks without exposing private client details. I would also use feedback on this portfolio to improve the project evidence and make any remaining setup or usability issues clearer. I would keep the project descriptions limited to features and results I have personally verified.

## Deployment

This is a Next.js project deployed on Vercel. The W33 projects integration, W35 contact form and CV, W36 SEO/profile work, and the visitor-selectable dark/light theme are live. Dark mode is the default, and the selected theme is saved in the visitor's browser. The Projects page has three published entries: My Portfolio, Family Clinic Dashboard, and Client Marketing Site. The latter two clearly disclose incomplete or unverified work. The live case-study routes, theme persistence, primary public routes and assets, and production contact form have been checked. The production Lighthouse Accessibility and SEO categories both score 100. The W37 walkthrough video is linked in the [W37 reflection](#w37-reflection-and-walkthrough); the [timed recording outline](./docs/w37-walkthrough-outline.md) is planning material.

## AI-use disclosure

I used AI assistance to analyze the project brief and rubric, plan the site structure, draft copy, and create substantial parts of the implementation, debugging, and documentation. I set the requirements and design direction, made the main product decisions, supplied my personal content, and reviewed and tested the results. I am responsible for checking the work, understanding and explaining the code, and keeping the portfolio content accurate.
