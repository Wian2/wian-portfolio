# My Portfolio

I am building this site to introduce myself as a Junior Full-Stack Software Developer and show my work to potential employers. It is also my final portfolio project for ITPROG26/FT.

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

The W32 wireframes are in [`docs/`](./docs/):

- [Home page wireframe](./docs/wireframe-home.svg)
- [Projects page wireframe](./docs/wireframe-projects.svg)
- [Contact page wireframe](./docs/wireframe-contact.svg)

## Current status

The project has the main routes, shared layout, and an initial case-study structure. It is still in progress:

- The project table and owner-only row-level security are set up in Supabase. The Projects page, case-study pages, and `/admin` use Supabase. Local owner sign-in and project management have been tested.
- `/admin` requires Supabase Auth sign-in, and only the configured portfolio owner can manage projects. The projects table has no published entries yet, so the public list is currently empty.
- The Contact form saves messages to Supabase and uses a honeypot as basic spam protection. It has been tested locally and deployed; the live honeypot path was also checked.
- The CV page downloads my CV as a Word document.
- My LinkedIn profile is [linkedin.com/in/wian-brits-454b57453](https://www.linkedin.com/in/wian-brits-454b57453).

The deployment URL above serves the W35 contact form and W36 SEO updates alongside the W33 Supabase projects integration. The Projects page shows its empty state because no published projects have been added. The contact-message migration is applied in Supabase. I verified the production CV download, LinkedIn links, sitemap, robots file, and social preview image; the live honeypot path returned the generic confirmation without submitting a message. The normal message insert was verified locally, but I have not sent a test message through the live site.

## Built with

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Vercel (deployment target)
- Supabase is used for project data, authentication, and contact-message storage

## Run locally

You will need Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check or run a production build:

```bash
npm run lint
npm run build
npm run start
```

Run `npm run start` after `npm run build`.

## Configuration and secrets

The app needs these public Supabase settings in `.env.local` for local development and in the Vercel project settings for deployment. Both are configured locally and for the Vercel Production environment:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The variable names are also listed in [`.env.example`](./.env.example). I do not commit environment values. The public anon key is used by the app with RLS enabled; the service-role key must never be exposed to the browser or committed.

Copy `.env.example` to `.env.local`, then fill in the project URL and public anon/publishable key from the Supabase project settings.

### Database setup

The [projects migration](./supabase/migrations/20261126170900_create_projects_table.sql) defines project content, links, an image URL, display ordering, publication status, grants, and row-level security. I ran it in the Supabase SQL Editor on 1 December 2026. Its owner-only policies are bound to my Supabase Auth user ID.

I verified that the `projects` table has the expected columns, RLS is enabled, anonymous users have read but no write table privileges, and the four policies allow public reads of published projects and owner-only project management. Signed in as the portfolio owner, I added, edited, and deleted an unpublished test entry through `/admin`. Using the public key without an authenticated session, I confirmed a published temporary project could be read, while separate anonymous INSERT, UPDATE, and DELETE attempts were all rejected with PostgreSQL permission code `42501`. I removed the temporary published row and confirmed it was gone; the public Projects page currently reports that there are no published projects.

### W33 reflection

I created a `projects` table for project details, links, images, publication status, and display order, and enabled row-level security. Its policies allow visitors to read published projects while restricting writes to my owner account. Using the public anon key without an authenticated session, I confirmed a published temporary project could be read, while separate INSERT, UPDATE, and DELETE attempts were all rejected with PostgreSQL permission code `42501`. I deleted the temporary published row and confirmed that no projects remain in the public list.

### W35 contact form progress

The separate [contact-message migration](./supabase/migrations/20261201124500_create_contact_messages_table.sql) has been applied in the Supabase SQL Editor. Its RLS policy allows anonymous inserts and restricts reads to my configured Auth user; anonymous read, update, and delete attempts were rejected with PostgreSQL permission code `42501`. In a SQL transaction using the authenticated role and owner UUID claim, I verified that the owner can read a test message and another authenticated UUID cannot; I then removed the test message.

The Contact form inserts messages using the public anon key and uses a hidden `website` honeypot; a filled honeypot receives a generic confirmation without being stored. I tested a normal local form submission and a honeypot submission, then verified the database contained no test rows. After deployment, I verified that the CV downloads from `/wian-brits-cv.docx` and that the live honeypot path returns a generic confirmation; I have not sent a normal test message through the live form. I checked the main routes at 320px, 375px, 768px, 1024px, and 1440px; none had horizontal overflow. I also checked the site on my phone and found no bugs or broken layouts. Visible links and form controls were keyboard reachable, and the text contrast scan found no failures against WCAG AA text contrast thresholds. No layout bug surfaced in these checks, so I have not claimed a layout bug fix. W35 changes are deployed.

### W36 SEO and profile-link progress

The public pages have page-specific titles, descriptions, canonical URLs, Open Graph metadata, and large social preview cards. The sitemap lists public pages without `/admin`, and robots disallows crawling `/admin`. My GitHub and [LinkedIn](https://www.linkedin.com/in/wian-brits-454b57453) profiles are linked from the Home and Contact pages. A Lighthouse audit of the live site on 3 December 2026 scored 100 for Accessibility and 100 for SEO. The [Lighthouse score screenshot](./docs/w36-lighthouse-scores.png) records the production result. I still need to add the portfolio URL to my LinkedIn profile.

## Deployment

This is a Next.js project deployed on Vercel. The W35 contact form and W36 SEO changes are deployed. `npm run lint`, `npm run build`, and the live Accessibility and SEO checks have passed. Before I treat the site as my final portfolio, I still need to:

1. Add my portfolio URL to my LinkedIn profile.
2. Verify a normal message submission through the live contact form when appropriate.
3. Replace draft content and verify project links.

## AI-use disclosure

I used AI assistance to analyze the project brief and rubric, plan the site structure, draft initial copy, and help scaffold and review parts of the code and documentation. I am responsible for checking the work, understanding the code, and replacing draft content with accurate personal details.
