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

The local project has the main routes, shared layout, and an initial case-study structure. It is still a skeleton, not the finished full-stack portfolio:

- The project list currently contains the portfolio project only.
- Supabase, authentication, and owner-only row-level security are not implemented.
- `/admin` is a public placeholder, not a protected admin area.
- The contact form does not submit messages yet. Email is available on the Contact page.
- The CV download is a temporary text file, not my final CV.
- I do not have a LinkedIn profile yet.

The deployment URL above now serves this portfolio skeleton. I deployed it on 23 November 2026 and checked that the home, About, Projects, and Contact pages load. The project is still in progress; several required features and final content remain to be completed.

## Built with

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Vercel (deployment target)
- Supabase is planned for project data, authentication, and contact submissions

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

The current skeleton does not need environment variables. Local environment files are ignored by Git. I will not commit secrets; when I add Supabase, I will document the required variable names and set their values in local or Vercel settings.

## Deployment

This is a Next.js project deployed on Vercel. Before I treat it as a final portfolio submission, I still need to:

1. Run `npm run lint` and `npm run build`.
2. Check the main pages on desktop and phone sizes.
3. Replace draft content and verify project links and the final CV download.
4. Confirm the deployment uses the intended production branch and environment settings.

## AI-use disclosure

I used AI assistance to analyze the project brief and rubric, plan the site structure, draft initial copy, and help scaffold and review parts of the code and documentation. I am responsible for checking the work, understanding the code, and replacing draft content with accurate personal details.
