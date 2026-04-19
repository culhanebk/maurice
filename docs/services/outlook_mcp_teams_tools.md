# Outlook MCP — Teams Meeting & Transcript Tools

- **Purpose**: Expose Microsoft Teams online meetings and meeting transcripts through the Outlook MCP server as four GET-only tools for LLM consumption.
- **Location**:
  - `outlook-mcp/server/tools/teams/onlineMeetings.js`
  - `outlook-mcp/server/tools/teams/transcripts.js`
  - `outlook-mcp/server/schemas/teamsSchemas.js`
  - Wired into `outlook-mcp/server/tools/index.js`, `outlook-mcp/server/schemas/toolSchemas.js`, and `outlook-mcp/server/index.js`.

## Interface

All tools follow the `(authManager, args) => MCPResponse` signature used across the codebase.

### `listOnlineMeetingsTool(authManager, args)`
- **Graph**: `GET /users/{userId}/onlineMeetings` with `$filter=creationDateTime ge ... and creationDateTime le ...`
- **Args**:
  - `userId` (string, required) — email/UPN or AAD object ID
  - `startDateTime` (ISO 8601, optional; defaults to now - 30d)
  - `endDateTime` (ISO 8601, optional; defaults to now)
  - `limit` (number, optional, default 50; 0 = unlimited)
- **Returns**: `{ userId, filter, count, pageCount, meetings: [...] }`
- Follows `@odata.nextLink` until exhausted or soft cap hit.

### `getOnlineMeetingTool(authManager, args)`
- **Graph**: `GET /users/{userId}/onlineMeetings/{meetingId}`
- **Args**: `userId`, `meetingId` (both required)
- **Returns**: `{ meeting }` — the full Graph onlineMeeting resource.

### `listMeetingTranscriptsTool(authManager, args)`
- **Graph**: `GET /users/{userId}/onlineMeetings/{meetingId}/transcripts`
- **Args**: `userId`, `meetingId` (both required)
- **Returns**: `{ userId, meetingId, count, pageCount, transcripts: [...] }`
- Paginates via `@odata.nextLink`.

### `getMeetingTranscriptContentTool(authManager, args)`
- **Graph**: `GET /users/{userId}/onlineMeetings/{meetingId}/transcripts/{transcriptId}/content?$format=text/vtt`
- **Args**: `userId`, `meetingId`, `transcriptId` (all required)
- **Returns**: `{ userId, meetingId, transcriptId, format: 'text/vtt', byteLength, content }` — raw VTT, not parsed.
- Handles `Retry-After` on 429/503 with its own bounded retry loop (bypasses shared `makeRequest` because it needs a raw text body via `.responseType('text')`).

## Dependencies

- `@microsoft/microsoft-graph-client` (via existing `OutlookAuthManager.graphClient`)
- `server/utils/mcpErrorResponse.js` — error helpers
- `server/utils/jsonUtils.js` — `createSafeResponse`
- Shared `GraphApiClient` (`server/graph/graphClient.js`) for the simple single-object GET in `getOnlineMeetingTool`.

## Azure AD Requirements

Application permissions, tenant-admin-consented:
- `OnlineMeetings.Read.All`
- `OnlineMeetingTranscript.Read.All`

No `/me` calls — all paths are `/users/{userId}/...`.

## Example Usage

```js
// From an MCP client:
await callTool('outlook_list_online_meetings', {
  userId: 'brian@basesite.io',
  startDateTime: '2026-04-01T00:00:00Z',
  endDateTime: '2026-04-14T23:59:59Z',
  limit: 100,
});

await callTool('outlook_list_meeting_transcripts', {
  userId: 'brian@basesite.io',
  meetingId: 'MSo0ZjQ5...',
});

await callTool('outlook_get_meeting_transcript_content', {
  userId: 'brian@basesite.io',
  meetingId: 'MSo0ZjQ5...',
  transcriptId: 'MSMjMCMjZjdh...',
});
```

## Gotchas

- The `/users/{id}/onlineMeetings` collection requires a `$filter` — you cannot enumerate blindly. This tool injects a default 30-day window on `creationDateTime` if the caller omits dates.
- Transcripts only exist if the meeting had transcription enabled; expect `404` otherwise.
- VTT is returned as **raw text**; do not assume JSON. Parse downstream.
- The underlying auth module currently uses delegated PKCE (see `server/auth/auth.js`). Running with application permissions will require either a client-credentials path in the auth module or a delegated user with those permissions. Open question flagged to Brian.

## Last Modified

- 2026-04-14 — Initial creation (Miles). Added 4 Teams tools + schemas, wired into server index and schema registry.
