import { useMutation } from "convex/react";
import { api } from "../convex/api";
import type { Doc, Id } from "../convex/dataModel";
import { useState } from "react";
import { CORE_FIELD_KEYS, FIELD_LABELS, FIELD_SECTIONS } from "../coreFields";

type Core = Doc<"projectData">["core"];

type Props = {
  userId: string;
  projectId: Id<"projects">;
  initialCore: Core;
  projectName: string;
  onRename: (name: string) => void;
};

export function CoreBusinessTab({
  userId,
  projectId,
  initialCore,
  projectName,
  onRename,
}: Props) {
  const updateCore = useMutation(api.projects.updateCore);
  const [core, setCore] = useState<Core>(initialCore);
  const [saved, setSaved] = useState(false);
  const [renameDraft, setRenameDraft] = useState(projectName);

  const persist = async (next: Core) => {
    await updateCore({ userId, projectId, core: next });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  };

  const updateField = (key: keyof Core, value: string) => {
    setCore((prev) => {
      const next = { ...prev, [key]: value };
      void persist(next);
      return next;
    });
  };

  return (
    <div className="core-tab">
      <div className="card toolbar">
        <label className="field-inline">
          <span className="label">Project name</span>
          <input
            className="input"
            value={renameDraft}
            onChange={(e) => setRenameDraft(e.target.value)}
            onBlur={() => {
              if (renameDraft.trim() && renameDraft !== projectName) {
                onRename(renameDraft.trim());
              }
            }}
          />
        </label>
        {saved ? <span className="saved-pill">Saved</span> : null}
      </div>

      {FIELD_SECTIONS.map((section) => (
        <section key={section.title} className="card section-card">
          <h2 className="section-title">{section.title}</h2>
          <div className="field-grid">
            {section.keys.map((key) => (
              <label key={key} className="field">
                <span className="label">{FIELD_LABELS[key]}</span>
                {key === "colourPaletteCss" ||
                key === "googleMapsEmbed" ||
                key === "puppyPricingData" ||
                key === "internalLinkImages" ? (
                  <textarea
                    className="textarea textarea-mono"
                    rows={
                      key === "colourPaletteCss"
                        ? 14
                        : key === "googleMapsEmbed"
                          ? 5
                          : 10
                    }
                    value={core[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                    spellCheck={false}
                  />
                ) : (
                  <input
                    className="input"
                    type="text"
                    value={core[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                  />
                )}
              </label>
            ))}
          </div>
        </section>
      ))}

      <p className="muted small key-reference">
        Insert variables in Setup using{" "}
        <code>
          {`{{`}
          {CORE_FIELD_KEYS[0]}
          {`}}`}
        </code>{" "}
        syntax.
      </p>
    </div>
  );
}
