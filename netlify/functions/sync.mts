import type { Config } from "@netlify/functions";
import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { salonData } from "../../db/schema.js";

const MAX_CODE_LENGTH = 64;
const MAX_PAYLOAD_BYTES = 2_000_000;

function normalizeCode(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_CODE_LENGTH) return null;
  return trimmed;
}

export default async (req: Request) => {
  if (req.method === "GET") {
    const code = normalizeCode(new URL(req.url).searchParams.get("code"));
    if (!code) {
      return Response.json({ error: "Missing or invalid sync code" }, { status: 400 });
    }

    const [row] = await db.select().from(salonData).where(eq(salonData.syncCode, code)).limit(1);
    if (!row) {
      return Response.json({ found: false });
    }

    return Response.json({ found: true, data: row.data, updatedAt: row.updatedAt });
  }

  if (req.method === "POST") {
    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > MAX_PAYLOAD_BYTES) {
      return Response.json({ error: "Payload too large" }, { status: 413 });
    }

    let body: { code?: string; data?: unknown; updatedAt?: string };
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const code = normalizeCode(body.code ?? null);
    if (!code || body.data === undefined || !body.updatedAt) {
      return Response.json({ error: "Missing code, data, or updatedAt" }, { status: 400 });
    }

    const incomingUpdatedAt = new Date(body.updatedAt);
    if (Number.isNaN(incomingUpdatedAt.getTime())) {
      return Response.json({ error: "Invalid updatedAt" }, { status: 400 });
    }

    const [existing] = await db.select().from(salonData).where(eq(salonData.syncCode, code)).limit(1);

    if (!existing) {
      const [inserted] = await db
        .insert(salonData)
        .values({ syncCode: code, data: body.data, updatedAt: incomingUpdatedAt })
        .returning();
      return Response.json({ status: "saved", data: inserted.data, updatedAt: inserted.updatedAt });
    }

    if (incomingUpdatedAt.getTime() >= new Date(existing.updatedAt).getTime()) {
      const [updated] = await db
        .update(salonData)
        .set({ data: body.data, updatedAt: incomingUpdatedAt })
        .where(eq(salonData.syncCode, code))
        .returning();
      return Response.json({ status: "saved", data: updated.data, updatedAt: updated.updatedAt });
    }

    // Server already has a newer version — tell the client to adopt it instead of overwriting.
    return Response.json({ status: "stale", data: existing.data, updatedAt: existing.updatedAt });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/sync",
};
