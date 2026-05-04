import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/api";
import type { Id } from "../convex/dataModel";
import { useMemo, useState } from "react";
import { getOrCreateUserId } from "../userId";
import { CoreBusinessTab } from "./CoreBusinessTab";
import { SetupPagesTab } from "./SetupPagesTab";

export function AppShell() {
  const userId = useMemo(() => getOrCreateUserId(), []);
  const projects = useQuery(api.projects.list, { userId });
  const [selectedId, setSelectedId] = useState<Id<"projects"> | null>(null);
  const [newName, setNewName] = useState("");
  const createProject = useMutation(api.projects.create);
  const renameProject = useMutation(api.projects.rename);
  const deleteProject = useMutation(api.projects.remove);

  const resolvedProjectId = useMemo(() => {
    if (!projects || projects.length === 0) return null;
    if (selectedId && projects.some((p) => p._id === selectedId)) {
      return selectedId;
    }
    return projects[0]._id;
  }, [projects, selectedId]);

  const loaded = useQuery(
    api.projects.getWithData,
    resolvedProjectId ? { userId, projectId: resolvedProjectId } : "skip",
  );

  const handleCreate = async () => {
    const id = await createProject({
      userId,
      name: newName.trim() || "New project",
    });
    setNewName("");
    setSelectedId(id);
  };

  const handleDelete = async () => {
    if (!resolvedProjectId) return;
    if (!confirm("Delete this project and all its data?")) return;
    await deleteProject({ userId, projectId: resolvedProjectId });
    setSelectedId(null);
  };

  const mainTab = useMainTab();

  if (projects === undefined) {
    return <div className="loading">Loading projects…</div>;
  }

  const selectValue = resolvedProjectId ?? "";

  return (
    <div className="app-root">
      <header className="top-bar">
        <div className="brand">
          <span className="brand-mark" aria-hidden />
          <div>
            <h1>Site builder</h1>
            <p className="muted small">Step 1 — core variables & pages setup</p>
          </div>
        </div>
        <div className="project-controls">
          <label className="sr-only" htmlFor="project-select">
            Project
          </label>
          <select
            id="project-select"
            className="select"
            value={selectValue}
            onChange={(e) => {
              const v = e.target.value as Id<"projects">;
              setSelectedId(v || null);
            }}
          >
            {projects.length === 0 ? (
              <option value="">No projects yet</option>
            ) : (
              projects.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))
            )}
          </select>
          <input
            className="input"
            placeholder="New project name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void handleCreate()}
          />
          <button type="button" className="btn btn-secondary" onClick={() => void handleCreate()}>
            New project
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={!resolvedProjectId}
            onClick={() => void handleDelete()}
          >
            Delete
          </button>
        </div>
      </header>

      {!resolvedProjectId ? (
        <div className="empty-state card">
          <p>Create your first project to begin.</p>
        </div>
      ) : loaded === undefined ? (
        <div className="loading card">Loading project…</div>
      ) : loaded === null ? (
        <div className="empty-state card">
          <p>Project not found. Choose another.</p>
        </div>
      ) : (
        <>
          <nav className="tab-bar" aria-label="Primary">
            <button
              type="button"
              className={`tab ${mainTab.tab === "core" ? "active" : ""}`}
              onClick={() => mainTab.setTab("core")}
            >
              Core business variables
            </button>
            <button
              type="button"
              className={`tab ${mainTab.tab === "setup" ? "active" : ""}`}
              onClick={() => mainTab.setTab("setup")}
            >
              Setup
            </button>
          </nav>

          {mainTab.tab === "setup" ? (
            <div className="subtab-bar" role="tablist" aria-label="Setup steps">
              <span className="subtab active" role="tab" aria-selected>
                Step 1 — Pages to create
              </span>
            </div>
          ) : null}

          {mainTab.tab === "core" && loaded.data ? (
            <CoreBusinessTab
              key={`${resolvedProjectId}-${loaded.project.name}`}
              userId={userId}
              projectId={resolvedProjectId}
              initialCore={loaded.data.core}
              projectName={loaded.project.name}
              onRename={(name) =>
                void renameProject({ userId, projectId: resolvedProjectId, name })
              }
            />
          ) : null}

          {mainTab.tab === "setup" && loaded.data ? (
            <SetupPagesTab
              key={resolvedProjectId}
              userId={userId}
              projectId={resolvedProjectId}
              core={loaded.data.core}
              pagesPrompt={loaded.data.pagesPrompt}
              selectedModelId={loaded.data.selectedModelId}
              lastResultJson={loaded.data.lastPagesResultJson}
              lastRunError={loaded.data.lastRunError}
              lastRunAt={loaded.data.lastRunAt}
            />
          ) : null}
        </>
      )}
    </div>
  );
}

function useMainTab() {
  const [tab, setTab] = useState<"core" | "setup">("core");
  return { tab, setTab };
}
