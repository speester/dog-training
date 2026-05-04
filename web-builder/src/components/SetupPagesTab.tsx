import { useAction, useMutation } from "convex/react";
import { api } from "../convex/api";
import type { Doc, Id } from "../convex/dataModel";
import { useRef, useState } from "react";
import { CORE_FIELD_KEYS, FIELD_LABELS } from "../coreFields";
import { OPENAI_MODEL_OPTIONS, formatModelLabel } from "../openaiModels";
import { resolvePromptTemplate } from "../resolvePrompt";

type Core = Doc<"projectData">["core"];

type Props = {
  userId: string;
  projectId: Id<"projects">;
  core: Core;
  pagesPrompt: string;
  selectedModelId: string;
  lastResultJson?: string;
  lastRunError?: string;
  lastRunAt?: number;
};

export function SetupPagesTab({
  userId,
  projectId,
  core,
  pagesPrompt,
  selectedModelId,
  lastResultJson,
  lastRunError,
  lastRunAt,
}: Props) {
  const updateSetup = useMutation(api.projects.updateSetup);
  const generatePages = useAction(api.pagesAgent.generatePages);

  const [prompt, setPrompt] = useState(pagesPrompt);
  const [modelId, setModelId] = useState(selectedModelId);
  const [insertKey, setInsertKey] = useState<string>(CORE_FIELD_KEYS[0]);
  const [running, setRunning] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const persistSetup = async (nextPrompt: string, nextModel: string) => {
    await updateSetup({
      userId,
      projectId,
      pagesPrompt: nextPrompt,
      selectedModelId: nextModel,
    });
  };

  const onPromptChange = (value: string) => {
    setPrompt(value);
    void persistSetup(value, modelId);
  };

  const onModelChange = (value: string) => {
    setModelId(value);
    void persistSetup(prompt, value);
  };

  const insertPlaceholder = () => {
    const ta = textareaRef.current;
    const token = `{{${insertKey}}}`;
    if (!ta) {
      const next = `${prompt}${prompt && !prompt.endsWith(" ") ? " " : ""}${token}`;
      onPromptChange(next);
      return;
    }
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const next = prompt.slice(0, start) + token + prompt.slice(end);
    onPromptChange(next);
    requestAnimationFrame(() => {
      ta.focus();
      const pos = start + token.length;
      ta.setSelectionRange(pos, pos);
    });
  };

  const resolved = resolvePromptTemplate(prompt, core as Record<string, string>);
  const resolvedPreview =
    resolved.length > 2000 ? `${resolved.slice(0, 2000)}…` : resolved;

  const handleRun = async () => {
    setLocalError(null);
    setRunning(true);
    try {
      await generatePages({
        userId,
        projectId,
        resolvedPrompt: resolved,
        modelId,
      });
    } catch (e) {
      setLocalError(e instanceof Error ? e.message : String(e));
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="setup-tab">
      <div className="setup-substep card">
        <h2 className="section-title">Step 1 — Pages to create</h2>
        <p className="muted">
          Write instructions for the AI. Insert{" "}
          <code>{"{{fieldName}}"}</code> placeholders from your core variables;
          they are replaced before the model runs.
        </p>

        <div className="field-row">
          <label className="field-inline grow">
            <span className="label">Insert variable</span>
            <select
              className="select"
              value={insertKey}
              onChange={(e) => setInsertKey(e.target.value)}
            >
              {CORE_FIELD_KEYS.map((k) => (
                <option key={k} value={k}>
                  {FIELD_LABELS[k]} ({k})
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="btn btn-secondary align-end"
            onClick={insertPlaceholder}
          >
            Insert into prompt
          </button>
        </div>

        <label className="field">
          <span className="label">Prompt</span>
          <textarea
            ref={textareaRef}
            className="textarea"
            rows={10}
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder={`Example: Propose a sitemap for {{businessName}} in {{city}}, {{country}}. Tone: {{brandTone}}. Avoid: {{wordsToAvoid}}.`}
          />
        </label>

        <label className="field">
          <span className="label">Model & pricing (USD per 1M tokens)</span>
          <select
            className="select"
            value={modelId}
            onChange={(e) => onModelChange(e.target.value)}
          >
            {OPENAI_MODEL_OPTIONS.map((m) => (
              <option key={m.id} value={m.id}>
                {formatModelLabel(m)}
              </option>
            ))}
          </select>
        </label>

        <details className="details-card">
          <summary>Resolved prompt preview</summary>
          <pre className="pre-block">{resolvedPreview || "(empty)"}</pre>
        </details>

        <button
          type="button"
          className="btn btn-primary"
          disabled={running}
          onClick={() => void handleRun()}
        >
          {running ? "Generating…" : "Generate pages with AI"}
        </button>

        {(localError || lastRunError) && (
          <div className="alert alert-error" role="alert">
            {localError ?? lastRunError}
          </div>
        )}

        {lastResultJson ? (
          <div className="result-block">
            <h3 className="result-title">Last result</h3>
            {lastRunAt ? (
              <p className="muted small">
                {new Date(lastRunAt).toLocaleString()}
              </p>
            ) : null}
            <pre className="pre-block">{lastResultJson}</pre>
          </div>
        ) : (
          <p className="muted small">
            Results appear here after a successful run. Set{" "}
            <code>OPENAI_API_KEY</code> in the Convex dashboard for the agent
            action.
          </p>
        )}
      </div>
    </div>
  );
}
