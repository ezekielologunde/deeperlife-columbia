import { headers } from "next/headers";
import { getCloudflareContext } from "@opennextjs/cloudflare";

type Limiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

/** True when one visitor is sending too many forms. Lets them through if unsure. */
export async function tooMany(): Promise<boolean> {
  try {
    const ip = (await headers()).get("cf-connecting-ip");
    const { env } = getCloudflareContext();
    const limiter = (env as unknown as { FORM_LIMIT: Limiter }).FORM_LIMIT;
    return Boolean(ip) && !(await limiter.limit({ key: ip! })).success;
  } catch {
    return false;
  }
}
