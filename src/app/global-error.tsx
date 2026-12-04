"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr" dir="ltr">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#090D14", color: "#F8FAFC", fontFamily: "ui-sans-serif, system-ui, sans-serif", padding: 24 }}>
        <main style={{ maxWidth: 520, textAlign: "center" }}>
          <p style={{ color: "#94A3B8", fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase" }}>BuildMyPC.ma</p>
          <h1 style={{ fontSize: 28, lineHeight: 1.1, letterSpacing: "-.04em", marginTop: 12 }}>Une erreur critique est survenue.</h1>
          <p style={{ color: "#94A3B8", fontSize: 13, lineHeight: 1.7, marginTop: 14 }}>Vos builds restent enregistrés dans ce navigateur. Rechargez la page pour reprendre ; aucune donnée n’est envoyée à un serveur.</p>
          {error.digest ? <p style={{ color: "#64748B", fontSize: 10, marginTop: 10 }}>Référence : {error.digest}</p> : null}
          <button type="button" onClick={reset} style={{ marginTop: 22, minHeight: 40, border: 0, borderRadius: 10, background: "#6366F1", color: "#fff", padding: "0 18px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Réessayer</button>
        </main>
      </body>
    </html>
  );
}
