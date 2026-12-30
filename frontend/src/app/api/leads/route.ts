import { NextRequest, NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/schemas";
import { v4 as uuidv4 } from "uuid";
import { ACADEMY_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

/** Lead form posts into the academy CRM. Telegram channel is not a lead inbox. */
export async function GET() {
  return NextResponse.json({ ok: false }, { status: 404 });
}

const RATE_LIMIT_MAP = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 12;
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;
const RATE_LIMIT_MAP_CAP = 4000;

function clientIp(request: NextRequest): string {
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real.slice(0, 64);
  const forwarded = request.headers.get("x-forwarded-for");
  const last = forwarded?.split(",").at(-1)?.trim();
  if (last) return last.slice(0, 64);
  return "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (RATE_LIMIT_MAP.size > RATE_LIMIT_MAP_CAP) {
    for (const [key, entry] of Array.from(RATE_LIMIT_MAP.entries())) {
      if (now > entry.resetAt) RATE_LIMIT_MAP.delete(key);
    }
    if (RATE_LIMIT_MAP.size > RATE_LIMIT_MAP_CAP) RATE_LIMIT_MAP.clear();
  }

  const entry = RATE_LIMIT_MAP.get(ip);

  if (!entry || now > entry.resetAt) {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;

  entry.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip = clientIp(request);

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Слишком много запросов. Попробуйте позже." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = leadFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Некорректные данные", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (parsed.data.honeypot) {
      return NextResponse.json({ success: true, redirectUrl: "/" });
    }

    const token = uuidv4();
    const source = body.source || "unknown";

    let crmOk = false;
    try {
      const academyRes = await fetch(
        `${ACADEMY_URL.replace(/\/$/, "")}/api/leads`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: parsed.data.name,
            phone: parsed.data.phone,
            email: parsed.data.email,
            service: parsed.data.service,
            message: parsed.data.message,
            source,
            source_page: "studio",
            pageUrl: body.pageUrl,
            honeypot: parsed.data.honeypot,
          }),
        },
      );
      const academyJson = (await academyRes.json().catch(() => null)) as {
        ok?: boolean;
      } | null;
      crmOk = academyRes.ok && academyJson?.ok !== false;
      if (!crmOk) {
        console.error("[LEAD] Academy CRM rejected", academyRes.status, academyJson);
      }
    } catch (e) {
      console.error("[LEAD] Academy CRM unreachable", e);
    }

    if (!crmOk) {
      return NextResponse.json(
        {
          error:
            "Не удалось отправить заявку. Позвоните нам или напишите в Telegram — мы на связи.",
        },
        { status: 503 },
      );
    }

    console.log("[LEAD]", {
      name: parsed.data.name,
      phone: parsed.data.phone,
      source,
      timestamp: new Date().toISOString(),
    });

    const redirectUrl = `/spasibo?token=${token}&from=${encodeURIComponent(source)}`;
    return NextResponse.json({ success: true, redirectUrl });
  } catch (error) {
    console.error("[LEAD ERROR]", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
