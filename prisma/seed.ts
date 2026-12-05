import bcrypt from "bcryptjs";
import { loadEnvFile } from "../src/lib/load-env";
import {
  CAMERA_LINE,
  FOAM_NOTE,
  IN_NOTE,
  KITCHEN_DETAIL,
  KITCHEN_STEPS,
  KITCHEN_TITLE,
  KITCHEN_TOOL,
  KITCHEN_WORD,
  NOT_IN_NOTE,
  STILL_NOTE,
} from "../src/lib/constants";
import { labWordLine } from "../src/lib/lab-word";

function assertLine(note: string, word: string, expected: string, label: string) {
  const actual = labWordLine(note, word);
  if (actual !== expected) {
    throw new Error(`${label} filed "${actual}" instead of "${expected}".`);
  }
}

async function main() {
  loadEnvFile();
  assertLine(FOAM_NOTE, KITCHEN_WORD, IN_NOTE, "A foam note");
  assertLine(STILL_NOTE, KITCHEN_WORD, NOT_IN_NOTE, "A still glass");
  assertLine("A foamy ring sat in the glass.", KITCHEN_WORD, NOT_IN_NOTE, "The word foamy");
  assertLine("Seafoam sat on the glass.", KITCHEN_WORD, NOT_IN_NOTE, "The word seafoam");
  assertLine("FOAM rose in the glass.", KITCHEN_WORD, IN_NOTE, "Uppercase foam");

  const { prisma } = await import("../src/lib/prisma");
  const { enqueueJob, processPendingJobs } = await import("../src/lib/jobs");

  await prisma.notice.deleteMany();
  await prisma.filing.deleteMany();
  await prisma.job.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.observation.deleteMany();
  await prisma.step.deleteMany();
  await prisma.card.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@labcard.test",
      name: "Lab Card admin",
      passwordHash: adminHash,
      role: "ADMIN",
      title: "Office lead",
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@labcard.test",
      name: "Lab Card staff",
      passwordHash: staffHash,
      role: "STAFF",
      title: "Classroom staff",
    },
  });
  const learner = await prisma.user.create({
    data: {
      email: "user@labcard.test",
      name: "Kitchen learner",
      passwordHash: userHash,
      role: "USER",
      title: "Learner",
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Lab Card" },
      { key: "supportEmail", value: "me@imrandev.bd" },
      { key: "wordEnabled", value: "true" },
    ],
  });

  await prisma.plan.createMany({
    data: [
      {
        name: "Bench card",
        priceLabel: "No charge",
        audience: "One learner",
        detail: "Store your own cards, tick the steps, and type an observation. The desk does not take payment.",
        features: "Own cards|LAB_WORD on your notes|CSV of your rows",
        sortOrder: 1,
      },
      {
        name: "Tape room",
        priceLabel: "Label only",
        audience: "A classroom",
        detail: "Staff can read every card and run the job queue. Staff cannot edit roles or delete users.",
        features: "Shared reading|Job button|Messages",
        sortOrder: 2,
      },
      {
        name: "Office bench",
        priceLabel: "Label only",
        audience: "An administrator",
        detail: "Change roles, remove empty accounts, and switch wordEnabled. Still no checkout.",
        features: "Roles|wordEnabled|Audit",
        sortOrder: 3,
      },
    ],
  });

  const card = await prisma.card.create({
    data: {
      title: KITCHEN_TITLE,
      toolWord: KITCHEN_TOOL,
      expectedWord: KITCHEN_WORD,
      detail: KITCHEN_DETAIL,
      kitchen: true,
      ownerId: learner.id,
      steps: {
        create: KITCHEN_STEPS.map((title, index) => ({
          title,
          position: index + 1,
          ticked: true,
          tickedAt: new Date("2026-03-02T14:50:00.000Z"),
        })),
      },
    },
  });

  const foam = await prisma.observation.create({
    data: {
      cardId: card.id,
      authorId: learner.id,
      body: FOAM_NOTE,
      createdAt: new Date("2026-03-02T15:00:00.000Z"),
    },
  });
  const still = await prisma.observation.create({
    data: {
      cardId: card.id,
      authorId: learner.id,
      body: STILL_NOTE,
      createdAt: new Date("2026-03-02T15:10:00.000Z"),
    },
  });

  const posts = [
    {
      slug: "what-a-lab-card-holds",
      title: "What a lab card holds",
      excerpt: "A title, a tool word, ordered steps, and one expected word. The kitchen card names glass and foam.",
      published: true,
      publishedAt: new Date("2026-03-03T09:00:00.000Z"),
      body: `A lab card is four things written down. The title says what the card is about. The tool word names the object on the bench, and it is one word. The steps are the order a learner ticks. The expected word is the single word the desk will look for later.

The card that ships with this desk is titled Vinegar and baking soda. Its tool word is glass, because the baking soda and the kitchen vinegar meet in a drinking glass. Its expected word is foam.

The steps stay ordinary. Set the glass on a dry white bench. Add one level spoon of baking soda. Pour a short splash of kitchen vinegar. Step back and watch. Write one sentence about what you saw. An adult stays with a young learner. Nobody heats the glass.

${CAMERA_LINE} The learner types the observation. The desk does not watch the glass for them.`,
    },
    {
      slug: "the-word-foam-in-the-note",
      title: "The word foam in the note",
      excerpt: "LAB_WORD files one sentence when foam stands alone, and a different sentence when it does not.",
      published: true,
      publishedAt: new Date("2026-03-04T09:00:00.000Z"),
      body: `LAB_WORD reads one observation and the card's expected word. It files a sentence, and only one of two sentences.

If the observation contains that word as a whole word, the sentence is: ${IN_NOTE}

If it does not, the sentence is: ${NOT_IN_NOTE}

Whole word means the letters stand alone. Capital letters do not matter. Foam, foam, and FOAM are the same word when nothing else is attached. The seeded note "${FOAM_NOTE}" contains foam, so the in-note sentence is filed. The seeded note "${STILL_NOTE}" does not contain foam, so the other sentence is filed.

A longer word that merely begins with those letters is not a match. Foamy is not foam. Seafoam is not foam. The desk does not guess, and it does not score a partial word.

The job runs only when wordEnabled is on. When an administrator turns that flag off, LAB_WORD finishes without writing a new line. The notes stay. The old filings stay.`,
    },
    {
      slug: "a-desk-that-stores-the-card",
      title: "A desk that stores the card",
      excerpt: "Every page says the same boundary: the desk stores a card and does not open a camera.",
      published: true,
      publishedAt: new Date("2026-03-05T09:00:00.000Z"),
      body: `Every public page carries the same boundary. ${CAMERA_LINE} There is no picture upload, no live model, and no checkout. A message from the contact form is saved for a person to read. The desk does not send email.

The kitchen card is the only procedure this product describes. It uses baking soda and kitchen vinegar in an open drinking glass on a white bench. When the looking is done, the bench is wiped.

CSV downloads are text. A learner receives their own rows. Staff and administrators receive the whole desk. The columns are the card fields, the observation, and the filed sentence.

Dark and light are a browser choice. The light bench is white with a strip of blue tape. The night bench keeps the same tape so the card is still easy to find.`,
    },
    {
      slug: "roles-on-the-bench",
      title: "Roles on the bench",
      excerpt: "Administrators change roles and delete users. Staff cannot. The refusal lives in the server action.",
      published: true,
      publishedAt: new Date("2026-03-06T09:00:00.000Z"),
      body: `Three roles share the desk. An administrator can change roles, delete users who have no cards left, and switch wordEnabled. Staff can read every card, answer messages, edit the journal, and run the job queue. Staff cannot edit roles and cannot delete users.

Those refusals happen in the server actions. Hiding a control is not the rule. If a staff account posts a different role, the action answers: Staff cannot edit roles. If a staff account posts a delete, the action answers: Staff cannot delete users.

A learner writes their own cards, ticks steps, and types observations. Registration always creates a learner. Sign-in uses an httpOnly cookie. The token is signed with HS256. Passwords are stored as hashes.

The jobs page has a button that runs the same worker as npm run jobs. Pending LAB_WORD jobs file a sentence when wordEnabled is on.`,
    },
    {
      slug: "wiping-the-bench",
      title: "Wiping the bench",
      excerpt: "A short draft about finishing the kitchen card and leaving the glass clean.",
      published: false,
      publishedAt: null,
      body: `This note is still a draft. After the observation is written, the glass is emptied and the white bench is wiped. The card stays in the desk. The camera stays closed, because Lab Card stores a card and does not open a camera.

The draft is here so the office can see an unpublished post beside the published journal.`,
    },
  ];

  for (const post of posts) {
    await prisma.blogPost.create({
      data: { ...post, authorId: admin.id },
    });
  }

  await prisma.contactMessage.create({
    data: {
      name: "Kitchen class",
      email: "class@labcard.test",
      topic: "Kitchen card",
      body: "We stored the vinegar and baking soda card and want to confirm the desk does not open a camera. The expected word on our card is foam.",
      status: "open",
    },
  });

  await enqueueJob("LAB_WORD", { observationId: foam.id }, learner.id);
  await enqueueJob("LAB_WORD", { observationId: still.id }, learner.id);
  const summary = await processPendingJobs();
  if (summary.processed !== 2) {
    throw new Error(`Expected 2 LAB_WORD jobs, processed ${summary.processed}.`);
  }

  const notes = await prisma.observation.findMany({
    orderBy: { createdAt: "asc" },
    include: { filings: true },
  });
  if (notes.length !== 2) throw new Error("The kitchen card should hold two observations.");
  if (notes[0]?.body !== FOAM_NOTE || notes[0].filings[0]?.line !== IN_NOTE || notes[0].filings[0]?.matched !== true) {
    throw new Error("The foam note did not file the in-note sentence.");
  }
  if (notes[1]?.body !== STILL_NOTE || notes[1].filings[0]?.line !== NOT_IN_NOTE || notes[1].filings[0]?.matched !== false) {
    throw new Error("The still note did not file the not-in-note sentence.");
  }

  const flag = await prisma.setting.findUnique({ where: { key: "wordEnabled" } });
  if (flag?.value !== "true") throw new Error("wordEnabled should be on after seeding.");

  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      action: "seed.ready",
      entityType: "Card",
      entityId: card.id,
      meta: JSON.stringify({ foam: IN_NOTE, still: NOT_IN_NOTE, wordEnabled: true }),
    },
  });

  console.log(`Kitchen card: ${KITCHEN_TITLE}`);
  console.log(`Tool word: ${KITCHEN_TOOL}`);
  console.log(`Expected word: ${KITCHEN_WORD}`);
  console.log(`${FOAM_NOTE} -> ${IN_NOTE}`);
  console.log(`${STILL_NOTE} -> ${NOT_IN_NOTE}`);
  console.log("wordEnabled: true");
  console.log(CAMERA_LINE);

  await prisma.$disconnect();
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
