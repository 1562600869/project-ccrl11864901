import { FetchTeamTasksResult, FetchProjectsResult } from "./types";

export async function fetchTeamTasks(teamId: string): Promise<FetchTeamTasksResult> {
  const res = await fetch(`/api/teams/${teamId}/tasks`);
  if (!res.ok) {
    return { tasks: null, error: `Failed to fetch tasks: ${res.status}` };
  }
  const tasks = await res.json();
  return { tasks, error: null };
}

export async function fetchProjects(): Promise<FetchProjectsResult> {
  const res = await fetch("/api/projects");
  if (!res.ok) {
    return { projects: null, error: `Failed to fetch projects: ${res.status}` };
  }
  const projects = await res.json();
  return { projects, error: null };
}
