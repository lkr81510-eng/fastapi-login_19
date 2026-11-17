from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, Session
from pydantic import BaseModel
from supabase import create_client_clientOptions

DATABASE_URL = "postgresql://postgres.bsfotolwmlegdqhrfiko:IMiUr7oqAZnQS6zz@aws-1-ap-northeast-1.pooler.supabase.com:5432/postgres"
engine = create_engine(DATABASE_URL)
Base = declarative_base()

SUPABASE_URL = "https://bsfotolwmlegdqhrfiko.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzZm90b2x3bWxlZ2RxaHJmaWtvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3NzYwMTQsImV4cCI6MjExMDM1MjAxNH0.AOOv2ypbgkqE2cdayqI9FDiO02PrB8zEMjgGztBKZmk"
create_client(SUPABASE_URL,SUPRBASE_KEY, options=Clientoptions(flow_type="pkce"))


# 테이블 모델(테이블 이름을 users)
class profile(Base):
    __tablename__ = "profiles"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True)
    email = Column(String(120))
    provider = Column(String(50))
    
class UserCreate(BaseModel):
    username: str
    email: str
    password:str

# 테이블이 없으면 생성
Base.metadata.create_all(bind=engine)

# 요청마다 세션을 열고, 끝나면 닫는 함수
def get_db():
    db = Session(bind=engine)
    try: 
        yield db
    finally:
        db.close()

app = FastAPI()

@app.get("/")
def read_home():
    return {
        "hello" : "world"
    }
    
    
    def save_profile(db:Session,user,username, provider):
        profile=db.get(profile,user.id)
        if profile is None:
            profile(id=user.id, email=user.mail,username)
        
    @app.post("/signup")
    def signup(form:EmailForm, db:Session=Depends(get_db)):
        res = supabase.auth.sign_up({
            "email":form.email,
            "password":form.password
        })
        
        
    