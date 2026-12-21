# ULTIMATE — AI YouTube Production Platform

ULTIMATE is an all-in-one workspace intended to help creators move from a video idea to a publish-ready YouTube video through a connected, human-approved production workflow.

**Product principle:** AI does the repetitive production work; the creator remains in control of important decisions and final publishing.

## Current state

This repository contains the first frontend foundation: a responsive creator dashboard, project creation, project tracking, and clearly mapped workflow areas for research, scripting, voice, visuals, editing, and publishing. Project records are currently stored in the browser's local storage for this prototype.

This is an early development build, not a finished SaaS product. AI providers, authentication, a database, media processing, billing, and live YouTube publishing are not connected yet.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Initial product workflow

1. Research — discover topics, audience intent, and supporting sources.
2. Script Studio — turn approved research into a structured script.
3. Voice Studio — generate and review narration.
4. Visual Studio — plan scenes and create supporting assets.
5. Video Editor — assemble scenes, narration, captions, and audio.
6. Publishing — prepare metadata and request explicit creator approval before upload.

## Planned architecture

The first release is deliberately frontend-only. The next engineering step is a secure backend and database before connecting paid AI services. Provider credentials must remain server-side and must never be placed in frontend code or committed to Git.

See [Product specification](docs/PRODUCT_SPEC.md), [Technical architecture](docs/ARCHITECTURE.md), and [Development roadmap](docs/ROADMAP.md).

## Security

- Never commit `.env` files, API keys, OAuth secrets, or access tokens.
- Use `.env.example` as a list of future configuration variables only.
- Keep provider credentials on the server.
- Require a user approval action before publishing or spending provider credits.

## License

All rights reserved. No license has been granted for reuse or redistribution at this stage.
