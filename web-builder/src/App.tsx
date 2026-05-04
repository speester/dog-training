import { ConvexProvider, ConvexReactClient } from "convex/react";
import { AppShell } from "./components/AppShell";

const url = import.meta.env.VITE_CONVEX_URL as string | undefined;

const convex = url ? new ConvexReactClient(url) : null;

export default function App() {
  if (!convex || !url) {
    return (
      <div className="env-missing">
        <h1>Convex URL missing</h1>
        <p>
          Create <code>web-builder/.env.local</code> with{" "}
          <code>VITE_CONVEX_URL=https://&lt;your-deployment&gt;.convex.cloud</code>{" "}
          (from <code>npx convex dev</code>).
        </p>
      </div>
    );
  }

  return (
    <ConvexProvider client={convex}>
      <AppShell />
    </ConvexProvider>
  );
}
