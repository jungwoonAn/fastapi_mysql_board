from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, Query, Response
from sqlalchemy import func, select
from sqlalchemy.orm import Session
from starlette.middleware.cors import CORSMiddleware

from .database import get_db
from . import models, schemas

app = FastAPI(title="Notice Board API")

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DbSession = Annotated[Session, Depends(get_db)]


# 게시글 목록 조회
@app.get("/posts", response_model=list[schemas.PostResponse])
def get_posts(
        db: DbSession,
        page: Annotated[int, Query(ge=1)] = 1
):
    offset = (page - 1) * 5

    stmt = (
        select(models.Post)
        .order_by(models.Post.id.desc())
        .offset(offset)
        .limit(5)
    )
    return db.scalars(stmt).all()

# 게시글 수 조회
@app.get("/posts/total")
def get_posts_total(db: DbSession):
    total = db.scalar(
        select(func.count()).select_from(models.Post)
    )
    return {"total": total}

# 게시글 상세 조회
@app.get("/posts/{post_id}", response_model=schemas.PostResponse)
def get_post(post_id: int, db: DbSession):
    post = db.get(models.Post, post_id)

    if post is None:
        raise HTTPException(
            status_code=404,
            detail="게시글을 찾을 수 없습니다."
        )

    return post

# 게시글 등록
@app.post(
    "/posts",
    response_model=schemas.PostResponse,
    status_code=201
)
def create_post(data: schemas.PostCreate, db: DbSession):
    post = models.Post(
        title=data.title,
        body=data.body,
        writer=data.writer
    )

    db.add(post)
    db.commit()
    db.refresh(post)

    return post

# 게시글 수정
@app.put("/posts/{post_id}", response_model=schemas.PostResponse)
def update_post(
        post_id: int,
        data: schemas.PostUpdate,
        db: DbSession
):
    post = db.get(models.Post, post_id)

    if post is None:
        raise HTTPException(status_code=404, detail="게시글을 찾을 수 없습니다.")

    post.title = data.title
    post.body = data.body

    db.commit()
    db.refresh(post)
    return post

# 게시글 삭제
@app.delete("/posts/{post_id}", status_code=204)
def delete_post(post_id: int, db: DbSession):
    post = db.get(models.Post, post_id)

    if post is None:
        raise HTTPException(status_code=404, detail="게시글을 찾을 수 없습니다.")

    db.delete(post)
    db.commit()
    return Response(status_code=204)
