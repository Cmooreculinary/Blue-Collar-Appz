from datetime import datetime, timezone
from typing import Literal, Optional
from pydantic import BaseModel, EmailStr, field_validator


class LeadIn(BaseModel):
    name: str
    email: EmailStr
    org: Optional[str] = None
    product: Optional[str] = None
    intent: Literal["Demo", "Partner", "Invest", "Just curious"]
    message: Optional[str] = None

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Name cannot be empty")
        return v.strip()[:120]

    @field_validator("message")
    @classmethod
    def trim_message(cls, v: Optional[str]) -> Optional[str]:
        if v:
            return v.strip()[:2000]
        return v


class LeadDoc(LeadIn):
    created_at: datetime = None  # type: ignore[assignment]
    source: str = "showcase-app"

    def model_post_init(self, __context: object) -> None:
        if self.created_at is None:
            self.created_at = datetime.now(timezone.utc)


class WaitlistIn(BaseModel):
    email: EmailStr
    product: str

    @field_validator("product")
    @classmethod
    def trim_product(cls, v: str) -> str:
        return v.strip()[:120]


class WaitlistDoc(WaitlistIn):
    created_at: datetime = None  # type: ignore[assignment]

    def model_post_init(self, __context: object) -> None:
        if self.created_at is None:
            self.created_at = datetime.now(timezone.utc)


class Product(BaseModel):
    slug: str
    name: str
    tagline: str
    category: str
    status: str
    blurb: str
    who: str
    features: list[str]
    live_url: Optional[str] = None
    badge: Optional[str] = None
