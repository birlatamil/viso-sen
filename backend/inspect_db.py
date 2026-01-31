import os
import sys
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker

# Setup environment
load_dotenv()
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import IdentityOwner, ContentSubmission, ConsentRequest, SessionLocal

def inspect_data():
    print("=== INSPECTING SUPABASE DATA ===")
    url = "postgresql://postgres:birlatamil860@db.jfjnxreqioracwgxlekd.supabase.co:5432/postgres"
    print(f"DATABASE_URL used: {url}")
    
    # Bypass SessionLocal to force this URL
    engine_temp = create_engine(url)
    SessionTemp = sessionmaker(bind=engine_temp)
    db = SessionTemp()
    
    # Redirect stdout to file
    original_stdout = sys.stdout
    with open("db_dump.txt", "w", encoding="utf-8") as f:
        sys.stdout = f
        try:
            # 1. Identities
            print("\n--- Identity Owners ---")
            identities = db.query(IdentityOwner).all()
            for i in identities:
                print(f"ID: {i.id} | Name: {i.name} | Email: {i.email}")
                
            if not identities:
                print("(No identities found)")

            # 2. Content Submissions
            print("\n--- Content Submissions ---")
            submissions = db.query(ContentSubmission).all()
            for s in submissions:
                print(f"ID: {s.id} | Hash: {s.content_hash[:8]}... | Matches: {s.matched_identity_id} | Status: {s.status}")
                
            if not submissions:
                print("(No submissions found)")

            # 3. Consent Requests
            print("\n--- Consent Requests ---")
            requests = db.query(ConsentRequest).all()
            for r in requests:
                print(f"ID: {r.id} | OwnerID: {r.identity_owner_id} | Status: {r.status} | Conf: {r.confidence_score}")
                
            if not requests:
                print("(No consent requests found)")
                
        except Exception as e:
            print(f"Error: {e}")
        finally:
            sys.stdout = original_stdout
            db.close()
            print("\n=== INSPECTION COMPLETE (See db_dump.txt) ===")

if __name__ == "__main__":
    inspect_data()
