# DeviceSafe local MVP

## Run it

Requires Node.js 18 or later. No package install is needed.

1. In PowerShell, from the workspace folder, run `node medical-device-server.js`.
2. Open `http://127.0.0.1:4173` in a browser.
3. The first run creates `data/medical-device-workspace.json`; subsequent runs load saved records from that file.
4. Stop the local server with Ctrl+C. The JSON file remains on disk.

Set `DEVICE_SAFE_PORT` to use a different local port or `DEVICE_SAFE_DATA_DIR` to use another local data directory. The service binds to `127.0.0.1` and serves only the app and approved reference files.

## Working workflows

- Add device families and record intended use, model, FDA status, route, lifecycle gate, owner, risk state and traceability flag.
- Create FDA pathway assessments with product function, intended user, care impact, combination-product screen, source/notes and reviewer.
- Add design evidence and update its status; add hazards and risk controls.
- Record pharmacy receiving checks for supplier, authorization, lot/UDI, packaging, storage and recall status.
- Log complaints, record patient impact and containment, assign owners, and update the role-specific Part 803 assessment and complaint status.
- Create change/correction-removal records and move them through assessment, evidence, regulatory review, field action and closure.
- Record management decisions and download a JSON evidence index of all workspace records.

## Scope and limitations

This is a single-user local MVP for workflow demonstration and internal requirements discovery. It is not a validated QMS, electronic signature system, FDA submission system, or production security boundary. It does not send MDRs to FDA or determine reportability, device classification, 510(k)/De Novo/PMA need, Part 806 reportability, or legal compliance. Human regulatory/quality review remains part of every decision.

The server has no authentication or role-based permissions. Keep it on the local machine and **do not enter patient-identifiable, protected health, credentials, or other sensitive data**. Before multi-user, network or production use, add authentication, authorization, audit trails, encryption/key management, validated backups, record-retention/deletion policy, secure deployment, concurrency controls and formal validation under the organization’s QMS.
