import { EXPERIENCES } from "@/data/experiences";

// Years of experience from the Experience data; entries with
// includeInYOE === false (contract work) are left out.
export function calculateYOE(): string {
  const now = new Date();
  let totalMonths = 0;

  for (const exp of EXPERIENCES) {
    if (exp.includeInYOE === false) continue;
    const end = exp.endDate ?? now;
    const months =
      (end.getFullYear() - exp.startDate.getFullYear()) * 12 +
      (end.getMonth() - exp.startDate.getMonth());
    totalMonths += Math.max(0, months);
  }

  return (totalMonths / 12).toFixed(0);
}
