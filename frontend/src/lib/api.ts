import type {
  Job,
  JobWithRuns,
  JobRun,
  JobCreatePayload,
  JobUpdatePayload,
} from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  jobs: {
    list: (): Promise<Job[]> => request("/api/jobs/"),

    create: (payload: JobCreatePayload): Promise<Job> =>
      request("/api/jobs/", {
        method: "POST",
        body: JSON.stringify(payload),
      }),

    get: (id: number): Promise<JobWithRuns> => request(`/api/jobs/${id}`),

    update: (id: number, payload: JobUpdatePayload): Promise<Job> =>
      request(`/api/jobs/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),

    delete: (id: number): Promise<void> =>
      request(`/api/jobs/${id}`, { method: "DELETE" }),

    trigger: (id: number): Promise<JobRun> =>
      request(`/api/jobs/${id}/trigger`, { method: "POST" }),

    runs: (id: number): Promise<JobRun[]> => request(`/api/jobs/${id}/runs`),
  },

  runs: {
    get: (id: number): Promise<JobRun> => request(`/api/runs/${id}`),
  },
};
