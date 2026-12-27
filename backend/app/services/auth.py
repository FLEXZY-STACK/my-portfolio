import os
import secrets

from fastapi import Header, HTTPException


def require_admin(x_admin_password: str = Header()):
    password = os.getenv("ADMIN_PASSWORD", "")
    if not password or not secrets.compare_digest(x_admin_password.encode(), password.encode()):
        raise HTTPException(401, "Wrong password.")