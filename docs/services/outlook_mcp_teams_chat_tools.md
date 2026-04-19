# Outlook MCP — Teams Chat Tools

- **Purpose**: Expose Microsoft Teams chat (1:1 and group) through the Outlook MCP server as six tools for LLM consumption — read recent messages, list chats, find @-mentions, send, and reply.
- **Location**:
  - `outlook-mcp/server/tools/teams/chats.js`
  - `outlook-mcp/server/schemas/teamsSchemas.js` (chat schemas section)
  - Wired into `outlook-mcp/server/tools/index.js`, `outlook-mcp/server/schemas/toolSchemas.js`, `outlook-mcp/server/index.js`.

## Auth model

Unlike the meetings/transcripts module, these tools use **delegated** permissions and hit `/me/chats/*`. The scopes required (declared in `outlook-mcp/server/auth/config.js`):

- `Chat.ReadWrite` — list chats, read messages, send messages
- `ChatMessage.Send` — explicit send (belt-and-suspenders next to `Chat.ReadWrite`)
- `User.Read` — already present; used by `teams_search_my_mentions` to resolve the current user's id

All endpoints are on `v1.0` Graph. No `beta` dependencies.

## Interface

All tools follow the `(authManager, args) => MCPResponse` signature.

### `listChatsTool(authManager, args)` → `teams_list_chats`
- **Graph**: `GET /me/chats?$expand=members`
- **Args**: `limit` (default 50), `chatType` (optional: `oneOnOne` | `group` | `meeting`)
- **Returns**: `{ count, pageCount, chats: [{ id, topic, chatType, createdDateTime, lastUpdatedDateTime, webUrl, members }] }`

### `listRecentChatMessagesTool(authManager, args)` → `teams_list_recent_messages`
- **Graph**: `GET /me/chats` (up to 15) → `GET /me/chats/{chatId}/messages` per chat
- **Args**: `limit` (default 50), `sinceDateTime` (optional ISO 8601 — filters on `lastModifiedDateTime`)
- **Returns**: `{ count, chatsFetched, sinceDateTime, messages: [...] }`
- This is the "what's relevant to me" flagship — a merged, sorted feed across recent chats, newest first. Uses a two-step delegated-compatible strategy instead of `/me/chats/getAllMessages` (which requires application-level `Chat.Read.All`).

### `getChatMessagesTool(authManager, args)` → `teams_get_chat_messages`
- **Graph**: `GET /me/chats/{chatId}/messages`
- **Args**: `chatId` (required), `limit` (default 50)
- **Returns**: `{ chatId, count, pageCount, messages: [...] }`

### `searchMyMentionsTool(authManager, args)` → `teams_search_my_mentions`
- **Graph**: `GET /me` (for id resolution) + `GET /me/chats` (up to 15) → `GET /me/chats/{chatId}/messages` per chat
- **Args**: `limit` (default 25), `lookbackHours` (default 72)
- **Returns**: `{ count, scanned, chatsFetched, lookbackHours, since, messages: [...] }`
- Uses a two-step delegated-compatible strategy instead of `/me/chats/getAllMessages`. Iterates per-chat, filters by `lookbackHours` window, then filters client-side for mentions matching the signed-in user's id/UPN.

### `sendChatMessageTool(authManager, args)` → `teams_send_message`
- **Graph**: `POST /me/chats/{chatId}/messages`
- **Args**: `chatId` (required), `content` (required), `contentType` (`text` | `html`, default `text`)
- **Returns**: `{ chatId, message }` — the posted message in summarized form.
- **Safety**: schema description flags `REQUIRES USER CONFIRMATION`.

### `replyToChatMessageTool(authManager, args)` → `teams_reply_to_message`
- **Graph**: `GET /me/chats/{chatId}/messages/{messageId}` (to build quote) + `POST /me/chats/{chatId}/messages`
- **Args**: `chatId`, `messageId`, `content` (all required); `contentType` (`text` | `html`, default `text`); `quoteOriginal` (default `true`)
- **Returns**: `{ chatId, replyToMessageId, quoted, message }`
- **Note**: Chat messages on v1.0 Graph have no native thread replies (unlike channel messages). "Reply" here posts a new in-chat message, optionally prepended with a quoted excerpt of the original. If the original fetch fails, the reply is still posted without the quote (graceful degradation).
- **Safety**: schema description flags `REQUIRES USER CONFIRMATION`.

## Response shape helpers

Private to the module:

- `summarizeChat(chat)` — flattens `members`, preserves id/topic/chatType/webUrl and timestamps.
- `summarizeMessage(msg)` — flattens `from`, `body`, `mentions` into a stable, narrow shape suitable for LLMs. Preserves `bodyContentType` so downstream can render HTML or fall back to text.

## Dependencies

- `@microsoft/microsoft-graph-client` (reused via `authManager.ensureAuthenticated()` — returns the initialized Graph SDK client).
- `../../utils/mcpErrorResponse.js` — `convertErrorToToolError`, `createValidationError`.
- `../../utils/jsonUtils.js` — `createSafeResponse`.

Nothing new was added to `package.json` — all deps were already present.

## Example Usage (MCP tool-call style)

```json
{ "name": "teams_list_chats", "arguments": { "limit": 20 } }

{ "name": "teams_list_recent_messages", "arguments": { "limit": 30 } }

{ "name": "teams_search_my_mentions", "arguments": { "lookbackHours": 48 } }

{ "name": "teams_send_message",
  "arguments": { "chatId": "19:abc...@thread.v2", "content": "Heads up — standup moved to 10am." } }

{ "name": "teams_reply_to_message",
  "arguments": {
    "chatId": "19:abc...@thread.v2",
    "messageId": "1708987200123",
    "content": "Agreed — let's push to Thursday."
  } }
```

## Security

- Tokens and headers are redacted by the shared `GraphApiClient` middleware. Nothing in this module logs bodies or headers.
- Writes (`teams_send_message`, `teams_reply_to_message`) must only be invoked with explicit user confirmation — this is declared in the schema descriptions so Claude surfaces it per-invocation.

## Last Modified

2026-04-16 — created (v1.1.0 of outlook-mcp).
2026-04-17 — replaced `/me/chats/getAllMessages` with per-chat fetch strategy (delegated auth fix).
