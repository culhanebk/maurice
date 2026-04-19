# Completed: Teams Chat MCP Extension

**Assigned to:** Miles (MCP Integration Engineer)
**Completed:** 2026-04-16
**Original assignment:** `Team Inbox/assignments/miles-teams-chat-mcp-extension.md`
**Status:** ✅ Code complete. Delegated auth fix applied 2026-04-17. Awaiting smoke test + DXT repack.

## Summary

Extended `outlook-mcp/` (v1.0.1 → **v1.1.0**) with six Microsoft Teams chat tools using the existing **delegated OAuth + PKCE** pipes. No new Azure app, no new token store, no new MCP process. Adds two new Graph scopes.

## Files changed

| File | Change |
|---|---|
| `outlook-mcp/server/auth/config.js` | Added `Chat.ReadWrite` + `ChatMessage.Send` scopes |
| `outlook-mcp/server/tools/teams/chats.js` | **NEW** — 6 tool handlers (320 LOC) |
| `outlook-mcp/server/schemas/teamsSchemas.js` | Added 6 chat schemas, extended `teamsSchemas` + `teamsSchemaMap` |
| `outlook-mcp/server/tools/index.js` | Added barrel export for chat tools |
| `outlook-mcp/server/index.js` | Imported 6 tool refs + added 6 switch cases |
| `outlook-mcp/package.json` | Version bump to `1.1.0` |
| `outlook-mcp/manifest.json` | Version bump to `1.1.0`, updated description, added `teams` + `chat` keywords |

## Tools shipped

### Read
- `teams_list_chats` — `GET /me/chats?$expand=members` — list active 1:1/group chats
- `teams_list_recent_messages` — `GET /me/chats` → `GET /me/chats/{chatId}/messages` per chat (merged, sorted) — the "what's relevant to me" flagship
- `teams_get_chat_messages` — `GET /me/chats/{chatId}/messages` — drill into a conversation
- `teams_search_my_mentions` — `GET /me/chats` → per-chat message fetch, filters client-side for mentions of the signed-in user (resolves `/me` id to match)

### Write
- `teams_send_message` — `POST /me/chats/{chatId}/messages`
- `teams_reply_to_message` — posts a new message into the same chat with an optional quoted excerpt of the original (chat messages have no native thread replies on v1.0 Graph)

All use `v1.0` Graph — no `beta` endpoints, no migration risk.

## Design notes

- **Delegated, not app permissions.** Paths use `/me/chats/*` following the email/calendar tool pattern, not the meeting/transcript pattern (`/users/{userId}/*`). This is why previous "delegated issue" concerns don't apply to chat endpoints.
- **Message shape.** Both chat and message responses are flattened via local `summarizeChat` / `summarizeMessage` helpers to give LLMs a stable, narrow shape (no raw `@odata.*` clutter).
- **Pagination.** Follows `@odata.nextLink` with a `softCap` from the caller's `limit`, matching the existing `listOnlineMeetingsTool` pattern.
- **Replies.** Fetches the original message to build a quote prefix; if that fetch fails, posts without the quote rather than failing the whole operation — graceful degradation.
- **Error envelope.** All handlers funnel through the shared `convertErrorToToolError` / `createValidationError` / `createSafeResponse` utilities. Identical shape to the rest of the MCP.
- **No logs of bodies.** Message content is not logged. Shared `GraphApiClient` already scrubs Authorization headers.

## Verification performed

| Check | Result |
|---|---|
| `teamsSchemas.js` imports cleanly | ✅ 10 schemas (4 existing + 6 new) |
| `chats.js` exports all 6 tool functions | ✅ |
| Aggregate `allToolSchemas` validates | ✅ 53 total tools, 6 `teams_*` |
| `server/index.js` syntax parse | ✅ |
| New scopes present in `authConfig` | ✅ `Chat.ReadWrite`, `ChatMessage.Send` |
| Switch cases wired | ✅ 6 `case 'teams_*'` entries |

## Outstanding (Brian's action)

1. **Re-consent.** First invocation after deploy will open the browser and ask Brian to re-consent to the widened scope set (adds `Chat.ReadWrite` + `ChatMessage.Send`). One click.
2. **Azure app registration.** Confirm the existing Azure AD app's **delegated** permissions list includes `Chat.ReadWrite` and `ChatMessage.Send`. If your tenant has admin-consent-only policies on those, an admin grant may be needed.
3. **Live smoke test.** After re-consent, run `teams_list_chats` → confirm actual chats returned. Then `teams_list_recent_messages` for a "what's happening" feed.
4. **DXT repack.** When ready to ship to Claude Desktop: `cd outlook-mcp && dxt pack . outlook-mcp.dxt`, reinstall.

## Write-tool safety

`teams_send_message` and `teams_reply_to_message` have `REQUIRES USER CONFIRMATION` in their schema descriptions. Claude Desktop will prompt Brian per-invocation. No behind-the-scenes sends.

## Boundaries held

- ❌ No meeting transcripts (would require app permissions — separate effort).
- ❌ No channel messages (RSC/tenant policy friction, out of scope).
- ❌ No persistence to SQLite — tool responses only, per assignment.
- ❌ MCP not renamed — still `outlook-mcp`.
