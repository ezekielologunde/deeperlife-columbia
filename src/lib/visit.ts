export type VisitValues = {
  name: string;
  email: string;
  phone: string;
  date: string;
  party: string;
  meet: boolean;
  note: string;
};

/** Read the visit form, trimming and capping every field. */
export function readVisit(formData: FormData): VisitValues {
  const text = (key: string, max: number) =>
    String(formData.get(key) ?? "").trim().slice(0, max);
  const date = text("date", 10);
  return {
    name: text("name", 100),
    email: text("email", 200),
    phone: text("phone", 40),
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "",
    party: text("party", 100),
    meet: formData.get("meet") === "on",
    note: text("note", 1000),
  };
}

/** The message the church team reads in the admin area. */
export function visitBody(v: VisitValues): string {
  return [
    v.date ? `Coming on: ${v.date}` : "Coming on: not said",
    v.party && `Who is coming: ${v.party}`,
    v.meet ? "Please have someone meet me at the door." : "",
    v.note && `Note: ${v.note}`,
  ]
    .filter(Boolean)
    .join("\n");
}
