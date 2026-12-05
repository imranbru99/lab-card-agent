import { prisma } from "./prisma";

export async function getSetting(key: string, fallback: string) {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function wordEnabled() {
  return (await getSetting("wordEnabled", "true")) === "true";
}

export async function brand() {
  const [companyName, supportEmail, wordsOn] = await Promise.all([
    getSetting("companyName", "Lab Card"),
    getSetting("supportEmail", "me@imrandev.bd"),
    wordEnabled(),
  ]);
  return { companyName, supportEmail, wordEnabled: wordsOn };
}
