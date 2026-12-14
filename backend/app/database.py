import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

# 현재 database.py 파일을 기준으로 프로젝트 루트 경로를 구함
# 예: backend/app/database.py → backend/
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL 환경변수가 설정되지 않았습니다.")

# 데이터베이스와 연결하기 위한 엔진 생성
# SQLAlchemy가 데이터베이스와 통신할 때 사용하는 핵심 객체
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,  # 커넥션 풀에서 DB 연결 가져올 때 해당 연결이 유효한지 미리 확인
    echo=True,  # 실습 중 실행 SQL 확인. 운영 환경에서는 False 권장
)

# 데이터베이스 작업에 사용할 Session 객체를 생성하는 클래스
SessionLocal = sessionmaker(
    bind=engine,  # 위에서 생성한 데이터베이스 엔진 연결
    autoflush=False,  # SQL 실행 전 변경된 데이터를 자동으로 DB에 반영하지 않음
    autocommit=False,  # commit()을 직접 호출해야 트랜잭션이 확정됨
)

# SQLAlchemy ORM 모델들이 상속받을 기본 클래스
# DeclarativeBase를 상속받아 사용자 정의 Base 클래스 생성
class Base(DeclarativeBase):
    pass

# API 요청이 들어올 때마다 새로운 Session 객체를 생성하여 제공
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
