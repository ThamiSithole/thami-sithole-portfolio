import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { parseAgentMessage, type AgentBlock, type AgentInline } from "@/lib/agent-message";

function renderInline(nodes: AgentInline[], keyPrefix: string): ReactNode {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;

    switch (node.type) {
      case "text":
        return <Fragment key={key}>{node.text}</Fragment>;
      case "break":
        return <br key={key} />;
      case "bold":
        return <strong key={key}>{renderInline(node.children, key)}</strong>;
      case "italic":
        return <em key={key}>{renderInline(node.children, key)}</em>;
      case "strike":
        return <del key={key}>{renderInline(node.children, key)}</del>;
      case "code":
        return (
          <code key={key} className="rounded bg-ink px-1 py-0.5 font-mono text-[0.75rem] text-text">
            {node.text}
          </code>
        );
      case "link":
        if (node.external) {
          return (
            <a
              key={key}
              href={node.href}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-agent-link"
            >
              {renderInline(node.label, key)}
            </a>
          );
        }
        return (
          <Link key={key} href={node.href} className="portfolio-agent-link">
            {renderInline(node.label, key)}
          </Link>
        );
    }
  });
}

function renderBlock(block: AgentBlock, index: number): ReactNode {
  const key = `block-${index}`;

  switch (block.type) {
    case "paragraph":
      return <p key={key} className="mb-2 last:mb-0">{renderInline(block.children, key)}</p>;
    case "heading": {
      const className = "mb-1 mt-3 font-bold text-text first:mt-0";
      if (block.level <= 2) {
        return <h3 key={key} className={`${className} text-sm`}>{renderInline(block.children, key)}</h3>;
      }
      if (block.level === 3) {
        return <h4 key={key} className={`${className} text-[0.8125rem]`}>{renderInline(block.children, key)}</h4>;
      }
      return <h5 key={key} className={`${className} text-[0.8125rem]`}>{renderInline(block.children, key)}</h5>;
    }
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      const className = `mb-2 space-y-1 pl-5 last:mb-0 ${block.ordered ? "list-decimal" : "list-disc"}`;
      return (
        <ListTag key={key} className={className}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ListTag>
      );
    }
    case "quote":
      return (
        <blockquote key={key} className="mb-2 border-l-2 border-accent pl-3 italic text-muted last:mb-0">
          {renderInline(block.children, key)}
        </blockquote>
      );
    case "code":
      return (
        <pre key={key} className="mb-2 overflow-x-auto rounded-lg border border-line bg-ink p-2 font-mono text-xs leading-relaxed text-text last:mb-0">
          <code>{block.value}</code>
        </pre>
      );
    case "hr":
      return <hr key={key} className="my-3 border-line" />;
  }
}

export default function AgentMessageContent({ content }: { content: string }) {
  return <>{parseAgentMessage(content).map((block, index) => renderBlock(block, index))}</>;
}
