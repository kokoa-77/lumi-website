export type InlineToken =
  | { type: "text"; value: string }
  | { type: "code"; value: string }
  | { type: "bold"; children: Array<{ type: "text" | "code"; value: string }> }
  | { type: "link"; label: string; href: string };

export type ReleaseBlock = {
  type: "h3" | "quote" | "li" | "p";
  tokens: InlineToken[];
};

const SAFE_URL_RE = /^https?:\/\/[^\s)>]+$/i;

export function splitInlineCode(text: string): Array<{ type: "text" | "code"; value: string }> {
  const parts: Array<{ type: "text" | "code"; value: string }> = [];
  const regex = /`([^`]+)`/g;
  let last = 0;
  for (const match of text.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > last) {
      parts.push({ type: "text", value: text.slice(last, idx) });
    }
    parts.push({ type: "code", value: match[1] ?? "" });
    last = idx + match[0].length;
  }
  if (last < text.length) {
    parts.push({ type: "text", value: text.slice(last) });
  }
  return parts.length > 0 ? parts : [{ type: "text", value: text }];
}

export function parseInlineMarkdown(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const tokenRe = /\[([^\]]+)\]\(([^\s()]+(?:\([^\s()]*\)[^\s()]*)*)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let last = 0;

  for (const match of text.matchAll(tokenRe)) {
    const idx = match.index ?? 0;
    if (idx > last) {
      tokens.push({ type: "text", value: text.slice(last, idx) });
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const label = match[1];
      const href = match[2];
      if (SAFE_URL_RE.test(href)) {
        tokens.push({ type: "link", label, href });
      } else {
        tokens.push({ type: "text", value: label });
      }
    } else if (match[3] !== undefined) {
      tokens.push({ type: "bold", children: splitInlineCode(match[3]) });
    } else if (match[4] !== undefined) {
      tokens.push({ type: "code", value: match[4] });
    }

    last = idx + match[0].length;
  }

  if (last < text.length) {
    tokens.push({ type: "text", value: text.slice(last) });
  }

  return tokens.length > 0 ? tokens : [{ type: "text", value: text }];
}

export function parseReleaseBlocks(body: string): ReleaseBlock[] {
  const blocks: ReleaseBlock[] = [];
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line === ">" || line === "---") continue;
    if (line.startsWith("### ")) {
      blocks.push({ type: "h3", tokens: parseInlineMarkdown(line.slice(4).trim()) });
    } else if (line.startsWith("## ")) {
      blocks.push({ type: "h3", tokens: parseInlineMarkdown(line.slice(3).trim()) });
    } else if (line.startsWith("> ")) {
      blocks.push({ type: "quote", tokens: parseInlineMarkdown(line.slice(2).trim()) });
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      blocks.push({ type: "li", tokens: parseInlineMarkdown(line.slice(2).trim()) });
    } else {
      blocks.push({ type: "p", tokens: parseInlineMarkdown(line) });
    }
  }
  return blocks;
}
