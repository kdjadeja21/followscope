# FollowScope

**FollowScope** is a client-only web app that analyzes your official Instagram data export: upload your **followers** and **following** JSON files and see who does not follow you back, with search, sorting, and lightweight visit tracking—**without logging in** and **without sending your lists to a server**.

## What it does

- Parses Instagram’s exported JSON for followers (array format) and following (`relationships_following` object shape).
- Computes **accounts you follow who do not follow you back**, plus full **Followers** and **Following** lists for browsing.
- Persists the session in **browser localStorage** (with a “Clear data” option) so you can return without re-uploading until you clear storage or use another browser/device.

## Privacy

- Processing happens **in your browser**. There is no Instagram login and no backend that receives your export files.
- Data is stored **locally** under the key `followscope_session_v1` (see `lib/storage.ts`). Use “Clear data” in the app header to remove it from this browser.

## Tech stack

| Area | Choice |
|------|--------|
| Framework | [Next.js](https://nextjs.org) 16 (App Router) |
| UI | React 19, [Tailwind CSS](https://tailwindcss.com) 4, [Base UI](https://base-ui.com/) / shadcn-style primitives (`components/ui/`) |
| State | [Zustand](https://zustand-demo.pmnd.rs/) (`store/use-follow-store.ts`) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Lists | [react-window](https://github.com/bvaughn/react-window) for large profile lists |

## Routes

| Path | Purpose |
|------|---------|
| [`/`](app/page.tsx) | Main app: upload JSON, dashboard, results |
| [`/landing-page`](app/landing-page/page.tsx) | Marketing landing (features, FAQ, screenshots, CTA) |
| [`/how-to-use`](app/how-to-use/page.tsx) | How to export Instagram data and use the files here |

## Getting started

**Requirements:** Node.js 20+ recommended (aligns with `@types/node` in the project).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the main app. The landing page is at [http://localhost:3000/landing-page](http://localhost:3000/landing-page).

Other scripts:

```bash
npm run build   # production build
npm run start   # run production server (after build)
npm run lint    # ESLint
```

## Project layout (high level)

```
app/
  page.tsx              # Dashboard (upload + results)
  layout.tsx            # Root layout, metadata, theme provider
  landing-page/         # Marketing page
  how-to-use/           # Export instructions
components/
  upload-section.tsx    # JSON file pickers + parse/submit
  result-dashboard.tsx  # Tabs, search, sort, progress
  profile-list.tsx      # Virtualized list + profile rows
  landing/              # Landing sections (hero, FAQ, etc.)
lib/
  instagram.ts          # Parse followers/following JSON, compute “not following back”
  storage.ts            # localStorage session load/save/clear
  sort-profiles.ts      # Search filter + sort options
store/
  use-follow-store.ts   # App state + persistence hooks
```

## Data format

The parser in `lib/instagram.ts` expects:

- **Followers:** a JSON **array** of objects with `string_list_data` (and optional `title`) compatible with Instagram’s export.
- **Following:** a JSON **object** containing a **`relationships_following`** array in the same general shape.

Usernames are matched **case-insensitively**; the UI shows the first casing seen in the file.

## Deploying

You can deploy like any static-friendly Next.js app (e.g. [Vercel](https://vercel.com/docs/frameworks/nextjs)). Ensure your host runs `next build` and serves with `next start` (or the platform’s Next integration). No environment variables are required for core functionality.
