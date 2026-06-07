import React, { useEffect, useState, useCallback } from "react";
import { Project } from "../types";
import { fetchProjects } from "../api";

interface ProjectSelectorProps {
  selectedProjectId: string;
  onSelect: (projectId: string) => void;
}

export function ProjectSelector({
  selectedProjectId,
  onSelect,
}: ProjectSelectorProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await fetchProjects();

    if (result.error) {
      setError(result.error);
      setProjects([]);
    } else {
      setProjects(result.projects ?? []);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  if (loading) {
    return (
      <div className="project-selector project-selector--loading" role="status">
        <div className="spinner" aria-hidden="true" />
        <span>Loading projects…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="project-selector project-selector--error" role="alert">
        <p className="error-message">Failed to load projects: {error}</p>
        <button onClick={loadProjects} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="project-selector project-selector--empty">
        <p>No projects available.</p>
      </div>
    );
  }

  return (
    <div className="project-selector">
      <label htmlFor="project-select">Project</label>
      <select
        id="project-select"
        value={selectedProjectId}
        onChange={(e) => onSelect(e.target.value)}
      >
        <option value="" disabled>
          Select a project
        </option>
        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
          </option>
        ))}
      </select>
    </div>
  );
}
