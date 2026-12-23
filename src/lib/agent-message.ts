import { profile } from "@/content/profile";

export type AgentInline =
  | { type: "text"; text: string }
  | { type: "break" }
  | { type: "bold"; children: AgentInline[] }
  | { type: "italic"; children: AgentInline[] }
  | { type: "strike"; children: AgentInline[] }
  | { type: "code"; text: string }
  | { type: "link"; label: AgentInline[]; href: string; external: boolean };

export type AgentBlock =
  | { type: "paragraph"; children: AgentInline[] }
  | { type: "heading"; level: number; children: AgentInline[] }
  | { type: "list"; ordered: boolean; items: AgentInline[][] }
  | { type: "quote"; children: AgentInline[] }
  | { type: "code"; language: string; value: string }
  | { type: "hr" };

const internalPaths = Array.from(
  new Set(["/", ...profile.sitePages.map((page) => page.href)]),
).sort((a, b) => b.length - a.length);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const barePathAlternation = internalPaths.map(escapeRegExp).join("|");

const inlinePattern = new RegExp(
  [
    "`([^`\\n]+)`",
    "\\[([^\\]\\n]{1,120})\\]\\((\\/[^)\\s]+|https?:\\/\\/[^)\\s]+)\\)",
    "~~([^\\n]+?)~~",
    "\\*\\*\\*([^\\n]+?)\\*\\*\\*",
    "___([^\\n]+?)___",
    "\\*\\*([^\\n]+?)\\*\\*",
    "__([^\\n]+?)__",
    "\\*([^\\n*]+?)\\*",
    "_([^\\n_]+?)_",
    `(${barePathAlternation})(?=$|[^\\w/-])`,
  ].join("|"),
  "g",
);

const blockStartPattern =
  /^\s*(?:```|#{1,6}\s+|>\s?|[-*+]\s+|\d+[.)]\s+|(?:---+|\*\*\*+|___+)\s*$)/;

function resolveHref(target: string): { href: string; external: boolean } | null {
  if (internalPaths.includes(target)) {
    return { href: target, external: false };
  }

  if (/^https?:\/\//i.test(target)) {
    try {
      const url = new URL(target);
      if (url.protocol === "https:" || url.protocol === "http:") {
        return { href: url.toString(), external: true };
      }
    } catch {
      return null;
    }
  }

  return null;
}

function parseInline(text: string): AgentInline[] {
  const nodes: AgentInline[] = [];
  let cursor = 0;

  function pushText(part: string) {
    if (!part) return;
    part.split("\n").forEach((line, index) => {
      if (index > 0) nodes.push({ type: "break" });
      if (!line) return;
      const previous = nodes[nodes.length - 1];
      if (previous?.type === "text") {
        previous.text += line;
      } else {
        nodes.push({ type: "text", text: line });
      }
    });
  }

  for (const match of text.matchAll(inlinePattern)) {
    const index = match.index ?? 0;
    const end = index + match[0].length;
    const previousChar = index > 0 ? text[index - 1] : "";

    if (match[1] !== undefined) {
      pushText(text.slice(cursor, index));
      nodes.push({ type: "code", text: match[1] });
      cursor = end;
      continue;
    }

    if (match[2] !== undefined) {
      const resolved = resolveHref(match[3]);
      if (!resolved) {
        pushText(text.slice(cursor, end));
        cursor = end;
        continue;
      }
      pushText(text.slice(cursor, index));
      nodes.push({ type: "link", label: parseInline(match[2]), ...resolved });
      cursor = end;
      continue;
    }

    if (match[4] !== undefined) {
      pushText(text.slice(cursor, index));
      nodes.push({ type: "strike", children: parseInline(match[4]) });
      cursor = end;
      continue;
    }

    const boldItalic = match[5] ?? match[6];
    if (boldItalic !== undefined) {
      pushText(text.slice(cursor, index));
      nodes.push({
        type: "bold",
        children: [{ type: "italic", children: parseInline(boldItalic) }],
      });
      cursor = end;
      continue;
    }

    const bold = match[7] ?? match[8];
    if (bold !== undefined) {
      if (match[0].startsWith("_") && /[\w]/.test(previousChar)) {
        pushText(text.slice(cursor, end));
        cursor = end;
        continue;
      }
      pushText(text.slice(cursor, index));
      nodes.push({ type: "bold", children: parseInline(bold) });
      cursor = end;
      continue;
    }

    const italic = match[9] ?? match[10];
    if (italic !== undefined) {
      if (match[0].startsWith("_") && /[\w]/.test(previousChar)) {
        pushText(text.slice(cursor, end));
        cursor = end;
        continue;
      }
      pushText(text.slice(cursor, index));
      nodes.push({ type: "italic", children: parseInline(italic) });
      cursor = end;
      continue;
    }

    const barePath = match[11];
    if (barePath && internalPaths.includes(barePath) && !/[\w/]/.test(previousChar)) {
      pushText(text.slice(cursor, index));
      nodes.push({
        type: "link",
        label: [{ type: "text", text: barePath }],
        href: barePath,
        external: false,
      });
      cursor = end;
      continue;
    }

    pushText(text.slice(cursor, end));
    cursor = end;
  }

  pushText(text.slice(cursor));
  return nodes;
}

export function parseAgentMessage(content: string): AgentBlock[] {
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  const blocks: AgentBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index++;
      continue;
    }

    const fence = line.match(/^\s*```(\S*)\s*$/);
    if (fence) {
      const codeLines: string[] = [];
      index++;
      while (index < lines.length && !/^\s*```\s*$/.test(lines[index])) {
        codeLines.push(lines[index]);
        index++;
      }
      if (index < lines.length) index++;
      blocks.push({ type: "code", language: fence[1] || "", value: codeLines.join("\n") });
      continue;
    }

    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
      blocks.push({ type: "hr" });
      index++;
      continue;
    }

    const heading = line.match(/^\s*(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      blocks.push({
        type: "heading",
        level: heading[1].length,
        children: parseInline(heading[2]),
      });
      index++;
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (index < lines.length && /^\s*>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^\s*>\s?/, ""));
        index++;
      }
      blocks.push({ type: "quote", children: parseInline(quoteLines.join("\n")) });
      continue;
    }

    const unordered = line.match(/^\s*[-*+]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      const itemPattern = ordered ? /^\s*\d+[.)]\s+(.+)$/ : /^\s*[-*+]\s+(.+)$/;
      const items: AgentInline[][] = [];
      while (index < lines.length) {
        const item = lines[index].match(itemPattern);
        if (item) {
          items.push(parseInline(item[1]));
          index++;
          continue;
        }
        if (items.length > 0 && /^\s{2,}\S/.test(lines[index])) {
          const last = items[items.length - 1];
          last.push({ type: "break" }, ...parseInline(lines[index].trim()));
          index++;
          continue;
        }
        break;
      }
      blocks.push({ type: "list", ordered: Boolean(ordered), items });
      continue;
    }

    const paragraphLines: string[] = [];
    while (index < lines.length && lines[index].trim()) {
      if (blockStartPattern.test(lines[index])) break;
      paragraphLines.push(lines[index]);
      index++;
    }

    if (paragraphLines.length > 0) {
      blocks.push({ type: "paragraph", children: parseInline(paragraphLines.join("\n")) });
      continue;
    }

    index++;
  }

  return blocks;
}
