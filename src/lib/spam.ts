/** Most form emails the inbox gets in 24 hours. Entries are always saved. */
export const DAILY_EMAIL_CAP = 30;

const LINK = /(https?:\/\/(?:www\.)?|www\.|\[url|<a\s)/gi;

/** Entries that look like advertising are saved but not emailed. */
export function looksLikeSpam(fields: Record<string, string | undefined>) {
  const { Name = "", ...rest } = fields;
  if (Name.match(LINK)) return true;
  return (Object.values(rest).join(" ").match(LINK)?.length ?? 0) > 2;
}

type Flag = { get(): Promise<unknown>; set(): Promise<unknown> };

/**
 * Past the daily cap, one "paused" notice goes out in place of the entries.
 * The flag, not an exact count, remembers it, so entries that arrive together
 * cannot skip the notice. If the flag cannot be read, the notice is sent.
 */
export async function emailDecision(entriesToday: number, warned: Flag) {
  if (entriesToday <= DAILY_EMAIL_CAP) return "send" as const;
  if (await warned.get().catch(() => null)) return "skip" as const;
  await warned.set().catch(() => {});
  return "notice" as const;
}
