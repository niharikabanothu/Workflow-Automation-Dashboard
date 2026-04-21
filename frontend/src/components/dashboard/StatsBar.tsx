import type { Job } from "@/types";

export function StatsBar({ jobs }: { jobs: Job[] }) {
  const active = jobs.filter((j) => j.status === "active").length;
  const inactive = jobs.filter((j) => j.status === "inactive").length;

  const stats = [
    { label: "Total Jobs", value: jobs.length },
    { label: "Active", value: active },
    { label: "Inactive", value: inactive },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mb-2">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-secondary rounded-lg p-4 text-center"
        >
          <p className="text-2xl font-semibold">{s.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
