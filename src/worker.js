const MAX_ENTRIES = 10;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

function cleanName(raw) {
  if (typeof raw !== "string") return "";
  return raw.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 20);
}

function leagueKey(game) {
  if (game === "worm") return "top:worm";
  if (game === "river") return "top:river";
  if (game === "space") return "top:space";
  if (game === "circuit") return "top:circuit";
  if (game === "breakout") return "top:breakout";
  if (game === "simon") return "top:simon";
  return "top";
}

async function readLeague(kv, key) {
  const list = await kv.get(key, { type: "json" });
  return Array.isArray(list) ? list : [];
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/league") {
      if (!env.LEAGUE) {
        return json({ mode: "local", entries: [] }, 200);
      }

      const qGame = url.searchParams.get("game");

      if (request.method === "GET") {
        const entries = await readLeague(env.LEAGUE, leagueKey(qGame));
        return json({ mode: "global", entries });
      }

      if (request.method === "POST") {
        let body;
        try {
          body = await request.json();
        } catch {
          return json({ error: "Invalid JSON" }, 400);
        }

        const game = body?.game || qGame;
        const key = leagueKey(game);
        const name = cleanName(body?.name);
        const score = Number(body?.score);
        if (!name || !Number.isInteger(score) || score <= 0 || score > 9999) {
          return json({ error: "Invalid name or score" }, 400);
        }

        const entries = await readLeague(env.LEAGUE, key);
        const now = Date.now();
        const existingIdx = entries.findIndex(
          (e) => typeof e.name === "string" && e.name.toLowerCase() === name.toLowerCase()
        );

        if (existingIdx >= 0) {
          if (score > entries[existingIdx].score) {
            entries[existingIdx] = { name, score, at: now };
          }
        } else {
          entries.push({ name, score, at: now });
        }

        entries.sort((a, b) => (b.score - a.score) || ((a.at || 0) - (b.at || 0)));
        const top = entries.slice(0, MAX_ENTRIES);
        await env.LEAGUE.put(key, JSON.stringify(top));
        return json({ mode: "global", entries: top });
      }

      return json({ error: "Method not allowed" }, 405);
    }

    return env.ASSETS.fetch(request);
  }
};
