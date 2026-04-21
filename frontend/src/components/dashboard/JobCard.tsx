"use client";

import Link from "next/link";
import { Play, Trash2, Clock } from "lucide-react";
import type { Job } from "@/types";
import { formatDate } from "@/lib/utils";

interface Props {
  job: Job;
  onDelete: (id: number) => void;
  onTrigger: (id: number) => void;
}

export function JobCard({ job, onDelete, onTrigger }: Props) {
  return (
    <div className="border rounded-lg p-5 flex flex-col gap-3 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <Link
          href={`/jobs/${job.id}`}
          className="font-medium hover:underline underline-offset-2"
        >
          {job.name}
        </Link>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            job.status === "active"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {job.status}
        </span>
      </div>

      {job.description && (
        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>
      )}

      <pre className="text-xs font-mono bg-secondary rounded p-2 overflow-x-auto">
        {job.command}
      </pre>

      {job.schedule && (
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock size={11} />
          {job.schedule}
        </div>
      )}

      <div className="text-xs text-muted-foreground">
        Created {formatDate(job.created_at)}
      </div>

      <div className="flex gap-2 pt-1">
        <button
          onClick={() => onTrigger(job.id)}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs border rounded hover:bg-secondary transition-colors"
        >
          <Play size={11} /> Run
        </button>
        <button
          onClick={() => onDelete(job.id)}
          className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs border border-destructive/40 text-destructive rounded hover:bg-destructive/10 transition-colors"
        >
          <Trash2 size={11} />
        </button>
      </div>
    </div>
  );
}
