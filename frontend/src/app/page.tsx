"use client";

import { useEffect, useState } from "react";
import { PlusCircle, RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import type { Job, JobCreatePayload } from "@/types";
import { JobCard } from "@/components/dashboard/JobCard";
import { JobFormModal } from "@/components/dashboard/JobFormModal";
import { StatsBar } from "@/components/dashboard/StatsBar";

export default function HomePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.jobs.list();
      setJobs(data);
    } catch (e) {
      setError("Failed to fetch jobs. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleCreate = async (payload: JobCreatePayload) => {
    await api.jobs.create(payload);
    setShowForm(false);
    fetchJobs();
  };

  const handleDelete = async (id: number) => {
    await api.jobs.delete(id);
    fetchJobs();
  };

  const handleTrigger = async (id: number) => {
    await api.jobs.trigger(id);
    fetchJobs();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Automation Jobs</h2>
          <p className="text-muted-foreground text-sm mt-1">
            Create, monitor and trigger your automation workflows
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchJobs}
            className="flex items-center gap-2 px-3 py-2 text-sm border rounded-md hover:bg-secondary transition-colors"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
          >
            <PlusCircle size={14} />
            New Job
          </button>
        </div>
      </div>

      <StatsBar jobs={jobs} />

      {error && (
        <div className="mt-4 p-4 border border-destructive/50 bg-destructive/10 text-destructive rounded-md text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-10 text-center text-muted-foreground">Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div className="mt-10 text-center text-muted-foreground">
          No jobs yet. Create your first automation job.
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onDelete={handleDelete}
              onTrigger={handleTrigger}
            />
          ))}
        </div>
      )}

      {showForm && (
        <JobFormModal onSubmit={handleCreate} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}
