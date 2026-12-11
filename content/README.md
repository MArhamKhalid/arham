# Content snapshot

These files are a copy of the public content stored in MySQL. The site reads
them automatically when the database is unreachable (down, expired, timeout,
wrong or missing `DATABASE_URL`), or always when `CONTENT_SOURCE=json`.

| File | Shape | Same as |
| --- | --- | --- |
| `projects.json` | array of `{ id, projectName, projectLink, imagePath, basename, category, status, createdAt }`, newest first | `GET /api/projects` |
| `services.json` | array of `{ id, cardIcon, cardName, cardDescription, order, status, createdAt }` | `GET /api/services` |
| `experience.json` | array of `{ id, cardIcon, cardName, cardInfo, cardDate, cardDescription, order, status, createdAt }` | `GET /api/experience` |
| `settings.json` | one object `{ id, contactEmail, resumeLink, profileImage, heroDescription, availableForWork, maintenanceMode, socialLinkedin, socialGithub, socialInstagram, socialFacebook, updatedAt }` | `GET /api/settings` |

Rules:

- The three lists hold only `status: "Published"` rows (drafts are never committed).
- Never put `adminPasswordHash`, passwords, tokens or env values here.
- An empty or partial `settings.json` is fine: missing keys fall back to
  `DEFAULT_SETTINGS` in `lib/content.ts` (available for work, no maintenance).

## Refresh

While the site or the dev server can reach the database:

```powershell
npm run dev                       # in one terminal (database reachable)
npm run sync:content              # in another; defaults to http://localhost:3000
```

Or against the deployed site (after this code is deployed):

```powershell
npm run sync:content -- https://arhamkhalid.com
```

The script refuses to write anything unless all four endpoints answer with
`x-content-source: db`, so a fallback response is never snapshotted. Commit the
updated files afterwards.

## Modes

- `CONTENT_SOURCE` unset or `auto`: database first, this snapshot on failure.
- `CONTENT_SOURCE=json`: database never touched; `/admin` and write APIs return 404.
