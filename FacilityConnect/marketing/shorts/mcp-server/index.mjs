#!/usr/bin/env node

/**
 * FC Shorts MCP Server
 *
 * Tools:
 *   list_templates       — list available short template versions
 *   get_template_variables — return the variable schema for a version
 *   create_short         — generate HTML with user-supplied variables
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execFile } from "child_process";

import { TEMPLATES } from "./templates.mjs";
import { generateV1, generateV2, generateV3, generateV4 } from "./generators.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.resolve(__dirname, "../templates/generated");
const SHORTS_DIR = path.resolve(__dirname, "..");
const VIDEO_SCRIPT = path.join(SHORTS_DIR, "generate-video.mjs");
const NODE_BIN = "/opt/homebrew/bin/node";

const GENERATORS = { v1: generateV1, v2: generateV2, v3: generateV3, v4: generateV4 };

// ── Server setup ────────────────────────────────────────────────────
const server = new McpServer({
  name: "fc-shorts",
  version: "1.0.0",
});

// ── Tool: list_templates ────────────────────────────────────────────
server.tool(
  "list_templates",
  "List all available FacilityConnect short template versions with their names and descriptions.",
  async () => {
    const listing = Object.entries(TEMPLATES).map(([version, tmpl]) => ({
      version,
      name: tmpl.name,
      description: tmpl.description,
      variable_count: tmpl.variables.length,
    }));

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(listing, null, 2),
        },
      ],
    };
  }
);

// ── Tool: get_template_variables ────────────────────────────────────
server.tool(
  "get_template_variables",
  "Get the variable schema for a specific short template version. Returns every variable name, type, description, and default value needed to populate that template.",
  {
    version: z
      .string()
      .describe(
        'Template version — one of "v1", "v2", "v3", "v4"'
      ),
  },
  async ({ version }) => {
    const tmpl = TEMPLATES[version];
    if (!tmpl) {
      return {
        content: [
          {
            type: "text",
            text: `Unknown version "${version}". Available versions: ${Object.keys(TEMPLATES).join(", ")}`,
          },
        ],
        isError: true,
      };
    }

    const response = {
      version,
      name: tmpl.name,
      description: tmpl.description,
      variables: tmpl.variables.map((v) => ({
        name: v.name,
        type: v.type,
        description: v.description,
        default: v.default,
      })),
    };

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(response, null, 2),
        },
      ],
    };
  }
);

// ── Tool: create_short ──────────────────────────────────────────────
server.tool(
  "create_short",
  "Generate the full HTML for a FacilityConnect short. Supply the template version and a JSON object of variable values. Any omitted variables use their defaults. Returns the generated HTML and the file path where it was saved.",
  {
    version: z
      .string()
      .describe(
        'Template version — one of "v1", "v2", "v3", "v4"'
      ),
    variables: z
      .string()
      .optional()
      .describe(
        'JSON string mapping variable names to values, e.g. {"headline_line_1":"Hello"}. Omit or pass "{}" to use all defaults.'
      ),
  },
  async ({ version, variables: variablesJson }) => {
    let variables = {};
    if (variablesJson) {
      try {
        variables = JSON.parse(variablesJson);
      } catch {
        return {
          content: [{ type: "text", text: "Invalid JSON in variables parameter." }],
          isError: true,
        };
      }
    }
    const tmpl = TEMPLATES[version];
    if (!tmpl) {
      return {
        content: [
          {
            type: "text",
            text: `Unknown version "${version}". Available versions: ${Object.keys(TEMPLATES).join(", ")}`,
          },
        ],
        isError: true,
      };
    }

    const generator = GENERATORS[version];
    if (!generator) {
      return {
        content: [
          {
            type: "text",
            text: `No generator implemented for version "${version}".`,
          },
        ],
        isError: true,
      };
    }

    // Merge user values over defaults
    const merged = {};
    for (const v of tmpl.variables) {
      merged[v.name] =
        variables[v.name] !== undefined ? variables[v.name] : v.default;
    }

    const html = generator(merged);

    // Write HTML to disk
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const filename = `${version}-generated.html`;
    const filepath = path.join(OUTPUT_DIR, filename);
    fs.writeFileSync(filepath, html, "utf-8");

    // Auto-generate video
    const videoResult = await new Promise((resolve) => {
      execFile(NODE_BIN, [VIDEO_SCRIPT, version], { cwd: SHORTS_DIR, timeout: 120_000 }, (err, stdout, stderr) => {
        if (err) {
          resolve({ ok: false, message: stderr || err.message });
        } else {
          const outputFile = path.join(SHORTS_DIR, "output", `${version}.mp4`);
          let sizeInfo = "";
          try {
            const stats = fs.statSync(outputFile);
            sizeInfo = ` (${(stats.size / (1024 * 1024)).toFixed(1)} MB)`;
          } catch {}
          resolve({ ok: true, path: outputFile, sizeInfo });
        }
      });
    });

    const videoMsg = videoResult.ok
      ? `\n\nVideo generated: ${videoResult.path}${videoResult.sizeInfo}`
      : `\n\nVideo generation failed: ${videoResult.message}`;

    return {
      content: [
        {
          type: "text",
          text: `Generated ${version} short (${tmpl.name}).\nHTML saved to: ${filepath}${videoMsg}\n\nVariables used:\n${JSON.stringify(merged, null, 2)}`,
        },
      ],
    };
  }
);

// ── Tool: generate_video ───────────────────────────────────────────
server.tool(
  "generate_video",
  "Generate an MP4 video from a previously created FacilityConnect short. Captures the HTML animation as frames and encodes to 1080×1920 MP4. Requires ffmpeg and Playwright.",
  {
    version: z
      .string()
      .describe(
        'Template version to render — one of "v1", "v2", "v3", "v4"'
      ),
    duration: z
      .number()
      .optional()
      .describe(
        "Override video duration in seconds. If omitted, uses the template default (~7s)."
      ),
    fps: z
      .number()
      .optional()
      .describe(
        "Frames per second. Defaults to 30."
      ),
  },
  async ({ version, duration, fps }) => {
    const validVersions = ["v1", "v2", "v3", "v4"];
    if (!validVersions.includes(version)) {
      return {
        content: [
          {
            type: "text",
            text: `Unknown version "${version}". Available: ${validVersions.join(", ")}`,
          },
        ],
        isError: true,
      };
    }

    const args = [VIDEO_SCRIPT, version];
    if (duration) args.push("--duration", String(duration));
    if (fps) args.push("--fps", String(fps));

    return new Promise((resolve) => {
      execFile(NODE_BIN, args, { cwd: SHORTS_DIR, timeout: 120_000 }, (err, stdout, stderr) => {
        if (err) {
          resolve({
            content: [
              {
                type: "text",
                text: `Video generation failed.\n\n${stderr || err.message}`,
              },
            ],
            isError: true,
          });
          return;
        }

        const outputFile = path.join(SHORTS_DIR, "output", `${version}.mp4`);
        let sizeInfo = "";
        try {
          const stats = fs.statSync(outputFile);
          sizeInfo = ` (${(stats.size / (1024 * 1024)).toFixed(1)} MB)`;
        } catch {}

        resolve({
          content: [
            {
              type: "text",
              text: `Video generated successfully.\nSaved to: ${outputFile}${sizeInfo}\n\n${stdout}`,
            },
          ],
        });
      });
    });
  }
);

// ── Start ───────────────────────────────────────────────────────────
const transport = new StdioServerTransport();
await server.connect(transport);
