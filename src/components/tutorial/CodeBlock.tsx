import { useState } from 'react';
import type { CodeSnippet } from '../../data/types';

interface CodeBlockProps {
  snippet: CodeSnippet;
}

export function CodeBlock({ snippet }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-title">{snippet.title}</span>
        <div className="code-actions">
          <span className="code-lang">{snippet.language}</span>
          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={`Copy ${snippet.title}`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      <pre>
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
}
