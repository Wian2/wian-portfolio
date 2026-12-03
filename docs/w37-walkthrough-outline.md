# W37 video walkthrough outline

Target length: about three minutes. Record the live site and voice narration in one take or edit together short screen captures. Do not show credentials, `.env.local`, private client information, or Supabase secret/service-role keys.

## 0:00–0:20 — Introduce yourself

**Show:** Start on the live home page.

**Say:** “Hi, I’m Wian Brits, a Junior Full-Stack Software Developer. This is my portfolio for potential employers and my final ITPROG26/FT project. I built it with Next.js, React, TypeScript, Tailwind CSS, Supabase, and Vercel, with AI assistance that I review and take responsibility for.”

## 0:20–0:55 — Tour the site

**Show:** Header and name, About, Skills evidence links, Projects, Contact, and the CV download. Keep the tour moving and avoid submitting a live contact test.

**Say:** “The site introduces me, links each listed skill to evidence in my code or project history, and brings together project case studies, contact details, and my CV. The Projects page shows three entries. I disclose that the Family Clinic Dashboard is behind a login for visitors and that the anonymized client marketing project is still in progress.”

## 0:55–1:35 — Present the capstone case study

**Show:** Open My Portfolio's case study and scroll past Problem, Role, stack, Outcome, and Next steps.

**Say:** “This is my portfolio capstone. I needed one place to introduce myself, show evidence of my work, and let employers view my CV or contact me. I set the requirements and design direction, supplied my content, and reviewed and tested the work. The case study records what I built and verified, including responsive pages, project management, the contact form, theme selection, and SEO. It also documents what remains incomplete in the other project entries.”

## 1:35–2:20 — Explain Supabase Auth and row-level security

**Show:** First show `/admin` signed out (or sign out before recording); then show the relevant parts of the projects migration in the public GitHub repository. Do not expose or type a password, token, `.env.local`, or service-role key.

**Say:** “Supabase stores the published project entries. The admin page requires Supabase Auth, and the client-side admin guard only exposes project management to my configured owner account. The database is the security boundary: row-level security lets visitors read published projects, while insert, update, and delete policies require the owner UUID. I tested anonymous writes and confirmed they were rejected. The contact-message table has a separate policy: visitors can insert messages, but only the owner can read them.”

## 2:20–2:45 — Mention quality and evidence

**Show:** The Lighthouse evidence in `docs/w36-lighthouse-scores.png`, then optionally the responsive site or theme toggle.

**Say:** “I checked keyboard reachability, text contrast, responsive layouts, and the production contact flow. Lighthouse reported 100 for Accessibility and 100 for SEO, and I included the score screenshot in the repository. I have also kept known gaps visible rather than presenting planned or unverified features as complete.”

## 2:45–3:00 — Close

**Show:** Return to the live home page, with the live URL visible.

**Say:** “The live site and source repository are linked in the README. Thank you for taking a look.”

## W37 reflection draft

Use this as a starting point for the submission's 3–5 sentence reflection, and adjust it to match what you actually want to prioritize:

> With another two weeks, I would first complete the remaining production checks for the Family Clinic Dashboard and update its case study with evidence I can safely share. I would continue the client marketing site through its mentor-reviewed design and accessibility checks without exposing private client details. I would also use feedback on this portfolio to improve the project evidence and make any remaining setup or usability issues clearer. I would keep the project descriptions limited to features and results I have personally verified.
