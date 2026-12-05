"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#10141c", color: "#f3f5fb", padding: "3rem" }}>
        <p style={{ color: "#9eb6ff", fontWeight: 700 }}>Lab Card stores a card and does not open a camera.</p>
        <h1>The bench hit an unexpected error.</h1>
        <p>{error.message || "Reload the page to try again."}</p>
        <button
          type="button"
          onClick={() => reset()}
          style={{ marginTop: "1rem", padding: "0.55rem 0.95rem", background: "#1f4fd8", color: "white", border: 0, borderRadius: 999 }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
