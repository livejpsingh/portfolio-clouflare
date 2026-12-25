import { useState } from 'react';
import { CodeBlock } from '../tutorial/CodeBlock';

type PythonArea = 'web' | 'data' | 'devops';

interface AreaSpec {
  key: PythonArea;
  label: string;
  stack: string[];
  summary: string;
  whenToUse: string;
  snippetTitle: string;
  code: string;
}

const areas: AreaSpec[] = [
  {
    key: 'web',
    label: 'Web (FastAPI / Flask / Django)',
    stack: ['FastAPI', 'Flask', 'Django', 'Pydantic', 'uvicorn'],
    summary:
      'Expose a typed REST endpoint that validates an incoming order payload, rejects bad amounts with HTTP 422, and returns an OpenAPI-documented JSON response.',
    whenToUse: 'Microservices, BFF APIs, AI/RAG model gateways, rapid internal portals.',
    snippetTitle: 'web_api.py (FastAPI)',
    code: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Orders API")

class OrderRequest(BaseModel):
    order_id: str
    amount_cents: int = Field(gt=0)

@app.post("/orders/validate")
async def validate_order(order: OrderRequest):
    return {
        "order_id": order.order_id,
        "status": "VALID",
        "tier": "HIGH_VALUE" if order.amount_cents >= 100_00 else "STANDARD",
    }`,
  },
  {
    key: 'data',
    label: 'Data (PySpark / Lakehouse)',
    stack: ['PySpark', 'Delta Lake', 'pandas', 'Polars', 'Unity Catalog'],
    summary:
      'Read raw order files at scale, filter invalid records, classify high-value tiers across partitions, and write idempotent Parquet/Delta output.',
    whenToUse: 'Batch ETL, Lakehouse pipelines, analytics aggregations, RAG chunk preprocessing.',
    snippetTitle: 'data_etl.py (PySpark)',
    code: `from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("OrdersETL").getOrCreate()

valid_orders = (
    spark.read.json("s3://lake-raw/orders/2026-12-26/")
    .filter(F.col("amount_cents") > 0)
    .withColumn(
        "tier",
        F.when(F.col("amount_cents") >= 100_00, "HIGH_VALUE").otherwise("STANDARD"),
    )
)

valid_orders.write.mode("overwrite").parquet("s3://lake-curated/orders/2026-12-26/")`,
  },
  {
    key: 'devops',
    label: 'DevOps (CLI & Automation)',
    stack: ['argparse', 'requests', 'boto3', 'GitHub Actions', 'Linux'],
    summary:
      'Smoke-test the deployed order validation endpoint after a rollout using strict timeouts and fail CI/CD with a non-zero exit code if unhealthy.',
    whenToUse: 'Post-deploy smoke tests, log triage, secret rotation helpers, cloud cost cleanup.',
    snippetTitle: 'devops_smoke_check.py',
    code: `import sys
import requests

URL = "https://api.example.com/orders/validate"
payload = {"order_id": "SMOKE-1", "amount_cents": 1500}

try:
    resp = requests.post(URL, json=payload, timeout=5)
    resp.raise_for_status()
    assert resp.json().get("status") == "VALID", "Unexpected validation response"
    print("OK: Order validation endpoint healthy")
except Exception as exc:
    print(f"FAIL: Smoke check error: {exc}", file=sys.stderr)
    sys.exit(1)`,
  },
];

export function PythonTrackSwitcher() {
  const [activeKey, setActiveKey] = useState<PythonArea>('web');
  const active = areas.find((a) => a.key === activeKey) ?? areas[0];

  return (
    <div className="interactive-panel">
      <div className="panel-header">
        <div>
          <h4>Interactive Python 3-Area Switcher</h4>
          <p>Same order-validation goal solved in Web, Data, and DevOps</p>
        </div>
        <div className="filter-pills" role="tablist" aria-label="Python usage area">
          {areas.map((area) => (
            <button
              key={area.key}
              type="button"
              role="tab"
              aria-selected={activeKey === area.key}
              className={`filter-pill ${activeKey === area.key ? 'active' : ''}`}
              onClick={() => setActiveKey(area.key)}
            >
              {area.key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="switcher-body" role="tabpanel">
        <div className="switcher-meta">
          <h5>{active.label}</h5>
          <div className="chip-row">
            {active.stack.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <p className="switcher-summary">{active.summary}</p>
        <p className="switcher-use">
          <strong>Best fit:</strong> {active.whenToUse}
        </p>
        <CodeBlock
          snippet={{
            title: active.snippetTitle,
            language: 'python',
            code: active.code,
          }}
        />
      </div>
    </div>
  );
}
