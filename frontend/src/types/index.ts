export type JobStatus = "active" | "inactive";
export type RunStatus = "pending" | "running" | "success" | "failed";

export interface Job {
  id: number;
  name: string;
  description: string | null;
  command: string;
  schedule: string | null;
  status: JobStatus;
  created_at: string;
  updated_at: string;
}

export interface JobWithRuns extends Job {
  runs: JobRun[];
}

export interface JobRun {
  id: number;
  job_id: number;
  status: RunStatus;
  logs: string | null;
  started_at: string | null;
  finished_at: string | null;
  created_at: string;
}

export interface JobCreatePayload {
  name: string;
  command: string;
  description?: string;
  schedule?: string;
  status?: JobStatus;
}

export interface JobUpdatePayload {
  name?: string;
  command?: string;
  description?: string;
  schedule?: string;
  status?: JobStatus;
}
