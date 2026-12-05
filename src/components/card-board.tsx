import Link from "next/link";
import { formatWhen } from "@/lib/format";
import { addObservation, queueObservation, toggleStep } from "@/server/card-actions";
import { CAMERA_LINE } from "@/lib/constants";

type BoardCard = {
  id: string;
  title: string;
  toolWord: string;
  expectedWord: string;
  detail: string;
  closed: boolean;
  kitchen: boolean;
  owner: { name: string };
  steps: { id: string; title: string; position: number; ticked: boolean }[];
  notes: {
    id: string;
    body: string;
    createdAt: Date;
    author: { name: string };
    filings: { line: string; matched: boolean; createdAt: Date }[];
  }[];
};

export function CardBoard({
  card,
  canEdit,
  canWork,
  pendingIds,
}: {
  card: BoardCard;
  canEdit: boolean;
  canWork: boolean;
  pendingIds: string[];
}) {
  const pending = new Set(pendingIds);
  const ticked = card.steps.filter((step) => step.ticked).length;
  return (
    <article className="index-card">
      <div className="tape-strip" aria-hidden="true" />
      <div className="index-body stack">
        <p className="tool-name">Tool word · {card.toolWord}</p>
        <h1>{card.title}</h1>
        <p>
          Expected word <strong>{card.expectedWord}</strong>
          {card.kitchen ? " · kitchen card" : ""}
          {card.closed ? " · closed" : ""}
        </p>
        <p className="muted">{ticked} of {card.steps.length} steps ticked · {card.owner.name}</p>
        {card.detail ? <p>{card.detail}</p> : null}
        <p className="muted">{CAMERA_LINE}</p>
        {canEdit ? (
          <div className="cluster">
            <Link className="btn btn-secondary btn-small" href={`/desk/cards/${card.id}/edit`}>Edit card</Link>
          </div>
        ) : null}
        <ol className="steps">
          {card.steps.map((step) => (
            <li className="step" key={step.id}>
              <span className="step-no">{step.position}</span>
              <span>{step.title}</span>
              {canWork ? (
                <form action={toggleStep}>
                  <input type="hidden" name="stepId" value={step.id} />
                  <button className={step.ticked ? "tick on" : "tick"} type="submit" aria-pressed={step.ticked}>
                    {step.ticked ? "Ticked" : "Tick"}
                  </button>
                </form>
              ) : (
                <span>{step.ticked ? "Ticked" : "Open"}</span>
              )}
            </li>
          ))}
        </ol>
        <section className="stack">
          <h2>Observations</h2>
          {card.notes.length === 0 ? <p className="muted">No observation yet.</p> : null}
          {card.notes.map((note) => {
            const filing = note.filings[0];
            return (
              <div className="card note-block" key={note.id}>
                <p>{note.body}</p>
                <p className="muted">{note.author.name} · {formatWhen(note.createdAt)} UTC</p>
                {filing ? (
                  <p className={filing.matched ? "filed-line in" : "filed-line"}>{filing.line}</p>
                ) : (
                  <p className="pending">Waiting for LAB_WORD.</p>
                )}
                {pending.has(note.id) ? <p className="pending">A LAB_WORD job is pending.</p> : null}
                {canWork ? (
                  <form action={queueObservation}>
                    <input type="hidden" name="observationId" value={note.id} />
                    <button className="btn btn-secondary btn-small" type="submit">Queue LAB_WORD again</button>
                  </form>
                ) : null}
              </div>
            );
          })}
          {canWork && !card.closed ? (
            <form action={addObservation} className="form-card">
              <input type="hidden" name="cardId" value={card.id} />
              <label>
                New observation
                <textarea name="body" required minLength={8} maxLength={400} placeholder="Write what you saw in the glass." />
              </label>
              <button className="btn" type="submit">Save observation</button>
            </form>
          ) : null}
          {card.closed ? <p>This card is closed. Open it on the edit page before adding a note.</p> : null}
        </section>
      </div>
    </article>
  );
}
