export function formatWhen(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
}

export function tickCount(steps: { ticked: boolean }[]) {
  const total = steps.length;
  const ticked = steps.filter((step) => step.ticked).length;
  return { ticked, total };
}
