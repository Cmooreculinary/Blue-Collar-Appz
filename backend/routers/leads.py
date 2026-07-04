import os
import logging
from fastapi import APIRouter, Request, HTTPException
from slowapi import Limiter
from slowapi.util import get_remote_address
from database import get_db
from models import LeadIn, LeadDoc, WaitlistIn, WaitlistDoc

log = logging.getLogger(__name__)
limiter = Limiter(key_func=get_remote_address)
router = APIRouter()


async def _notify_lead(lead: LeadDoc) -> None:
    api_key = os.getenv("SENDGRID_API_KEY")
    to_email = os.getenv("NOTIFICATION_EMAIL")
    if not api_key or not to_email:
        return

    import httpx

    body = (
        f"New lead from BCA Showcase\n\n"
        f"Intent: {lead.intent}\n"
        f"Name: {lead.name}\n"
        f"Email: {lead.email}\n"
        f"Org: {lead.org or '—'}\n"
        f"Product: {lead.product or '—'}\n"
        f"Message: {lead.message or '—'}\n"
        f"Source: {lead.source}\n"
        f"Time: {lead.created_at.isoformat()}"
    )

    try:
        async with httpx.AsyncClient() as client:
            await client.post(
                "https://api.sendgrid.com/v3/mail/send",
                headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
                json={
                    "personalizations": [{"to": [{"email": to_email}]}],
                    "from": {"email": to_email},
                    "subject": f"[BCA] New {lead.intent} lead — {lead.name}",
                    "content": [{"type": "text/plain", "value": body}],
                },
                timeout=8.0,
            )
    except Exception as exc:
        log.warning("Notification email failed: %s", exc)


@router.post("/lead")
@limiter.limit("10/minute")
async def submit_lead(request: Request, payload: LeadIn):
    doc = LeadDoc(**payload.model_dump())
    db = get_db()
    result = db["leads"].insert_one(doc.model_dump())
    await _notify_lead(doc)
    return {"ok": True, "id": str(result.inserted_id)}


@router.post("/waitlist")
@limiter.limit("20/minute")
async def join_waitlist(request: Request, payload: WaitlistIn):
    doc = WaitlistDoc(**payload.model_dump())
    db = get_db()
    db["waitlist"].update_one(
        {"email": doc.email, "product": doc.product},
        {"$setOnInsert": doc.model_dump()},
        upsert=True,
    )
    return {"ok": True}
