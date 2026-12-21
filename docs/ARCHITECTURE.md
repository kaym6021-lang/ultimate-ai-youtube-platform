# Technical Architecture (Proposed)

## Guiding approach
Build and validate the smallest useful workflow first. Keep AI vendors replaceable and keep long-running media work out of browser requests.

## Proposed components

- **Frontend:** React + TypeScript. Current repository includes a Vite-based dashboard prototype.
- **Backend API:** Node.js/TypeScript service to own authentication, project data, provider calls, and workflow permissions.
- **Database:** PostgreSQL for users, workspaces, projects, assets, generated outputs, and approval events.
- **Object storage:** S3-compatible storage for audio, images, video renders, and thumbnails.
- **Background jobs:** Queue workers for research, narration, image generation, and video rendering.
- **AI adapters:** Provider-specific modules behind stable internal interfaces.
- **YouTube integration:** OAuth 2.0 with the minimum scopes needed; publishing gated by a final approval record.

## Core data concepts

- User and Workspace
- ChannelConnection
- VideoProject
- ResearchBrief and SourceReference
- ScriptVersion and ScriptApproval
- VoiceAsset and VisualAsset
- Scene and Timeline
- RenderJob and RenderedVideo
- PublishDraft, PublishApproval, and PublishAttempt

## Workflow state model

`draft → researching → research_review → scripting → script_review → voice_generation → voice_review → visual_planning → visual_review → editing → render_review → publish_ready → publish_approved → publishing → published`

Failure and cancellation states should be explicit. State transitions must be validated server-side; a browser button alone must never authorize publishing.

## Security and privacy

- Store OAuth refresh tokens and provider keys only in encrypted server-side storage.
- Use least-privilege OAuth scopes.
- Validate ownership of every workspace and project request.
- Keep audit records for approvals, provider spending, and publish attempts.
- Provide delete/export controls for user data.
- Do not log secrets, full access tokens, or private generated content unnecessarily.

## Important implementation boundary
The current code is a frontend prototype only. The architecture above is a proposal for upcoming implementation, not a claim that these services already exist.
