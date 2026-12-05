export function Flash({ notice, error }: { notice?: string; error?: string }) {
  if (!notice && !error) return null;
  return (
    <div className="stack" style={{ marginBottom: "1rem" }}>
      {notice ? <p className="flash good" role="status">{notice}</p> : null}
      {error ? <p className="flash bad" role="alert">{error}</p> : null}
    </div>
  );
}

export async function FlashQuery({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  return <Flash notice={query.notice} error={query.error} />;
}
