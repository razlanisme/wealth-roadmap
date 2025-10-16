"use client";

import { useState } from "react";

interface Milestone {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  status: "not-started" | "in-progress" | "completed";
}

export default function RoadmapPage() {
  const [milestones] = useState<Milestone[]>([
    {
      id: "1",
      title: "Emergency Fund",
      description: "Build a 6-month emergency fund for financial security",
      targetAmount: 30000,
      currentAmount: 15000,
      targetDate: "2025-12-31",
      status: "in-progress",
    },
    {
      id: "2",
      title: "Debt Free",
      description: "Pay off all high-interest debt",
      targetAmount: 25000,
      currentAmount: 8000,
      targetDate: "2026-06-30",
      status: "in-progress",
    },
    {
      id: "3",
      title: "Investment Portfolio",
      description: "Start building a diversified investment portfolio",
      targetAmount: 50000,
      currentAmount: 0,
      targetDate: "2027-12-31",
      status: "not-started",
    },
    {
      id: "4",
      title: "Home Down Payment",
      description: "Save for a 20% down payment on a home",
      targetAmount: 100000,
      currentAmount: 0,
      targetDate: "2029-12-31",
      status: "not-started",
    },
  ]);

  const getStatusColor = (status: Milestone["status"]) => {
    switch (status) {
      case "completed":
        return "bg-success-100 text-success-700 border-success-200";
      case "in-progress":
        return "bg-primary-100 text-primary-700 border-primary-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  return (
    <div className="container py-12">
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Your Wealth Roadmap
        </h1>
        <p className="text-lg text-gray-600">
          Track your financial milestones and progress towards your goals
        </p>
      </div>

      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="btn-primary">
            <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Milestone
          </button>
          <button className="btn-secondary">
            <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Export
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {milestones.map((milestone) => {
          const progress = getProgressPercentage(milestone.currentAmount, milestone.targetAmount);

          return (
            <div key={milestone.id} className="card">
              <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{milestone.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{milestone.description}</p>
                </div>
                <span
                  className={`ml-4 rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(milestone.status)}`}
                >
                  {milestone.status === "not-started"
                    ? "Not Started"
                    : milestone.status === "in-progress"
                      ? "In Progress"
                      : "Completed"}
                </span>
              </div>

              <div className="mb-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium text-gray-900">{progress.toFixed(0)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full bg-primary-600 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>${milestone.currentAmount.toLocaleString()}</span>
                  <span>${milestone.targetAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <div className="text-sm text-gray-600">
                  Target Date:{" "}
                  <span className="font-medium text-gray-900">
                    {new Date(milestone.targetDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button className="btn-ghost px-3 py-1 text-xs">Edit</button>
                  <button className="btn-ghost px-3 py-1 text-xs text-error-600">Delete</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {milestones.length === 0 && (
        <div className="card flex flex-col items-center justify-center py-12 text-center">
          <svg
            className="mb-4 h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          <h3 className="mb-2 text-lg font-medium text-gray-900">No milestones yet</h3>
          <p className="mb-4 text-sm text-gray-600">
            Get started by adding your first financial milestone
          </p>
          <button className="btn-primary">Add Your First Milestone</button>
        </div>
      )}
    </div>
  );
}
