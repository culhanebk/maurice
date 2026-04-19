# Assignment: Extend outlook-mcp with Teams Chat Tools

**Assigned to:** Miles (MCP Integration Engineer)
**From:** Maurice (on behalf of Brian)
**Date:** 2026-04-16
**Priority:** Standard
**Status:** Ready to start

## Summary

Extend the existing `outlook-mcp/` server with Microsoft Teams **chat** tools using **delegated** permissions. Brian needs to read and send Teams chat messages (1:1 DMs and group chats) from Claude. A previous attempt hit a delegated-vs-application wall — but that wall was specific to meeting transcripts, not chats. Chat endpoints work fine under delegated auth.

Decision rationale and full plan: `/Users/brianculhane/.claude/plans/cosmic-crafting-gem.md`

## Kickoff checklist (Miles will need these)

1. **Tenant ID:** (same as existing outlook-mcp — reuse)
2. **App (Client) ID:** (same as existing outlook-mcp — reuse)
3. **Permission type:** **delegated**
4. **New scopes to add:** `Chat.ReadWrite`, `ChatMessage.Send`
5. **Endpoint target:** `v1.0` (not `beta`)
6. **Output:** MCP tool responses only — no persistence handoff to AJ for this phase

## Scope of work

### Files to modify

- `outlook-mcp/server/auth/config.js` — append scopes
- `outlook-mcp/server/tools/teams/chats.js` — **NEW**, tool handlers
- `outlook-mcp/server/schemas/teamsSchemas.js` — extend with chat schemas
- `outlook-mcp/server/tools/index.js` — export wiring
- `outlook-mcp/server/index.js` — add switch cases for new tools
- `outlook-mcp/package.json` — version bump
- `outlook-mcp/manifest.json` — version bump

### Tools to ship (v1)

**Read:**
- `teams_list_chats` — `GET /me/chats?$expand=members&$top=50`
- `teams_list_recent_messages` — `GET /me/chats/getAllMessages?$top=50&$orderby=createdDateTime desc`
- `teams_get_chat_messages` — `GET /me/chats/{chatId}/messages?$top=50`
- `teams_search_my_mentions` — `GET /me/chats/getAllMessages` + `@mentions` filter

**Write:**
- `teams_send_message` — `POST /me/chats/{chatId}/messages`
- `teams_reply_to_message` — `POST /me/chats/{chatId}/messages` (in-chat reply semantics)

### Reuse (don't reinvent)

- `server/auth/tokenManager.js` — picks up new scopes automatically on next consent
- `server/graph/graphClient.js` — rate limiting + retry already in place
- Existing `@odata.nextLink` pagination helpers
- Error envelope pattern from existing Teams tools (`server/tools/teams/onlineMeetings.js`)

## Acceptance criteria

1. `mcp-inspector` lists all six new tools with valid schemas.
2. First invocation after scope change triggers browser consent showing the new scopes.
3. Token refresh survives a process restart without re-consent.
4. `teams_list_chats` returns Brian's actual chats.
5. `teams_list_recent_messages` returns messages across all chats in reverse-chronological order.
6. `teams_send_message` successfully posts to a test chat.
7. Unauthorized chat IDs return Graph `403` with structured error envelope.
8. `dxt pack` produces an installable `.dxt` and Claude Desktop reinstall surfaces all tools.

## Boundaries

- **Do NOT** add meeting transcripts here — those require application permissions (separate effort).
- **Do NOT** add channel messages (`/teams/{id}/channels/...`) — RSC/tenant policy friction.
- **Do NOT** rename the MCP to `graph-mcp` — keep the directory name stable.
- **Do NOT** persist anything — this is tool surface only. If persistence is ever needed, hand shape to AJ.

## Deliverable

Completed work goes to `Completed/` with a short changelog entry referencing this assignment.
