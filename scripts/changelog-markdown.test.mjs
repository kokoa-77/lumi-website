import assert from "node:assert/strict";
import test from "node:test";
import { parseInlineMarkdown, parseReleaseBlocks } from "../src/lib/changelogMarkdown.ts";

test("parses links, bold text, and inline code cleanly", () => {
  const tokens = parseInlineMarkdown(
    "Report bugs on [GitHub Issues](https://github.com/kokoa-77/LumiLauncher/issues/new/choose) with **bold** and `SHA-256`.",
  );
  assert.deepEqual(tokens, [
    { type: "text", value: "Report bugs on " },
    {
      type: "link",
      label: "GitHub Issues",
      href: "https://github.com/kokoa-77/LumiLauncher/issues/new/choose",
    },
    { type: "text", value: " with " },
    { type: "bold", children: [{ type: "text", value: "bold" }] },
    { type: "text", value: " and " },
    { type: "code", value: "SHA-256" },
    { type: "text", value: "." },
  ]);
});

test("strips unsafe non-http(s) link schemes to plain text", () => {
  const tokens = parseInlineMarkdown(
    "Click [here](javascript:alert(1)) or [mail](mailto:a@b.com).",
  );
  assert.deepEqual(tokens, [
    { type: "text", value: "Click " },
    { type: "text", value: "here" },
    { type: "text", value: " or " },
    { type: "text", value: "mail" },
    { type: "text", value: "." },
  ]);
});

test("parses release blocks into headings, quotes, list items, and paragraphs", () => {
  const blocks = parseReleaseBlocks(
    "Summary line\n\n> **Note:** Visit [Issues](https://example.com)\n\n### ✨ What's Changed\n- 🚀 **Fast** — `ok`",
  );
  assert.equal(blocks.length, 4);
  assert.equal(blocks[0]?.type, "p");
  assert.equal(blocks[1]?.type, "quote");
  assert.equal(blocks[2]?.type, "h3");
  assert.equal(blocks[3]?.type, "li");
});
