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
- The contact form does not submit messages yet. Email is available on the Contact page.
- The CV download is a temporary text file, not my final CV.
- I do not have a LinkedIn profile yet.

The deployment URL above now serves the Supabase integration. The production deployment from commit `5afe27a` is Ready; I checked that the home, Projects, admin sign-in, case-study, and sitemap routes respond. The Projects page shows its empty state because no published projects have been added.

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

The app needs these public Supabase settings in `.env.local` for local development and in the Vercel project settings for deployment. Both are configured locally and for the Vercel Production environment:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The variable names are also listed in [`.env.example`](./.env.example). I do not commit environment values. The public anon key is used by the app with RLS enabled; the service-role key must never be exposed to the browser or committed.

Copy `.env.example` to `.env.local`, then fill in the project URL and public anon/publishable key from the Supabase project settings.

### Database setup

The [projects migration](./supabase/migrations/20261126170900_create_projects_table.sql) defines project content, links, an image URL, display ordering, publication status, grants, and row-level security. I ran it in the Supabase SQL Editor on 1 December 2026. Its owner-only policies are bound to my Supabase Auth user ID. The contact-message table belongs to the later contact-form milestone and is not included in this migration.

I verified that the `projects` table has the expected columns, RLS is enabled, anonymous users have read but no write table privileges, and the four policies allow public reads of published projects and owner-only project management. Signed in as the portfolio owner, I added, edited, and deleted an unpublished test entry through `/admin`. Using the public key without an authenticated session, I confirmed a published temporary project could be read, while separate anonymous INSERT, UPDATE, and DELETE attempts were all rejected with PostgreSQL permission code `42501`. I removed the temporary published row and confirmed it was gone; the public Projects page currently reports that there are no published projects. Contact-message storage is separate and is not included in this migration.

### W33 reflection

I created a `projects` table for project details, links, images, publication status, and display order, and enabled row-level security. Its policies allow visitors to read published projects while restricting writes to my owner account. Using the public anon key without an authenticated session, I confirmed a published temporary project could be read, while separate INSERT, UPDATE, and DELETE attempts were all rejected with PostgreSQL permission code `42501`. I deleted the temporary published row and confirmed that no projects remain in the public list.

## Deployment

This is a Next.js project deployed on Vercel. The latest production deployment is Ready, and `npm run lint` and `npm run build` have passed. Before I treat the site as my final portfolio, I still need to:

1. Check the main pages on desktop and phone sizes.
2. Replace draft content and verify project links and the final CV download.

## AI-use disclosure

I used AI assistance to analyze the project brief and rubric, plan the site structure, draft initial copy, and help scaffold and review parts of the code and documentation. I am responsible for checking the work, understanding the code, and replacing draft content with accurate personal details.
