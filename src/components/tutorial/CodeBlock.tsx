import { useState } from 'react';
import type { CodeSnippet } from '../../data/types';

interface CodeBlockProps {
  snippet: CodeSnippet;
}

export function CodeBlock({ snippet }: CodeBlockProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 1600);
    } catch {
      setCopyState('failed');
      window.setTimeout(() => setCopyState('idle'), 2000);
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
            {copyState === 'copied' ? 'Copied!' : copyState === 'failed' ? 'Copy failed' : 'Copy'}
          </button>
        </div>
      </div>
      <pre>
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
}
