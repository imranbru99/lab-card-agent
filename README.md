# Lab Card

Lab Card is a writing desk for one kitchen card. A card has a title, a tool word, ordered steps, and one expected word. A learner ticks the steps and types an observation. The `LAB_WORD` job files a sentence.

Lab Card stores a card and does not open a camera.

The only card this product describes is vinegar and baking soda in an open drinking glass. The tool word is `glass`. The expected word is `foam`. An adult stays with a young learner. Do not heat the glass. Wipe the bench when you finish. The desk does not describe other procedures.

Website: https://imrandev.bd

## Features

- **Stored cards.** Each card keeps a title, a tool word, ordered steps, and one expected word. The desk stores the writing. It does not open a camera.
- **Ticks.** A learner presses Tick on a step. The step remembers the time. Editing the step lines replaces ticks. Leaving the lines alone keeps them.
- **Observations.** The note is a sentence the learner types. Saving it queues LAB_WORD. The job does not invent the sentence the learner wrote.
- **LAB_WORD.** The job files one of two fixed sentences. The in-note sentence means the expected word stood alone in the observation. The other sentence means it did not.
- **wordEnabled.** The flag is an office setting. On, the job may file a line. Off, the job skips and leaves filings untouched.
- **CSV.** Cards, notes, and filings download as CSV. A learner receives their own rows. Staff and administrators receive the desk.
- **Roles.** Administrators change roles and delete users. Staff cannot do either of those, and the refusal is in the server action. Learners write their own cards.
- **Light and dark.** The bench is white with blue tape in the light theme, and a night bench with the same tape in the dark theme. The choice is kept in this browser.

## The filed sentences

`LAB_WORD` compares the observation with the card's expected word. The match is a whole word, and capital letters do not matter. `Foamy` and `seafoam` are not `foam`.

- `A foam rose in the glass.` files `The card's word is in the note.`
- `The glass stayed still.` files `The card's word is not in the note.`

The `wordEnabled` flag gates the job. When it is on, the job may file a line. When it is off, the job skips and leaves existing filings where they are. An administrator changes the flag on the settings page.

## Roles

| Role | Email | Password |
| --- | --- | --- |
| Administrator | admin@labcard.test | Admin12345! |
| Staff | staff@labcard.test | Staff12345! |
| Learner | user@labcard.test | User12345! |

An administrator can change roles, delete users who no longer have cards or observations, and switch `wordEnabled`. Staff can read every card, answer messages, edit the journal, and run pending jobs. Staff cannot edit roles or delete users. Those refusals are in the server actions. A learner stores their own cards. Registration always creates a learner.

Sign-in uses an httpOnly cookie. The token is HS256, signed with `JWT_SECRET`, and lasts seven days. Passwords are stored as bcrypt hashes.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs, and jose. There is no Redis, email delivery, checkout, file upload, or live model. Plan prices are labels. Contact messages are stored in the database.

## Scripts

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
npm run jobs
npm run build
```

`npm run jobs` processes the pending queue. The same worker is the **Run pending jobs** button on the admin jobs page. Saving an observation queues `LAB_WORD`. **Queue missing LAB_WORD jobs** adds a job for any observation that does not yet have a filing.

Copy `.env.example` to `.env` if you need a fresh local file. `JWT_SECRET` must be at least 32 characters. `DATABASE_URL` points at `file:./dev.db`, which Prisma stores as `prisma/dev.db`.

## Pages

The public site covers the card, the word rule, the kitchen card, features, pricing, a journal, FAQ, contact, privacy, terms, a disclaimer, and accessibility. The desk holds cards, notes, filings, notices, CSV, a guide, and the account. The office holds users, roles, jobs, the journal, messages, plans, audit, and settings. Error screens are `error.tsx` and `global-error.tsx`, with `/server-error` and `/forbidden` as real pages.

CSV downloads:

- `/api/cards/export`
- `/api/notes/export`
- `/api/filings/export`

A learner receives their own rows. Staff and administrators receive the whole desk.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
