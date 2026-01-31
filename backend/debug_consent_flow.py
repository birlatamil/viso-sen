import os
import sys
import uuid
import numpy as np
import json
from datetime import datetime
from dotenv import load_dotenv

# Setup environment
load_dotenv()
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import init_db, SessionLocal, IdentityOwner, ContentSubmission, ConsentRequest
from main import get_consent_requests # Import the API handler
from face_service import face_service
from consent_engine import consent_engine

def debug_consent_flow():
    print("=== STARTING CONSENT FLOW DEBUG ===")
    
    # 1. Initialize DB
    print("1. Initializing Database...")
    init_db()
    db = SessionLocal()
    
    try:
        # 2. Create Dummy Identity
        print("\n2. Creating Test Identity...")
        test_id = str(uuid.uuid4())
        test_email = f"debug_{test_id[:8]}@example.com"
        
        # Generate random normalized 512-dim vector
        vec1 = np.random.rand(512).astype(np.float32)
        vec1 = vec1 / np.linalg.norm(vec1)
        
        identity = IdentityOwner(
            id=test_id,
            name="Debug User",
            email=test_email,
            face_embedding=json.dumps(vec1.tolist())
        )
        db.add(identity)
        db.commit()
        print(f"   Created Identity: {test_id} ({test_email})")
        
        # 3. Upsert to Pinecone
        print("\n3. Upserting to Pinecone...")
        try:
            face_service.register_face_vector(test_id, vec1)
            print("   Pinecone Upsert Success")
        except Exception as e:
            print(f"   Pinecone Upsert FAILED: {e}")
            return
            
        import time
        print("   Waiting 10s for Pinecone consistency...")
        time.sleep(10)
        
        # 4. Simulate Verification (Search)
        print("\n4. Simulating Content Submission (Search)...")
        # Use a very similar vector (perturb slightly)
        vec2 = vec1 + (np.random.rand(512) * 0.05) # Small noise
        vec2 = vec2 / np.linalg.norm(vec2)
        
        # Check direct search result
        match = face_service.find_matching_face_pinecone(vec2)
        print(f"   Direct Search Result: {match}")
        
        if not match:
            print("   ERROR: Could not find the vector we just uploaded!")
            return
            
        match_id, score = match
        print(f"   Match ID: {match_id} (Expected: {test_id})")
        print(f"   Score: {score} (Threshold: {face_service.similarity_threshold})")
        
        if match_id != test_id:
            print("   ERROR: Matched wrong identity!")
        
        # 5. Run Consent Engine Logic
        print("\n5. Running Consent Engine Logic...")
        content_id = str(uuid.uuid4())
        
        # Mocking the flow from main.py
        # We need a ContentSubmission first? flow in main.py creates it FIRST
        submission = ContentSubmission(
            id=content_id,
            creator_id="debug_creator",
            content_hash=f"hash_{content_id}",
            file_path="debug_path",
            status="pending"
        )
        db.add(submission)
        db.commit()
        
        matched_id, conf, requests = consent_engine.process_content_submission(
            db, content_id, [vec2]
        )
        
        print(f"   Engine Result - Matched ID: {matched_id}")
        print(f"   Requests Created: {requests}")
        
        # 6. Verify Database State
        print("\n6. Verifying Database State...")
        reqs = db.query(ConsentRequest).filter(
            ConsentRequest.identity_owner_id == test_id
        ).all()
        
        print(f"   Found {len(reqs)} consent requests for user {test_id}")
        if len(reqs) > 0:
            print("   SUCCESS: Consent Request Created!")
            for r in reqs:
                print(f"     - Request {r.id}: Status={r.status}, Conf={r.confidence_score}")
            
            # 7. Verify API Response Format
            print("\n7. Verifying API Response Format...")
            import asyncio
            # get_consent_requests is async
            api_response = asyncio.run(get_consent_requests(
                identity_owner_id=test_id,
                db=db
            ))
            print(f"   API Response: {json.dumps(api_response, indent=2)}")
            
            if len(api_response["requests"]) > 0:
                print("   API Check: SUCCESS - Requests returned in JSON")
            else:
                print("   API Check: FAILURE - No requests in JSON response")

        else:
            print("   FAILURE: No Consent Request found in DB.")

    except Exception as e:
        print(f"\nEXCEPTION OCCURRED: {e}")
        import traceback
        traceback.print_exc()
    finally:
        db.close()
        print("\n=== DEBUG COMPLETE ===")

if __name__ == "__main__":
    debug_consent_flow()
