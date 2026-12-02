import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { createHmac, timingSafeEqual } from "node:crypto";

// Duas pessoas: "a" e "b". O login é pelo nome.
const WHO = ["a", "b"] as const;
const NAMES: Record<string, "a" | "b"> = { bruna: "a", fran: "b" };
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
type Who = (typeof WHO)[number];
const DAYS_VALID = 180;

const secret = () => Netlify.env.get("AUTH_SECRET") || "";
const sign = (s: string) => createHmac("sha256", secret()).update(s).digest("base64url");
const json = (b: unknown, status = 200) => Response.json(b, { status, headers: { "cache-control": "no-store" } });
const store = () => getStore({ name: "rotina", consistency: "strong" });

function safeEq(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
function whoFromToken(req: Request): Who | null {
  const h = req.headers.get("authorization") || "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  const [who, exp, sig] = tok.split(".");
  if (!who || !exp || !sig || !secret()) return null;
  if (!WHO.includes(who as Who) || Number(exp) < Date.now()) return null;
  return safeEq(sig, sign(`${who}.${exp}`)) ? (who as Who) : null;
}

export default async (req: Request, context: Context) => {
  const url = new URL(req.url);

  if (url.pathname === "/api/login" && req.method === "POST") {
    let body: any = {};
    try { body = await req.json(); } catch {}
    const who = NAMES[norm(String(body.name || ""))];
    if (!who || !secret()) {
      await new Promise((r) => setTimeout(r, 600));
      return json({ error: "Nome não encontrado" }, 401);
    }
    const exp = Date.now() + DAYS_VALID * 864e5;
    return json({ token: `${who}.${exp}.${sign(`${who}.${exp}`)}`, who });
  }

  if (url.pathname === "/api/state") {
    const me = whoFromToken(req);
    if (!me) return json({ error: "Faça login de novo" }, 401);

    if (req.method === "GET") {
      // Qualquer uma das duas pode LER os dados das duas.
      const who = url.searchParams.get("who") || me;
      if (!WHO.includes(who as Who)) return json({ error: "Pessoa inválida" }, 400);
      const state = await store().get(`state-${who}`, { type: "json" });
      return json({ who, state: state ?? null });
    }

    if (req.method === "PUT") {
      // Cada uma só GRAVA os próprios dados.
      let body: any = {};
      try { body = await req.json(); } catch { return json({ error: "JSON inválido" }, 400); }
      const st = body.state;
      if (!st || typeof st !== "object" || typeof st.upd !== "number") return json({ error: "Estado inválido" }, 400);
      const raw = JSON.stringify(st);
      if (raw.length > 2_000_000) return json({ error: "Estado grande demais" }, 413);
      const cur: any = await store().get(`state-${me}`, { type: "json" });
      // Se outro aparelho salvou depois do que este carregou, devolve o atual em vez de sobrescrever.
      if (cur && typeof body.base === "number" && cur.upd > body.base) return json({ conflict: true, state: cur }, 409);
      await store().set(`state-${me}`, raw);
      return json({ ok: true, upd: st.upd });
    }
  }

  return json({ error: "Não encontrado" }, 404);
};

export const config: Config = { path: ["/api/login", "/api/state"] };
