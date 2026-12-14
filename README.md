# FastAPI + MySQL + Vue 게시판 실습

FastAPI로 REST API를 만들고, SQLAlchemy 2.0으로 MySQL의 `posts` 테이블을 조회·등록·수정·삭제한 뒤, Vue 3 클라이언트(Axios)에서 호출하는 강의 실습 프로젝트입니다.

```
Vue 3 (Vite, :5173) ──Axios──▶ Vite Proxy (/api) ──▶ FastAPI (:8000) ──SQLAlchemy──▶ MySQL (noticedb.posts)
```

## 학습 목표

- MySQL 데이터베이스, 사용자 계정, `posts` 테이블을 구성한다.
- FastAPI로 GET / POST / PUT / DELETE API를 구현한다.
- Path Parameter, Query Parameter, Pydantic 요청 스키마를 사용한다.
- SQLAlchemy 2.0의 Engine, Session, ORM 모델로 MySQL 데이터를 처리한다.
- CORS를 설정하고 Vue.js에서 Axios로 게시판 API를 호출한다.

## 실습 구성

| 단계 | 내용 | 결과물 |
|------|------|--------|
| Step 1 | MySQL 설치, 계정·DB·테이블 생성, 초기 데이터 입력 | `noticedb.posts` |
| Step 2 | Python/FastAPI 환경, 서버 실행, GET·HTML·POST·REST API | 기본 FastAPI 서버 |
| Step 3 | SQLAlchemy 연동, 게시글 CRUD, 예외 처리, CORS | 게시판 REST API |
| Step 4 | Vue.js + Axios 연동 | 목록·상세·등록·수정·삭제 화면 |

## 기술 스택

| 구분 | 사용 기술 |
|------|-----------|
| 데이터베이스 | MySQL 8.x |
| 백엔드 | Python 3.11 이상, FastAPI, Uvicorn |
| ORM / 드라이버 | SQLAlchemy 2.0, PyMySQL (+ cryptography) |
| 검증 | Pydantic |
| 프런트엔드 | Vue 3, Vite, Vue Router, Axios, Bootstrap |
| 도구 | VS Code, MySQL Workbench |

## 프로젝트 구조

```
fastapi-mysql-board/
├─ backend/
│  ├─ app/
│  │  ├─ __init__.py
│  │  ├─ main.py        # 라우터(API)
│  │  ├─ database.py    # Engine, SessionLocal, get_db
│  │  ├─ models.py      # ORM 모델 (Post)
│  │  └─ schemas.py     # Pydantic 스키마
│  ├─ .env              # DATABASE_URL (Git에 올리지 않음)
│  └─ requirements.txt
└─ frontend/
   └─ src/
      ├─ components/    # HomePage, PostList, PostWrite, PostRead, PostUpdate
      ├─ router/index.js
      ├─ api.js         # Axios 인스턴스 (baseURL '/api')
      ├─ App.vue
      └─ main.js
```

## 빠른 시작

### 1. 데이터베이스 (MySQL Workbench에서 root로 실행)

```sql
CREATE DATABASE noticedb DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'admin'@'localhost' IDENTIFIED BY '1234';
GRANT ALL PRIVILEGES ON noticedb.* TO 'admin'@'localhost';

USE noticedb;
CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(500),
  body TEXT,
  writer VARCHAR(20),
  wdate DATETIME DEFAULT CURRENT_TIMESTAMP
) DEFAULT CHARSET=utf8mb4;
```

초기 데이터는 강의자료 Step 1-4의 `INSERT` 문을 사용합니다.

### 2. 백엔드

```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1          # macOS/Linux: source .venv/bin/activate
pip install fastapi "uvicorn[standard]" sqlalchemy pymysql cryptography python-dotenv python-multipart
```

`backend/.env`:

```
DATABASE_URL=mysql+pymysql://admin:1234@127.0.0.1:3306/noticedb?charset=utf8mb4
```

```bash
uvicorn app.main:app --reload --port 8000
```

- API 문서(Swagger UI): http://127.0.0.1:8000/docs
- 대체 문서: http://127.0.0.1:8000/redoc

### 3. 프런트엔드

```bash
cd frontend
npm install
npm install vue-router axios bootstrap
npm run dev
```

http://localhost:5173 으로 접속합니다. 백엔드(8000)가 먼저 실행 중이어야 합니다.

## API 명세

| 기능 | 메서드 | 경로 | 성공 응답 |
|------|--------|------|-----------|
| 게시글 목록 (5개씩) | GET | `/posts?page=1` | 200 |
| 게시글 수 | GET | `/posts/total` | 200 `{"total": 28}` |
| 게시글 상세 | GET | `/posts/{post_id}` | 200 / 없으면 404 |
| 게시글 등록 | POST | `/posts` | 201 |
| 게시글 수정 | PUT | `/posts/{post_id}` | 200 / 없으면 404 |
| 게시글 삭제 | DELETE | `/posts/{post_id}` | 204 / 없으면 404 |

요청 데이터 검증에 실패하면 422가 반환됩니다. `/posts/total`은 `/posts/{post_id}`보다 먼저 선언해야 합니다.

## 화면 경로 (Vue Router)

| 경로 | 화면 |
|------|------|
| `/` | 홈 |
| `/posts` | 게시글 목록 |
| `/posts/write` | 게시글 등록 |
| `/posts/read/:id` | 게시글 상세·삭제 |
| `/posts/update/:id` | 게시글 수정 |

## 주의 사항

- **페이지 크기는 백엔드 `limit(5)`와 Vue의 `lastPage` 계산(`/ 5`)이 같아야 합니다.**
- **Vite Proxy는 `/api`로 설정합니다.** `/posts`를 그대로 프록시하면 화면 경로와 겹쳐 새로고침 시 JSON이 표시됩니다. `vite.config.js`에서 `/api` → `http://127.0.0.1:8000` 으로 전달하고 `/api` 접두사를 제거(rewrite)합니다.
- MySQL 8의 기본 인증 방식을 위해 `cryptography` 패키지가 필요합니다.
- `.env`는 `.gitignore`에 등록하고, 실습용 비밀번호(`1234`)는 운영에서 사용하지 않습니다.
- 수정·삭제 버튼을 작성자에 따라 숨기는 것은 편의 기능일 뿐 보안이 아닙니다. 실제 서비스는 백엔드에서 권한을 검증해야 합니다.
- `echo=True`는 실습용 SQL 로그입니다. 운영에서는 끕니다.

## 자주 발생하는 오류

| 오류 | 확인 사항 |
|------|-----------|
| `ModuleNotFoundError` | 가상환경 활성화, 패키지 설치, 실행 위치(backend 폴더) |
| `Access denied for user` | 계정·비밀번호·host, GRANT 권한 |
| `Can't connect to MySQL server` | MySQL 서비스 실행 여부, 포트 3306 |
| `Unknown database` / `Table doesn't exist` | `noticedb`, `posts` 생성 여부 |
| CORS policy 오류 | Vue 실제 origin과 `allow_origins` 일치 여부 |
| 422 Unprocessable Entity | 요청 JSON 필드명·자료형·필수값 |
| 404 Not Found | 요청 URL 및 게시글 ID |

## 실습 점검표

- [ ] MySQL이 실행 중이고 `admin` 계정으로 `noticedb`에 접속된다.
- [ ] `posts` 테이블에 초기 데이터가 있다.
- [ ] FastAPI가 8000 포트에서 실행되고 `/docs`가 열린다.
- [ ] 목록·개수·상세 조회가 동작한다.
- [ ] 등록·수정·삭제가 동작한다.
- [ ] 존재하지 않는 ID에 404가 반환된다.
- [ ] Vue에서 목록(5개씩 페이지 이동)과 등록·수정·삭제가 동작한다.
- [ ] `/posts`를 새로고침해도 화면이 표시된다.

## 추가 과제

1. 제목이 비어 있거나 500자를 넘을 때 검증 오류 응답을 확인한다.
2. 작성자(writer)를 선택·입력하도록 Vue 화면을 개선한다.
3. DB 접속 정보를 `.env`로 관리하고 `.gitignore`에 등록했는지 확인한다.
