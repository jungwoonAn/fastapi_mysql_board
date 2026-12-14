from pathlib import Path
from typing import Annotated

from fastapi import FastAPI
from fastapi.params import Form
from starlette.responses import FileResponse

# fastAPI 서버 만들기
app = FastAPI(
    title="Notice Board API",
    description="FastAPI와 MySQL을 이용한 게시판 API",
    version="1.0.0"
)

@app.get("/")
def home():
    return {"message": "안녕하세요. FastAPI 서버입니다."}

# GET 요청하기
@app.get("/pet")
def pet():
    return {"message": "펫용품 쇼핑 페이지입니다."}

@app.get("/beauty")
def beauty():
    return {"message": "뷰티용품 쇼핑 페이지입니다."}

# HTML 파일 응답하기
BASE_DIR = Path(__file__).resolve().parent

@app.get("/home", response_class=FileResponse)
def home_page():
    return FileResponse(BASE_DIR / "index.html")

# Form 데이터 전송 및 POST 요청하기
@app.post("/data")
def receive_data(
    name: Annotated[str, Form()]
):
    print(name)
    return {"message": "전송 완료", "name": name}
