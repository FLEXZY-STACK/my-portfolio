from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.message import Message
from app.schemas.message import MessageCreate, MessageOut
from app.services.auth import require_admin

router = APIRouter(prefix="/api/messages", tags=["messages"])
admin = [Depends(require_admin)]


def find(message_id: int, db: Session):
    message = db.get(Message, message_id)
    if not message:
        raise HTTPException(404, "Message not found.")
    return message


@router.post("", status_code=201)
def create_message(data: MessageCreate, db: Session = Depends(get_db)):
    db.add(Message(**data.model_dump()))
    db.commit()
    return {"detail": "Message sent."}


@router.get("", response_model=list[MessageOut], dependencies=admin)
def list_messages(db: Session = Depends(get_db)):
    return db.scalars(select(Message).order_by(Message.id.desc())).all()


@router.patch("/{message_id}", response_model=MessageOut, dependencies=admin)
def mark_read(message_id: int, db: Session = Depends(get_db)):
    message = find(message_id, db)
    message.is_read = True
    db.commit()
    return message


@router.delete("/{message_id}", status_code=204, dependencies=admin)
def delete_message(message_id: int, db: Session = Depends(get_db)):
    db.delete(find(message_id, db))
    db.commit()