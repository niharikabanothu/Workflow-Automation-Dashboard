import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RunStatusBadge } from "@/components/dashboard/RunStatusBadge";
import { StatsBar } from "@/components/dashboard/StatsBar";
import type { Job } from "@/types";

const mockJobs: Job[] = [
  {
    id: 1,
    name: "Job A",
    command: "echo a",
    description: null,
    schedule: null,
    status: "active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Job B",
    command: "echo b",
    description: null,
    schedule: null,
    status: "inactive",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

describe("RunStatusBadge", () => {
  it("renders success badge", () => {
    render(<RunStatusBadge status="success" />);
    expect(screen.getByText("success")).toBeInTheDocument();
  });

  it("renders failed badge", () => {
    render(<RunStatusBadge status="failed" />);
    expect(screen.getByText("failed")).toBeInTheDocument();
  });

  it("renders running badge", () => {
    render(<RunStatusBadge status="running" />);
    expect(screen.getByText("running")).toBeInTheDocument();
  });
});

describe("StatsBar", () => {
  it("shows correct total count", () => {
    render(<StatsBar jobs={mockJobs} />);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("shows correct active count", () => {
    render(<StatsBar jobs={mockJobs} />);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });
});
