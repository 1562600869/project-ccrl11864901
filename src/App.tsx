import React, { useState } from "react";
import { ProjectSelector } from "./components/ProjectSelector";
import { TeamBoard } from "./components/TeamBoard";

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState("");

  return (
    <div className="app">
      <h1>Team Board</h1>
      <ProjectSelector
        selectedProjectId={selectedProjectId}
        onSelect={setSelectedProjectId}
      />
      {selectedProjectId && <TeamBoard projectId={selectedProjectId} />}
    </div>
  );
}
