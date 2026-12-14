from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class PostCreate(BaseModel):
    title: str = Field(min_length=1, max_length=500)
    body: str
    writer: str = Field(min_length=1, max_length=20)


class PostUpdate(BaseModel):
    title: str = Field(min_length=1, max_length=500)
    body: str


class PostResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str | None
    body: str | None
    writer: str | None
    wdate: datetime | None
