import React, { useState, useEffect } from "react";
import { Project } from "./types";
import { fetchProjects } from "./api";

interface ProjectSelectorProps {
  onSelect: (projectId: string) => void;
}

export function ProjectSelector({ onSelect }: ProjectSelectorProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProjects = () => {
    setLoading(true);
    setError(null);

    fetchProjects().then(({ projects, error }) => {
      if (error) {
        setError(error);
      } else {
        setProjects(projects ?? []);
      }
      setLoading(false);
    });
  };

  useEffect(() => {
    loadProjects();
  }, []);

  if (loading) {
    return <div className="project-selector-loading">Loading projects...</div>;
  }

  if (error) {
    return (
      <div className="project-selector-error">
        <p>Error: {error}</p>
        <button onClick={loadProjects}>Retry</button>
      </div>
    );
  }

  return (
    <select
      className="project-selector"
      defaultValue=""
      onChange={(e) => onSelect(e.target.value)}
    >
      <option value="" disabled>
        Select a project
      </option>
      {projects.map((p) => (
        <option key={p.id} value={p.id}>
          {p.name}
        </option>
      ))}
    </select>
  );
}
