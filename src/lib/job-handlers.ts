import { prisma } from "./prisma";
import { wordEnabled } from "./settings";
import { labWordLine, labWordMatched } from "./lab-word";

export const JOB_LAB_WORD = "LAB_WORD";

export type JobPayload = {
  observationId?: string;
  note?: string;
};

export async function runJobHandler(type: string, payload: JobPayload) {
  if (type === JOB_LAB_WORD) return fileLabWord(payload);
  throw new Error(`Unknown job type ${type}.`);
}

async function fileLabWord(payload: JobPayload) {
  if (!payload.observationId) throw new Error("LAB_WORD needs an observation.");
  const note = await prisma.observation.findUnique({
    where: { id: payload.observationId },
    include: { card: true },
  });
  if (!note) throw new Error("That observation is gone.");

  if (!(await wordEnabled())) {
    await prisma.notice.create({
      data: {
        userId: note.authorId,
        title: "LAB_WORD skipped",
        body: `Skipped because wordEnabled is off. No line was filed. Observation: ${note.body}`,
      },
    });
    return {
      message: "Skipped because wordEnabled is off. No line was filed.",
      filed: false,
    };
  }

  const matched = labWordMatched(note.body, note.card.expectedWord);
  const line = labWordLine(note.body, note.card.expectedWord);
  await prisma.filing.create({
    data: {
      cardId: note.cardId,
      observationId: note.id,
      actorId: note.authorId,
      line,
      matched,
      source: "job",
    },
  });
  await prisma.notice.create({
    data: {
      userId: note.authorId,
      title: "LAB_WORD filed a line",
      body: `${line} Observation: ${note.body}`,
    },
  });
  return { message: line, filed: true, matched };
}
