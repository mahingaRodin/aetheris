import { plans, services } from "./commerce";
export const types = [
  "Freelance Project",
  "Monthly Maintenance",
  "Full-Time Employment",
  "Contract Employment",
  "Technical Consultation",
  "Collaboration",
  "Other",
];
export const budgets = [
  "Under $100",
  "$100 – $250",
  "$250 – $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
  "Let's discuss",
];
export type Field = {
  name: string;
  label: string;
  optional?: boolean;
  options?: string[];
  long?: boolean;
};
export function fields(type: string): Field[] {
  const extra: Field[] =
    type === types[0]
      ? [
          {
            name: "service",
            label: "Service required",
            options: [...services.map((s) => s.title), "Help me choose"],
          },
          { name: "budget", label: "Estimated budget (USD)", options: budgets },
          { name: "timeline", label: "Preferred timeline" },
        ]
      : type === types[1]
        ? [
            {
              name: "plan",
              label: "Maintenance plan",
              options: [
                ...plans.map((p) => p.name + " — $" + p.price + "/month"),
                "Custom Support",
              ],
            },
          ]
        : type.endsWith("Employment")
          ? [
              { name: "position", label: "Position" },
              {
                name: "arrangement",
                label: "Work arrangement",
                options: ["Remote", "Hybrid", "Onsite"],
              },
              {
                name: "vacancy",
                label: "Job description or vacancy URL",
                long: true,
              },
              {
                name: "compensation",
                label: "Compensation range",
                optional: true,
              },
            ]
          : [];
  return [
    { name: "name", label: "Full name" },
    { name: "email", label: "Email address" },
    { name: "company", label: "Company", optional: true },
    { name: "type", label: "Enquiry type", options: types },
    ...extra,
    {
      name: "message",
      label: type === types[0] ? "Project description and message" : "Message",
      long: true,
    },
  ];
}
export function validate(raw: Record<string, unknown>) {
  if (typeof raw?.type !== "string" || !types.includes(raw.type) || raw.website)
    return null;
  const lines = [];
  for (const f of fields(raw.type)) {
    const value = raw[f.name] ?? "";
    if (
      typeof value !== "string" ||
      value.length > (f.long ? 4000 : 200) ||
      (!f.optional && !value.trim()) ||
      (!f.long && /[\r\n]/.test(value)) ||
      value.includes("\0") ||
      (f.options && !f.options.includes(value)) ||
      (f.name === "email" &&
        !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value))
    )
      return null;
    if (value.trim()) lines.push(f.label + ": " + value.trim());
  }
  return {
    text: lines.join("\n\n"),
    subject: "Portfolio · " + raw.type,
    reply_to: String(raw.email).trim(),
  };
}
