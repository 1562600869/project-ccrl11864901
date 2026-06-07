import React, { useEffect, useState, useCallback } from "react";
import { Task } from "../types";
import { fetchTeamTasks } from "../api";

interface TeamBoardProps {
  projectId: string;
}

export function TeamBoard({ projectId }: TeamBoardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await fetchTeamTasks(projectId);

    if (result.error) {
      setError(result.error);
      setTasks([]);
    } else {
      setTasks(result.tasks ?? []);
    }

    setLoading(false);
  }, [projectId]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (loading) {
    return (
      <div className="team-board team-board--loading" role="status">
        <div className="spinner" aria-hidden="true" />
        <span>Loading tasks…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="team-board team-board--error" role="alert">
        <p className="error-message">Failed to load tasks: {error}</p>
        <button onClick={loadTasks} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="team-board team-board--empty">
        <p>No tasks found for this project.</p>
      </div>
    );
  }

  return (
    <div className="team-board">
      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Assignee</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className={`task-row task-row--${task.status}`}>
              <td>{task.title}</td>
              <td>{task.assignee}</td>
              <td>{formatStatus(task.status)}</td>
              <td>{task.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatStatus(status: Task["status"]): string {
  switch (status) {
    case "todo":
      return "To Do";
    case "in_progress":
      return "In Progress";
    case "done":
      return "Done";
  }
}
