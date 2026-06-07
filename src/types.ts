export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
}

export interface Project {
  id: string;
  name: string;
}

export interface FetchTeamTasksResult {
  tasks: Task[] | null;
  error: string | null;
}

export interface FetchProjectsResult {
  projects: Project[] | null;
  error: string | null;
}
