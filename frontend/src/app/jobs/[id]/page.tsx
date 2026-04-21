"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Play, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import type { JobWithRuns, JobRun } from "@/types";
import { RunStatusBadge } from "@/components/dashboard/RunStatusBadge";
import { formatDate, durationMs } from "@/lib/utils";

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [job, setJob] = useState<JobWithRuns | null>(null);
  const [triggering, setTriggering] = useState(false);

  const fetchJob = async () => {
    const data = await api.jobs.get(Number(id));
    setJob(data);
  };

  useEffect(() => {
    fetchJob();
  }, [id]);

  const handleTrigger = async () => {
    setTriggering(true);
    await api.jobs.trigger(Number(id));
    await fetchJob();
    setTriggering(false);
  };

  const handleDelete = async () => {
    if (!confirm("Delete this job?")) return;
    await api.jobs.delete(Number(id));
    router.push("/");
  };

  if (!job) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div className="max-w-3xl">
      <button
        onClick={() => router.push("/")}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft size={14} /> Back to jobs
      </button>

      <div className="border rounded-lg p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold">{job.name}</h2>
            {job.description && (
              <p className="text-muted-foreground text-sm mt-1">{job.description}</p>
            )}
          </div>
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${
              job.status === "active"
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {job.status}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Command</span>
            <pre className="mt-1 bg-secondary p-2 rounded text-xs font-mono overflow-x-auto">
              {job.command}
            </pre>
          </div>
          <div>
            <span className="text-muted-foreground">Schedule</span>
            <p className="mt-1 font-mono text-xs">{job.schedule ?? "Manual only"}</p>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={handleTrigger}
            disabled={triggering}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:opacity-90 disabled:opacity-50"
          >
            <Play size={13} />
            {triggering ? "Running..." : "Trigger Now"}
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 text-sm border border-destructive/50 text-destructive rounded-md hover:bg-destructive/10"
          >
            <Trash2 size={13} />
            Delete Job
          </button>
        </div>
      </div>

      <h3 className="text-lg font-medium mb-3">Run History</h3>
      {job.runs.length === 0 ? (
        <p className="text-muted-foreground text-sm">No runs yet.</p>
      ) : (
        <div className="space-y-3">
          {job.runs.map((run: JobRun) => (
            <div key={run.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <RunStatusBadge status={run.status} />
                <div className="text-xs text-muted-foreground">
                  {formatDate(run.created_at)} · {durationMs(run.started_at, run.finished_at)}
                </div>
              </div>
              {run.logs && (
                <pre className="bg-secondary text-xs font-mono p-3 rounded overflow-x-auto whitespace-pre-wrap max-h-40">
                  {run.logs}
                </pre>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
