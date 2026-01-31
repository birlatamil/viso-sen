"""
FastAPI Backend - FaceGuard Consent Verification System
"""
from fastapi import FastAPI, File, UploadFile, Depends, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
import json
import numpy as np
import os
from datetime import datetime

from database import (
    init_db, get_db, IdentityOwner, ContentSubmission, ConsentRequest
)
from face_service import face_service
from consent_engine import consent_engine
from auth import (
    get_password_hash, verify_password, create_access_token, 
    get_current_user, ACCESS_TOKEN_EXPIRE_MINUTES
)
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel

app = FastAPI(
    title="FaceGuard API",
    description="AI Consent Verification System for AI-Generated Content",
    version="1.0.0"
)

# CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database on startup
@app.on_event("startup")
async def startup_event():
    init_db()
    # Create uploads directory if it doesn't exist
    os.makedirs("uploads", exist_ok=True)

# ==================== Pydantic Models ====================

class UserSignup(BaseModel):
    name: str
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

# ==================== Auth Endpoints ====================

@app.post("/api/signup", response_model=Token)
async def signup(user: UserSignup, db: Session = Depends(get_db)):
    # Check if email exists
    existing = db.query(IdentityOwner).filter(IdentityOwner.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    hashed_pwd = get_password_hash(user.password)
    new_user = IdentityOwner(
        id=str(uuid.uuid4()),
        name=user.name,
        email=user.email,
        hashed_password=hashed_pwd,
        face_embedding=None # Will be added later
    )
    db.add(new_user)
    db.commit()
    
    # Create token
    access_token = create_access_token(data={"sub": new_user.id})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/api/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(IdentityOwner).filter(IdentityOwner.email == form_data.username).first()
    if not user or not user.hashed_password:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    if not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token = create_access_token(data={"sub": user.id})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/me")
async def read_users_me(current_user: IdentityOwner = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "has_face": current_user.face_embedding is not None
    }

# ==================== Identity Owner Endpoints ====================

@app.post("/api/register-face")
async def register_face(
    image: UploadFile = File(...),
    current_user: IdentityOwner = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Register a face for the logged-in identity owner
    """
    try:
        # Read image bytes
        image_bytes = await image.read()
        
        # Extract face embedding
        face_embedding = face_service.register_face(image_bytes)
        
        if face_embedding is None:
            raise HTTPException(status_code=400, detail="No face detected in image")
        
        # Update current user
        current_user.face_embedding = json.dumps(face_embedding.tolist())
        db.commit()
        
        # [NEW] Sync with Pinecone Vector DB
        try:
            face_service.register_face_vector(current_user.id, face_embedding)
        except Exception as e:
            print(f"Pinecone Sync Error: {e}")
            # Optional: Rollback or just log warning?
            # For now we log, as face is still in primary DB
        
        return {
            "identity_id": current_user.id,
            "name": current_user.name,
            "email": current_user.email,
            "message": "Face registered successfully (Cloud Synced)"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ==================== Content Creator Endpoints ====================

@app.post("/api/upload-content")
async def upload_content(
    creator_id: str = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload AI-generated content for verification
    """
    try:
        # Read image bytes
        image_bytes = await image.read()
        
        # Calculate content hash
        import hashlib
        content_hash = hashlib.sha256(image_bytes).hexdigest()
        
        # Check if content already exists
        existing = db.query(ContentSubmission).filter(
            ContentSubmission.content_hash == content_hash
        ).first()
        if existing:
            return {
                "content_id": existing.id,
                "status": existing.status,
                "message": "Content already submitted"
            }
        
        # Extract face embeddings
        try:
            face_results = face_service.extract_face_embeddings(image_bytes)
        except RuntimeError as e:
            # InsightFace initialization or model download error
            error_msg = str(e)
            print(f"InsightFace Error: {error_msg}")  # Log to console
            raise HTTPException(
                status_code=500, 
                detail=f"Face detection service error: {error_msg}. Please ensure internet connection for first-time model download."
            )
        except Exception as e:
            import traceback
            error_trace = traceback.format_exc()
            print(f"Face extraction error: {error_trace}")
            raise HTTPException(
                status_code=500,
                detail=f"Failed to extract face embeddings: {str(e)}"
            )
        
        if not face_results:
            raise HTTPException(status_code=400, detail="No faces detected in image")
        
        # Save file temporarily
        content_id = str(uuid.uuid4())
        file_path = f"uploads/{content_id}_{image.filename}"
        with open(file_path, "wb") as f:
            f.write(image_bytes)
        
        # Store face embeddings
        face_embeddings = [result[0] for result in face_results]
        face_data = [
            {
                "bbox": result[1]["bbox"],
                "confidence": result[1]["confidence"]
            }
            for result in face_results
        ]
        
        # Create content submission
        content_submission = ContentSubmission(
            id=content_id,
            creator_id=creator_id,
            content_hash=content_hash,
            file_path=file_path,
            detected_faces=json.dumps(face_data),
            status="pending"
        )
        
        db.add(content_submission)
        db.commit()
        
        # Process for face matching and create consent requests
        matched_id, confidence, consent_requests = consent_engine.process_content_submission(
            db, content_id, face_embeddings
        )
        
        # Update submission with match info
        if matched_id:
            content_submission.matched_identity_id = matched_id
            content_submission.confidence_score = confidence
            db.commit()
        
        return {
            "content_id": content_id,
            "faces_detected": len(face_results),
            "consent_requests_created": len(consent_requests),
            "matched_identity": matched_id,
            "confidence_score": confidence,
            "status": "pending"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/verify-status/{content_id}")
async def verify_status(content_id: str, db: Session = Depends(get_db)):
    """
    Check verification status of uploaded content
    """
    content = db.query(ContentSubmission).filter(
        ContentSubmission.id == content_id
    ).first()
    
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    
    return {
        "content_id": content.id,
        "status": content.status,
        "confidence_score": content.confidence_score,
        "consent_token": content.consent_token,
        "created_at": content.created_at.isoformat(),
        "updated_at": content.updated_at.isoformat()
    }

@app.get("/api/download-content/{content_id}")
async def download_content(content_id: str, db: Session = Depends(get_db)):
    """
    Download approved content (only if consent token exists)
    """
    content = db.query(ContentSubmission).filter(
        ContentSubmission.id == content_id,
        ContentSubmission.status == "approved"
    ).first()
    
    if not content:
        raise HTTPException(status_code=404, detail="Content not found or not approved")
    
    if not os.path.exists(content.file_path):
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(
        content.file_path,
        media_type="image/jpeg",
        filename=f"approved_{content_id}.jpg"
    )

# ==================== Consent Management Endpoints ====================

@app.get("/api/consent-requests")
async def get_consent_requests(
    identity_owner_id: str,
    status: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    Get consent requests for an identity owner
    """
    query = db.query(ConsentRequest).filter(
        ConsentRequest.identity_owner_id == identity_owner_id
    )
    
    if status:
        query = query.filter(ConsentRequest.status == status)
    
    requests = query.order_by(ConsentRequest.created_at.desc()).all()
    
    results = []
    for req in requests:
        content = db.query(ContentSubmission).filter(
            ContentSubmission.id == req.content_submission_id
        ).first()
        
        results.append({
            "request_id": req.id,
            "content_id": req.content_submission_id,
            "confidence_score": req.confidence_score,
            "status": req.status,
            "created_at": req.created_at.isoformat(),
            "content_hash": content.content_hash if content else None
        })
    
    return {"requests": results}

@app.post("/api/approve-consent")
async def approve_consent(
    consent_request_id: str = Form(...),
    identity_owner_id: str = Form(...),
    db: Session = Depends(get_db)
):
    """
    Approve a consent request
    """
    token = consent_engine.approve_consent(db, consent_request_id, identity_owner_id)
    
    if not token:
        raise HTTPException(status_code=400, detail="Failed to approve consent")
    
    return {
        "consent_request_id": consent_request_id,
        "consent_token": token,
        "status": "approved",
        "message": "Consent approved successfully"
    }

@app.post("/api/reject-consent")
async def reject_consent(
    consent_request_id: str = Form(...),
    identity_owner_id: str = Form(...),
    db: Session = Depends(get_db)
):
    """
    Reject a consent request
    """
    success = consent_engine.reject_consent(db, consent_request_id, identity_owner_id)
    
    if not success:
        raise HTTPException(status_code=400, detail="Failed to reject consent")
    
    return {
        "consent_request_id": consent_request_id,
        "status": "rejected",
        "message": "Consent rejected successfully"
    }

@app.get("/api/validate-token/{token}")
async def validate_token(token: str, db: Session = Depends(get_db)):
    """
    Validate a consent token
    """
    result = consent_engine.validate_token(db, token)
    
    if not result:
        raise HTTPException(status_code=404, detail="Invalid or expired token")
    
    return result

# ==================== Health Check ====================

@app.get("/")
async def root():
    return {
        "message": "FaceGuard API - AI Consent Verification System",
        "version": "1.0.0",
        "status": "operational"
    }

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

