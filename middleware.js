// Vercel Edge Middleware — gates every request (pages, assets, everything
// except /api/login) behind a signed session cookie. The password itself
// lives only in the DECK_PASSWORD env var on Vercel; nothing secret is ever
// shipped to the browser. Token format must stay in sync with api/login.js:
//   deck_auth = "<unix-exp>.<hex hmac-sha256(DECK_PASSWORD, 'v1.<unix-exp>')>"

const COOKIE_NAME = "deck_auth";
const TOKEN_VERSION = "v1";

export default async function middleware(request) {
  const url = new URL(request.url);

  // The login endpoint must stay reachable so users can authenticate.
  if (url.pathname === "/api/login") return;

  const password = process.env.DECK_PASSWORD;
  if (!password) {
    // Fail closed: without the env var configured, nothing is served.
    return new Response("Deck locked: DECK_PASSWORD is not configured on the server.", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }

  if (await hasValidSession(request, password)) return;

  if (request.method === "GET" || request.method === "HEAD") {
    return new Response(loginPage(), {
      status: 401,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  }
  return new Response(JSON.stringify({ error: "Unauthorized" }), {
    status: 401,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

async function hasValidSession(request, password) {
  const cookies = request.headers.get("cookie") || "";
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const [expStr, sig, ...rest] = match[1].split(".");
  if (rest.length > 0 || !expStr || !sig) return false;
  const exp = Number(expStr);
  if (!Number.isInteger(exp) || exp * 1000 < Date.now()) return false;
  const expected = await hmacHex(password, `${TOKEN_VERSION}.${exp}`);
  return timingSafeEqualHex(sig, expected);
}

async function hmacHex(secret, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function loginPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex, nofollow" />
<title>Pitch deck — restricted</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=Playfair+Display:ital,wght@0,600;1,600&display=swap" rel="stylesheet" />
<style>
  html, body { height: 100%; margin: 0; }
  body {
    background: #14181A; color: #F4F4F2;
    font-family: "DM Sans", sans-serif;
    display: flex; align-items: center; justify-content: center;
  }
  .card {
    background: #1C2321; border: 1px solid rgba(244,244,242,0.1);
    border-radius: 4px; padding: 3rem; width: 22rem; max-width: calc(100vw - 4rem);
  }
  .tag {
    font-size: 0.7rem; letter-spacing: 0.28em; text-transform: uppercase;
    color: #00B155; margin: 0 0 1.25rem;
  }
  h1 {
    font-family: "Playfair Display", serif; font-weight: 600;
    font-size: 1.75rem; line-height: 1.2; margin: 0 0 0.75rem;
  }
  p.hint { color: #96A39C; font-size: 0.875rem; line-height: 1.5; margin: 0 0 2rem; }
  label { display: block; font-size: 0.7rem; letter-spacing: 0.18em; text-transform: uppercase; color: #96A39C; margin-bottom: 0.5rem; }
  input {
    width: 100%; box-sizing: border-box; padding: 0.7rem 0.85rem;
    background: #1E2624; color: #F4F4F2; font: inherit;
    border: 1px solid rgba(244,244,242,0.15); border-radius: 4px; outline: none;
  }
  input:focus { border-color: rgba(0,177,85,0.6); }
  button {
    width: 100%; margin-top: 1rem; padding: 0.7rem; font: inherit; font-weight: 500;
    background: #00B155; color: #14181A; border: none; border-radius: 4px; cursor: pointer;
  }
  button:disabled { opacity: 0.6; cursor: wait; }
  .error { color: #d4183d; font-size: 0.8rem; min-height: 1.2rem; margin: 0.75rem 0 0; }
</style>
</head>
<body>
  <form class="card" id="f">
    <p class="tag">Powell Industries &middot; Internal</p>
    <h1>This deck is restricted.</h1>
    <p class="hint">Enter the access password to view the presentation.</p>
    <label for="pw">Password</label>
    <input id="pw" type="password" autocomplete="current-password" autofocus required />
    <button id="go" type="submit">View deck</button>
    <p class="error" id="err"></p>
  </form>
  <script>
    const form = document.getElementById("f");
    const err = document.getElementById("err");
    const btn = document.getElementById("go");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.textContent = "";
      btn.disabled = true;
      try {
        const res = await fetch("/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: document.getElementById("pw").value }),
        });
        if (res.ok) { location.reload(); return; }
        err.textContent = res.status === 401 ? "Incorrect password." : "Something went wrong — try again.";
      } catch {
        err.textContent = "Network error — try again.";
      }
      btn.disabled = false;
    });
  </script>
</body>
</html>`;
}
