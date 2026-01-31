"""
Database setup and configuration
Using SQLite for MVP, easily upgradeable to PostgreSQL + pgvector
"""
from sqlalchemy import create_engine, Column, String, Integer, Float, DateTime, Text, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import json

Base = declarative_base()

class IdentityOwner(Base):
    """Identity owner who registers their face"""
    __tablename__ = "identity_owners"
    
    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    hashed_password = Column(String, nullable=True)
    face_embedding = Column(Text, nullable=True)  # Nullable for initial signup
    created_at = Column(DateTime, default=datetime.utcnow)

class ContentSubmission(Base):
    """AI-generated content submitted for verification"""
    __tablename__ = "content_submissions"
    
    id = Column(String, primary_key=True)
    creator_id = Column(String, nullable=False)
    content_hash = Column(String, unique=True, nullable=False)
    file_path = Column(String, nullable=False)
    detected_faces = Column(Text)  # JSON-encoded list of face embeddings
    matched_identity_id = Column(String)  # If face matches an identity owner
    confidence_score = Column(Float)
    status = Column(String, default="pending")  # pending, approved, rejected
    consent_token = Column(String, unique=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class ConsentRequest(Base):
    """Consent requests for identity owners"""
    __tablename__ = "consent_requests"
    
    id = Column(String, primary_key=True)
    identity_owner_id = Column(String, nullable=False)
    content_submission_id = Column(String, nullable=False)
    confidence_score = Column(Float, nullable=False)
    status = Column(String, default="pending")  # pending, approved, rejected
    created_at = Column(DateTime, default=datetime.utcnow)
    responded_at = Column(DateTime)

# Database setup
from dotenv import load_dotenv
import os

load_dotenv(override=True)

DATABASE_URL = os.getenv("DATABASE_URL")
print(f"DEBUG: Loaded DATABASE_URL = {DATABASE_URL}")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable is not set")

# SQLAlchemy requires postgresql:// but Supabase provides postgres://
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

if "sqlite" in DATABASE_URL:
    raise ValueError("SQLite is no longer supported. Please use Supabase PostgreSQL.")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def init_db():
    """Initialize database tables"""
    Base.metadata.create_all(bind=engine)

def get_db():
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

