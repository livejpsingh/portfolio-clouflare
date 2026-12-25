import type { TutorialModuleData } from '../types';

export const ragLlmAgentsModule: TutorialModuleData = {
  id: 'uow-6-2-rag-llm',
  uowId: 'UoW-6.2',
  phase: 'Phase 6 · AI & Generative AI',
  title: 'RAG, LLMs, Agentic Workflows & Responsible AI',
  subtitle:
    'Building grounded, cost-aware enterprise AI systems with chunking, vector stores, LangGraph, MCP tools, and safety guardrails.',
  difficulty: 'Zero → Pro',
  tags: ['RAG', 'LLM', 'pgvector', 'Pinecone', 'LangGraph', 'MCP', 'Responsible AI'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Why RAG Beats Fine-Tuning for Company Knowledge',
      summary:
        'An LLM predicts fluent text from training weights—it does not know your private policies, live inventory, or today’s runbooks. RAG (Retrieval-Augmented Generation) injects verified facts into the prompt at query time.',
      bullets: [
        'RAG keeps knowledge fresh: update a document, re-embed its chunks, and answers update immediately.',
        'Citations reduce hallucinations because the model answers strictly from retrieved passages.',
        'Use Small Language Models (SLMs) for classification/routing; reserve frontier LLMs for complex reasoning.',
      ],
      callout: {
        tone: 'tip',
        title: 'First Principle of Enterprise AI',
        body: 'Garbage retrieval guarantees garbage generation. Spend 80% of your engineering effort on clean chunking, metadata filtering, and evaluation—not tweaking adjectives in the prompt.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'End-to-End RAG Pipeline: Chunk, Embed, Retrieve, Ground',
      summary:
        'Every production RAG system has two halves: an offline ingestion pipeline and a low-latency online query path.',
      bullets: [
        'Chunking: Split docs semantically (headers/paragraphs, ~400–800 tokens with ~10–15% overlap) and attach tenant/ACL metadata.',
        'Hybrid Search: Combine vector similarity (pgvector, Pinecone, Weaviate, Azure AI Search) with keyword BM25 for exact IDs and codes.',
        'Reranking: Pull top 20 candidates cheaply, then rerank down to the best 3–5 chunks before calling the LLM.',
      ],
      code: {
        title: 'rag_query.py (Grounded Prompt + Strict Fallback)',
        language: 'python',
        code: `chunks = vector_store.hybrid_search(
    query=user_question,
    filters={"tenant_id": tenant_id, "role": user_role},
    top_k=5,
)

context = "\\n\\n".join(f"[{c.id}] {c.text}" for c in chunks)
system_prompt = (
    "Answer ONLY using the numbered context below. "
    "Cite source IDs like [doc-3]. "
    "If the context does not contain the answer, say 'Not found in provided sources.'"
)`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Agentic Workflows, MCP Servers & Observability (Langfuse)',
      summary:
        'When a single RAG lookup is not enough, orchestrate bounded steps with LangGraph/AutoGen and expose enterprise actions through typed MCP tool surfaces.',
      bullets: [
        'MCP (Model Context Protocol) standardizes how models discover and call read/write tools with strict schemas.',
        'Keep agent graphs deterministic: explicit max_steps, tool timeouts, and human approval before money-moving or destructive actions.',
        'Trace prompts, retrieved chunks, token usage, latency, and thumbs-up/down scores in Langfuse.',
      ],
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Responsible AI: Security, Hallucinations & Token Cost',
      summary:
        'Shipping GenAI to real users introduces brand-new threat models beyond classic OWASP Top 10.',
      bullets: [
        'Prompt-Injection Defense: Treat retrieved documents and user input as untrusted data—never grant broad admin tools directly to an LLM.',
        'ACL Enforcement: Filter vector search by tenant_id and user permissions BEFORE chunks ever reach the prompt context.',
        'PII Redaction & Cost Control: Strip sensitive fields before calling external APIs; cache frequent embeddings and monitor token/request cost.',
      ],
      callout: {
        tone: 'warning',
        title: 'Critical Security Mistake',
        body: 'Filtering permissions AFTER the LLM answers leaks confidential HR or banking data through the model output. Enforce ACLs at retrieval time.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'RAG & GenAI Production Launch Checklist',
      summary: 'Verify these five gates before putting an LLM feature in front of users.',
      bullets: [
        'Are tenant/ACL filters applied inside the vector store query itself?',
        'Does the app have a golden evaluation dataset measuring faithfulness & retrieval recall?',
        'Are PII fields redacted and prompt-injection defenses tested?',
        'Do tool-calling agents require human approval for state-changing actions?',
        'Are per-request token limits, fallback models, and latency/cost dashboards live?',
      ],
    },
  ],
};
