import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ACADEMY_URL } from "@/lib/constants";

export default async function StudioAdminRedirectPage() {
  const host = (await headers()).get("host")?.split(":")[0] ?? "";
  const local = host === "localhost" || host === "127.0.0.1";
  const origin = local
    ? `http://${host}:3000`
    : ACADEMY_URL.replace(/\/$/, "");
  redirect(`${origin}/admin/studio`);
}
