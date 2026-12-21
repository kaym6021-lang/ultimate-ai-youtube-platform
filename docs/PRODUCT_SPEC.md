# ULTIMATE — Product Specification

## Product vision

Give independent YouTube creators one workspace for planning, producing, and publishing videos without stitching together a large number of disconnected tools.

## Target user

Creators and small content teams producing long-form videos and short-form content who want to reduce production time while keeping creative control.

## Core promise

Move from an idea to a reviewed, publish-ready video in a guided workflow. AI assistance is available at each stage, but users approve meaningful outputs and the final upload.

## Core modules

### 1. Research
- Topic discovery and idea scoring.
- Audience questions and search-intent exploration.
- Competitor and trend context.
- Source-backed research notes.
- Human approval of the chosen direction.

### 2. Script Studio
- Script briefs, outlines, hooks, chapters, and full narration.
- Tone, format, and target-duration controls.
- Revision history and section-level editing.
- Human approval before voice generation.

### 3. Voice Studio
- Pluggable text-to-speech providers.
- Voice selection, pacing, pronunciation, and segment regeneration.
- Audio previews and approval.

### 4. Visual Studio
- Script-to-scene breakdown.
- Image/video prompt generation and asset management.
- Provider integrations behind a common adapter interface.
- Human review of scene assets.

### 5. Video Editor
- Scene timeline, narration alignment, captions, and music.
- Render jobs with progress and error reporting.
- Preview and approval before export.

### 6. Publishing
- YouTube OAuth connection.
- Title, description, tags, thumbnail, audience, and visibility settings.
- Upload scheduling and status tracking.
- Explicit final user approval before any upload or publish action.

## Non-negotiable product requirements
- User owns and controls connected accounts.
- No video is published without explicit approval.
- No paid generation job is triggered silently.
- Users can review, edit, and regenerate AI outputs.
- Secrets are stored server-side and never exposed to the browser.
- Generated and researched claims should retain source references where applicable.

## MVP success criteria
A creator can create a project, enter a topic, receive a structured research brief and first script draft, edit and approve the script, and save the project. Voice, visuals, editing, and publishing are subsequent milestones rather than implied existing capabilities.
