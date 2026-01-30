"""
Consent Engine: Core logic for consent workflow and token generation
"""
import uuid
import hashlib
import json
from datetime import datetime
from typing import Optional, Tuple
from sqlalchemy.orm import Session
from database import IdentityOwner, ContentSubmission, ConsentRequest
from face_service import face_service
import numpy as np

class ConsentEngine:
    """Manages consent workflow and token generation"""
    
    def __init__(self):
        self.similarity_threshold = 0.6
    
    def generate_consent_token(self, content_id: str, identity_id: str) -> str:
        """
        Generate a cryptographic consent token
        
        Args:
            content_id: ID of the content submission
            identity_id: ID of the identity owner who approved
            
        Returns:
            Consent token string
        """
        # Create a signed hash token
        token_data = f"{content_id}:{identity_id}:{datetime.utcnow().isoformat()}"
        token_hash = hashlib.sha256(token_data.encode()).hexdigest()
        token = f"fg_{uuid.uuid4().hex[:8]}_{token_hash[:16]}"
        return token
    
    def process_content_submission(
        self, 
        db: Session, 
        content_id: str, 
        face_embeddings: list
    ) -> Tuple[Optional[str], Optional[float], list]:
        """
        Process content submission and check for face matches
        
        Args:
            db: Database session
            content_id: Content submission ID
            face_embeddings: List of detected face embeddings
            
        Returns:
            Tuple of (matched_identity_id, confidence_score, consent_requests_created)
        """
        # Get all registered identity owners
        identity_owners = db.query(IdentityOwner).all()
        
        if not identity_owners:
            return None, None, []
        
        # Convert stored embeddings to numpy arrays
        stored_embeddings = []
        for owner in identity_owners:
            embedding_array = np.array(json.loads(owner.face_embedding))
            stored_embeddings.append((owner.id, embedding_array))
        
        consent_requests_created = []
        best_match = None
        best_score = 0.0
        
        # Check each detected face against registered identities
        for face_embedding in face_embeddings:
            match_result = face_service.find_matching_face(
                face_embedding, 
                stored_embeddings
            )
            
            if match_result:
                identity_id, confidence = match_result
                
                # Create consent request
                consent_request = ConsentRequest(
                    id=str(uuid.uuid4()),
                    identity_owner_id=identity_id,
                    content_submission_id=content_id,
                    confidence_score=confidence,
                    status="pending"
                )
                db.add(consent_request)
                consent_requests_created.append(consent_request.id)
                
                # Track best match
                if confidence > best_score:
                    best_score = confidence
                    best_match = identity_id
        
        db.commit()
        
        return best_match, best_score if best_match else None, consent_requests_created
    
    def approve_consent(
        self, 
        db: Session, 
        consent_request_id: str, 
        identity_owner_id: str
    ) -> Optional[str]:
        """
        Approve a consent request and generate consent token
        
        Args:
            db: Database session
            consent_request_id: ID of the consent request
            identity_owner_id: ID of the identity owner (for verification)
            
        Returns:
            Consent token or None if approval fails
        """
        consent_request = db.query(ConsentRequest).filter(
            ConsentRequest.id == consent_request_id,
            ConsentRequest.identity_owner_id == identity_owner_id,
            ConsentRequest.status == "pending"
        ).first()
        
        if not consent_request:
            return None
        
        # Update consent request
        consent_request.status = "approved"
        consent_request.responded_at = datetime.utcnow()
        
        # Update content submission
        content_submission = db.query(ContentSubmission).filter(
            ContentSubmission.id == consent_request.content_submission_id
        ).first()
        
        if content_submission:
            # Generate consent token
            token = self.generate_consent_token(
                content_submission.id,
                identity_owner_id
            )
            
            content_submission.status = "approved"
            content_submission.consent_token = token
            content_submission.matched_identity_id = identity_owner_id
            content_submission.confidence_score = consent_request.confidence_score
            content_submission.updated_at = datetime.utcnow()
            
            db.commit()
            return token
        
        db.commit()
        return None
    
    def reject_consent(
        self, 
        db: Session, 
        consent_request_id: str, 
        identity_owner_id: str
    ) -> bool:
        """
        Reject a consent request
        
        Args:
            db: Database session
            consent_request_id: ID of the consent request
            identity_owner_id: ID of the identity owner (for verification)
            
        Returns:
            True if rejection successful, False otherwise
        """
        consent_request = db.query(ConsentRequest).filter(
            ConsentRequest.id == consent_request_id,
            ConsentRequest.identity_owner_id == identity_owner_id,
            ConsentRequest.status == "pending"
        ).first()
        
        if not consent_request:
            return False
        
        # Update consent request
        consent_request.status = "rejected"
        consent_request.responded_at = datetime.utcnow()
        
        # Update content submission
        content_submission = db.query(ContentSubmission).filter(
            ContentSubmission.id == consent_request.content_submission_id
        ).first()
        
        if content_submission:
            content_submission.status = "rejected"
            content_submission.updated_at = datetime.utcnow()
        
        db.commit()
        return True
    
    def validate_token(self, db: Session, token: str) -> Optional[dict]:
        """
        Validate a consent token
        
        Args:
            db: Database session
            token: Consent token to validate
            
        Returns:
            Content submission info if valid, None otherwise
        """
        content_submission = db.query(ContentSubmission).filter(
            ContentSubmission.consent_token == token,
            ContentSubmission.status == "approved"
        ).first()
        
        if not content_submission:
            return None
        
        return {
            "content_id": content_submission.id,
            "status": content_submission.status,
            "confidence_score": content_submission.confidence_score,
            "created_at": content_submission.created_at.isoformat(),
            "identity_id": content_submission.matched_identity_id
        }

# Global instance
consent_engine = ConsentEngine()

