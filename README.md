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
| `/contact` | How to reach me and, later, a working contact form |
| `/cv` | My CV and a download link |
| `/admin` | A future private area for editing project content |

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

The local project has the main routes, shared layout, and an initial case-study structure. It is still in progress:

- The project table and owner-only row-level security are set up in Supabase. The Projects page, case-study pages, and `/admin` now use Supabase. Local owner sign-in and project management have been tested; Vercel environment settings and deployment remain.
- `/admin` requires Supabase Auth sign-in, and only the configured portfolio owner can manage projects. The projects table has no published entries yet, so the public list is currently empty.
- The contact form does not submit messages yet. Email is available on the Contact page.
- The CV download is a temporary text file, not my final CV.
- I do not have a LinkedIn profile yet.

The deployment URL above still serves the earlier portfolio skeleton. I deployed it on 23 November 2026 and checked that the home, About, Projects, and Contact pages load. The newer Supabase integration is local only and has not been deployed.

## Built with

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Vercel (deployment target)
- Supabase is used for project data and authentication; contact submissions are still planned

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

The app needs these public Supabase settings in `.env.local` for local development and in the Vercel project settings for deployment. They are configured locally; Vercel still needs them:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The variable names are also listed in [`.env.example`](./.env.example). I do not commit environment values. The public anon key is used by the app with RLS enabled; the service-role key must never be exposed to the browser or committed.

Copy `.env.example` to `.env.local`, then fill in the project URL and public anon/publishable key from the Supabase project settings.

### Database setup

The [projects migration](./supabase/migrations/20261126170900_create_projects_table.sql) defines project content, links, an image URL, display ordering, publication status, grants, and row-level security. I ran it in the Supabase SQL Editor on 1 December 2026. Its owner-only policies are bound to my Supabase Auth user ID. The contact-message table belongs to the later contact-form milestone and is not included in this migration.

I verified that the `projects` table has the expected columns, RLS is enabled, anonymous users have read but no write table privileges, and the four policies allow public reads of published projects and owner-only project management. Signed in as the portfolio owner, I added, edited, and deleted an unpublished test entry through `/admin`. Using the public key without an authenticated session, I confirmed a published project could be read and an update was rejected with PostgreSQL permission code `42501`; I then confirmed the temporary test entry was removed. The public Projects page currently reports that there are no published projects. Contact-message storage is separate and is not included in this migration.

## Deployment

This is a Next.js project deployed on Vercel. Before I treat it as a final portfolio submission, I still need to:

1. Run `npm run lint` and `npm run build`.
2. Check the main pages on desktop and phone sizes.
3. Replace draft content and verify project links and the final CV download.
4. Confirm the deployment uses the intended production branch and environment settings.

## AI-use disclosure

I used AI assistance to analyze the project brief and rubric, plan the site structure, draft initial copy, and help scaffold and review parts of the code and documentation. I am responsible for checking the work, understanding the code, and replacing draft content with accurate personal details.
