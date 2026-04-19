# Changelog

## [2026-04-17] — Hire Nora (Daily Intelligence Briefer) + schedule morning brief agent

**Files changed:**
- `Team Inbox/assignments/pat-research-brief-news-curator.md` (created)
- `Team Inbox/assignments/pat-research-news-curator.md` (created)
- `Team/nora.md` (created)
- `CLAUDE.md` (modified — added Nora to team roster)

**What was done:**
Ran the full Pat-research → Janice-hire pipeline to bring on a new team member for daily news curation. Pat's research framed the role as a hybrid of morning newsletter editor (Axios AM / Morning Brew), executive briefing analyst, and media monitoring specialist. Janice hired Nora — Daily Intelligence Briefer — with a fixed 9-section brief structure (Top Story, Semiconductor Construction, Semiconductor Industry light, AI Coding, Code Report, Financial, Global, Ireland Local, Maynooth Weather), a curated source stable per topic, and Microsoft Teams webhook delivery. Set up a daily Anthropic remote trigger (`trig_01X2mzrL5QWUkBgSbCWzkdAQ`, cron `0 6 * * *` UTC = 7 AM IST summer / 6 AM winter) that clones the `maurice` GitHub repo, reads `Team/nora.md`, gathers news via WebSearch/WebFetch, and POSTs an Adaptive Card to a Power Automate incoming webhook targeting a private Teams channel. Webhook URL kept out of the repo — stored only in the trigger prompt on claude.ai. First brief scheduled for 2026-04-17 06:07 UTC.

**Documentation updated:**
- `Team/nora.md` (created — full persona, brief spec, sources, delivery spec)
- `CLAUDE.md` (updated — roster table)

## [2026-04-17] — Outlook MCP: fix delegated auth on chat message tools

**Files changed:**
- `outlook-mcp/server/tools/teams/chats.js` (modified)
- `docs/services/outlook_mcp_teams_chat_tools.md` (updated)
- `Completed/miles-teams-chat-mcp-extension.md` (updated)

**What was done:**
Replaced `/me/chats/getAllMessages` calls in `listRecentChatMessagesTool` and `searchMyMentionsTool` with a two-step delegated-compatible strategy: list the user's chats via `GET /me/chats` (up to 15 most recent), then fetch messages from each chat via `GET /me/chats/{chatId}/messages`. The `getAllMessages` endpoint requires `Chat.Read.All` application permissions, which are incompatible with this MCP server's delegated OAuth + PKCE auth model. The replacement endpoints (`/me/chats` and `/me/chats/{chatId}/messages`) are proven to work under delegated `Chat.ReadWrite`. Results are merged and sorted by `createdDateTime` desc. Per-chat errors are caught and skipped gracefully. External tool interface and schemas unchanged.

**Documentation updated:**
- `docs/services/outlook_mcp_teams_chat_tools.md` (updated — endpoint descriptions, response shape)
- `Completed/miles-teams-chat-mcp-extension.md` (updated — status, endpoint descriptions)

## [2026-04-16] — Outlook MCP: add Teams chat tools (delegated)

**Files changed:**
- `outlook-mcp/server/auth/config.js` (modified — added `Chat.ReadWrite`, `ChatMessage.Send` scopes)
- `outlook-mcp/server/tools/teams/chats.js` (created)
- `outlook-mcp/server/schemas/teamsSchemas.js` (modified — added 6 chat schemas)
- `outlook-mcp/server/tools/index.js` (modified — barrel export)
- `outlook-mcp/server/index.js` (modified — tool extraction + 6 switch cases)
- `outlook-mcp/package.json` (modified — v1.0.1 → v1.1.0)
- `outlook-mcp/manifest.json` (modified — v1.0.0 → v1.1.0, description + keywords)
- `docs/services/outlook_mcp_teams_chat_tools.md` (created)

**What was done:**
Extended the Outlook MCP server with six Microsoft Teams chat tools (`teams_list_chats`, `teams_list_recent_messages`, `teams_get_chat_messages`, `teams_search_my_mentions`, `teams_send_message`, `teams_reply_to_message`) using the existing delegated OAuth 2.0 + PKCE pipes. All tools target `/me/chats/*` on v1.0 Graph — unlike the prior app-permission Teams meetings tools at `/users/{userId}/*`. Added `Chat.ReadWrite` and `ChatMessage.Send` scopes; one re-consent required on next invocation. Write tools (`teams_send_message`, `teams_reply_to_message`) declare `REQUIRES USER CONFIRMATION` in their schema descriptions. Reused shared auth manager, Graph client, error envelope, and pagination patterns — no new dependencies. Brings MCP total to 53 tools (10 teams_* now: 4 meetings/transcripts + 6 chat).

**Documentation updated:**
- `docs/services/outlook_mcp_teams_chat_tools.md` (created)
- `Completed/miles-teams-chat-mcp-extension.md` (created)

## [2026-04-14] — Outlook MCP: add Teams online meetings + transcripts

**Files changed:**
- `outlook-mcp/server/schemas/teamsSchemas.js` (created)
- `outlook-mcp/server/tools/teams/onlineMeetings.js` (created)
- `outlook-mcp/server/tools/teams/transcripts.js` (created)
- `outlook-mcp/server/tools/index.js` (modified)
- `outlook-mcp/server/schemas/toolSchemas.js` (modified)
- `outlook-mcp/server/index.js` (modified)
- `outlook-mcp/README.md` (modified)
- `docs/services/outlook_mcp_teams_tools.md` (created)

**What was done:**
Added four new GET-only MCP tools to the Outlook MCP server covering Microsoft Teams online meetings and transcripts via Microsoft Graph: `outlook_list_online_meetings`, `outlook_get_online_meeting`, `outlook_list_meeting_transcripts`, and `outlook_get_meeting_transcript_content`. All tools target `/users/{userId}/onlineMeetings/...` paths so they work under application permissions (`OnlineMeetings.Read.All`, `OnlineMeetingTranscript.Read.All`). The list tools follow `@odata.nextLink` pagination; the transcript-content tool returns raw WebVTT text (no parsing) and handles `Retry-After` on 429/503. Reused the existing auth manager and graph client — no new auth stack. Nothing logs tokens or headers.

**Documentation updated:**
- `docs/services/outlook_mcp_teams_tools.md` (created)
- `outlook-mcp/README.md` (updated — new Teams section and feature bullet)

## [2026-04-14] — FC Shorts: v5 "25.3% reduction in pounds" LinkedIn short

**Files changed:**
- `FacilityConnect/marketing/shorts/templates/generated/v5-generated.html` (created)
- `FacilityConnect/marketing/shorts/output/v5.mp4` (created)

**What was done:**
Produced a new FacilityConnect LinkedIn short (v5) based on the Big Number template. Hook: "25.3% reduction in pounds" — the weight savings customers realize when FacilityConnect's load-calc engine right-sizes mechanical/structural loads instead of inheriting over-engineered spreadsheet estimates. The animated counter was adapted to tick to a fractional percentage (0.0% to 25.3%) with a "%" suffix baked in. Rendered to 1080x1920 MP4 via the existing generate-video.mjs pipeline (Playwright + ffmpeg) at 7s, 30fps. The base generator only supports v1-v4, so the HTML was authored directly in templates/generated/v5-generated.html; the video pipeline's fallback picks it up automatically.

**Documentation updated:**
- `docs/changelog.md` (this entry)
