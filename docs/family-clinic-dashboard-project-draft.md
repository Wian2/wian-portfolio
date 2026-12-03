# Family Clinic Dashboard project record

I used AI assistance to review my `Wian2/learn-nextjs` README, proposal, and
demo notes and prepare this entry. I confirmed the first-person role statement
and published it to my portfolio on 3 December 2026. The entry makes clear
which production checks remain unverified.

## Published project entry

**Title:** Family Clinic Dashboard
**Slug:** `family-clinic-dashboard`

**Summary:** I built a dashboard for a small family practice to manage patient
and appointment records and review practice trends. It includes a six-month
patient-registration chart and a chart showing this month's appointment
statuses. It uses Next.js, Supabase, and Recharts.

**Problem:** A small clinic needs a clear way to manage its patient and
appointment records and spot changes in patient registrations and missed
appointments. The dashboard is designed to help the clinic owner review those
patterns. It does not send appointment reminders.

**Role:** I planned and developed this project, and documented its intended
features and testing. I used AI assistance during the work; Copilot is also
credited in the repository's commit history.

**Technology stack:** Next.js App Router, Supabase Auth, Supabase Postgres,
Supabase Row Level Security, Server Actions, Recharts

**Outcome:** I deployed the project at
https://nextjs-dashboard-chi-flax-58.vercel.app. With AI assistance, I checked
the public dashboard while signed out and confirmed that it redirected to the
login page. My project's production smoke-test record documents checks of
appointment create/edit/delete, clinic-scoped patient selection, both charts,
and appointment data isolation. It still lists patient CRUD, a patient
access-denial check, patient-form validation, the production not-found route,
and sign-out/browser Back behavior as unchecked. I have not completed or
confirmed those checks for this portfolio entry.

**Next steps:** I will complete the remaining production checks where possible
and update this project entry to match the results I can verify. Treatments,
messaging/reminders, Realtime, Storage, and the Tomorrow page are outside the
release scope I documented.

**Repository:** https://github.com/Wian2/learn-nextjs
**Live site:** https://nextjs-dashboard-chi-flax-58.vercel.app/dashboard
**Image URL:** `https://raw.githubusercontent.com/Wian2/wian-portfolio/main/docs/w34-family-clinic-login-gate.png`.
This screenshot captures only the public, signed-out Acme-branded login gate;
it does not show the dashboard or verify its features.

## Follow-up

- Complete the remaining production checks or continue to disclose their
  status accurately.
- Confirm which deployed features I can show to a public visitor and whether
  I can share a demo account privately with an assessor.
- Replace the login-gate image with an approved dashboard screenshot if safe
  access becomes available.
