export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ maxWidth: 560, textAlign: "center" }}>
        <h1>Ops, esse pontinho se perdeu.</h1>
        <p>Volte para a página inicial da Artes da Mimi.</p>
        <a href="/">Ir para o início</a>
      </div>
    </main>
  );
}
