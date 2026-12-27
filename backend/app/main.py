import json
from pathlib import Path
from uuid import uuid4

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile
from fastapi.staticfiles import StaticFiles

from app.database import Base, engine
from app.routers import messages
from app.services.auth import require_admin

BASE = Path(__file__).resolve().parent.parent
UPLOADS = BASE / "uploads"
DATA = BASE / "achievements.json"
UPLOADS.mkdir(exist_ok=True)
Base.metadata.create_all(engine)

# Allowed file types and the bytes each file must start with
TYPES = {".pdf": b"%PDF", ".png": b"\x89PNG", ".jpg": b"\xff\xd8", ".jpeg": b"\xff\xd8"}
MAX_SIZE = 5 * 1024 * 1024

app = FastAPI(title="Portfolio API")
app.include_router(messages.router)
app.mount("/uploads", StaticFiles(directory=UPLOADS), name="uploads")


def load():
    return json.loads(DATA.read_text(encoding="utf-8")) if DATA.exists() else []


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.get("/achievements.json")
def list_achievements():
    return load()


@app.post("/api/achievements", status_code=201, dependencies=[Depends(require_admin)])
def add_achievement(
    title: str = Form(min_length=3, max_length=150),
    file: UploadFile = File(),
):
    ext = Path(file.filename or "").suffix.lower()
    data = file.file.read(MAX_SIZE + 1)
    if ext not in TYPES or not data.startswith(TYPES[ext]):
        raise HTTPException(400, "Upload a real PDF, PNG or JPG file.")
    if len(data) > MAX_SIZE:
        raise HTTPException(400, "The file must be under 5 MB.")

    name = f"{uuid4().hex}{ext}"
    (UPLOADS / name).write_bytes(data)
    item = {"title": title.strip(), "link": f"/uploads/{name}"}
    DATA.write_text(json.dumps([item, *load()], indent=2), encoding="utf-8")
    return item