import { FetchTeamTasksResult, FetchProjectsResult } from "./types";

export async function fetchTeamTasks(
  projectId: string
): Promise<FetchTeamTasksResult> {
  try {
    const response = await fetch(`/api/teams/tasks?projectId=${encodeURIComponent(projectId)}`);
    if (!response.ok) {
      return { tasks: null, error: `Failed to fetch tasks (${response.status})` };
    }
    const tasks = await response.json();
    return { tasks, error: null };
  } catch (err) {
    return {
      tasks: null,
      error: err instanceof Error ? err.message : "Unknown error fetching tasks",
    };
  }
}

export async function fetchProjects(): Promise<FetchProjectsResult> {
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) {
      return { projects: null, error: `Failed to fetch projects (${response.status})` };
    }
    const projects = await response.json();
    return { projects, error: null };
  } catch (err) {
    return {
      projects: null,
      error: err instanceof Error ? err.message : "Unknown error fetching projects",
    };
  }
}
