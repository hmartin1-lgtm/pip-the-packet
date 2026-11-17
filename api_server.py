#!/usr/bin/env python3
"""Packet Quest progress API: one JSON progress blob per visitor."""
import json, sqlite3, os
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

DATA_DIR = os.environ.get("PQ_DATA_DIR", os.path.expanduser("~/.packet-quest"))
os.makedirs(DATA_DIR, exist_ok=True)
DB = os.path.join(DATA_DIR, "data.db")
db = sqlite3.connect(DB, check_same_thread=False)
db.execute("CREATE TABLE IF NOT EXISTS progress (visitor TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)")
db.commit()

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

def vid(req: Request) -> str:
    return req.headers.get("x-visitor-id") or "local"

@app.get("/api/progress")
def get_progress(request: Request):
    row = db.execute("SELECT data FROM progress WHERE visitor = ?", [vid(request)]).fetchone()
    return json.loads(row[0]) if row else {}

@app.put("/api/progress")
async def put_progress(request: Request):
    body = await request.json()
    if not isinstance(body, dict) or len(json.dumps(body)) > 50000:
        return {"ok": False}
    db.execute("INSERT INTO progress (visitor, data, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP) "
               "ON CONFLICT(visitor) DO UPDATE SET data = excluded.data, updated_at = CURRENT_TIMESTAMP",
               [vid(request), json.dumps(body)])
    db.commit()
    return {"ok": True}

@app.get("/api/health")
def health():
    return {"ok": True}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
