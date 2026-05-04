# Site builder (Convex + Vite)

Multi-project website builder UI with Convex backend.

## Setup

1. Install dependencies (from `web-builder/`):

   ```bash
   npm install
   ```

2. Configure Convex (interactive login required once):

   ```bash
   npx convex dev
   ```

   This creates `.env.local` with `CONVEX_DEPLOYMENT` and prints `VITE_CONVEX_URL` for the frontend.

3. Add `VITE_CONVEX_URL` to `web-builder/.env.local`:

   ```bash
   VITE_CONVEX_URL=https://YOUR_DEPLOYMENT.convex.cloud
   ```

4. Set **`OPENAI_API_KEY`** in the Convex dashboard (Settings → Environment Variables) so **Setup → Pages to create** can call the OpenAI Agents SDK.

5. Run the app:

   ```bash
   npm run dev
   ```

After schema or function changes, run `npx convex dev` again so `convex/_generated/` stays in sync (or overwrite manually if needed).

## Single-user projects

The client generates a stable **local user id** (localStorage) until you add Convex Auth. All projects are scoped by that id.
