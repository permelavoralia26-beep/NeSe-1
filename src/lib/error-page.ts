export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="it">
  <head>
    <meta charset="utf-8" />
    <title>Pagina non disponibile · Riflessi</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      body { font: 15px/1.6 system-ui, -apple-system, sans-serif; background: #FAF7F2; color: #1C1A17; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.4rem; font-weight: 500; margin: 0 0 0.5rem; }
      p { color: #6B645B; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.6rem 1.2rem; border-radius: 999px; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #1C1A17; color: #FAF7F2; }
      .secondary { background: #fff; color: #1C1A17; border-color: #B89B72; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>La pagina non si è caricata</h1>
      <p>Qualcosa è andato storto. Riprova tra un attimo o torna alla home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Riprova</button>
        <a class="secondary" href="/">Torna alla home</a>
      </div>
    </div>
  </body>
</html>`;
}
