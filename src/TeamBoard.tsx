import React, { useState, useEffect, useCallback } from "react";
import { Task } from "./types";
import { fetchTeamTasks } from "./api";

interface TeamBoardProps {
  teamId: string;
}

export function TeamBoard({ teamId }: TeamBoardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchTeamTasks(teamId).then(({ tasks, error }) => {
      if (cancelled) return;
      if (error) {
        setError(error);
      } else {
        setTasks(tasks ?? []);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [teamId, retryCount]);

  const retry = useCallback(() => setRetryCount((c) => c + 1), []);

  if (loading) {
    return <div className="team-board-loading">Loading tasks...</div>;
  }

  if (error) {
    return (
      <div className="team-board-error">
        <p>Error: {error}</p>
        <button onClick={retry}>Retry</button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return <div className="team-board-empty">No tasks found for this team.</div>;
  }

  return (
    <div className="team-board">
      <h2>Team Tasks</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={`task-item task-${task.status}`}>
            <span className="task-title">{task.title}</span>
            <span className="task-assignee">{task.assignee}</span>
            <span className="task-status">{task.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
