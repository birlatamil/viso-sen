import os
import sys
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from pinecone import Pinecone

load_dotenv()

def check_supabase():
    print("\n--- Checking Supabase Connection ---")
    db_url = os.getenv("DATABASE_URL")
    if not db_url:
        print("❌ DATABASE_URL not set")
        return False
    
    print(f"URL: {db_url.split('@')[1] if '@' in db_url else 'Invalid URL format'}")
    
    # Fix postgres:// for SQLAlchemy
    if db_url.startswith("postgres://"):
        db_url = db_url.replace("postgres://", "postgresql://", 1)
        
    try:
        engine = create_engine(db_url)
        with engine.connect() as conn:
            result = conn.execute(text("SELECT 1"))
            print(f"✅ Connection successful! Result: {result.scalar()}")
        return True
    except Exception as e:
        print(f"❌ Connection failed: {e}")
        return False

def check_pinecone():
    print("\n--- Checking Pinecone Connection ---")
    api_key = os.getenv("PINECONE_API_KEY")
    index_name = os.getenv("PINECONE_INDEX")
    
    if not api_key or not index_name:
        print("❌ PINECONE credentials not set")
        return False
        
    try:
        pc = Pinecone(api_key=api_key)
        # Check if index exists
        indexes = pc.list_indexes()
        index_names = [i.name for i in indexes]
        print(f"Available Indexes: {index_names}")
        
        if index_name in index_names:
            print(f"✅ Index '{index_name}' found!")
            idx = pc.Index(index_name)
            stats = idx.describe_index_stats()
            print(f"✅ Index Stats: {stats}")
            return True
        else:
            print(f"❌ Index '{index_name}' NOT found in account.")
            return False
            
    except Exception as e:
        print(f"❌ Pinecone check failed: {e}")
        return False

if __name__ == "__main__":
    print("Starting Cloud Connectivity Check...")
    supa_ok = check_supabase()
    pine_ok = check_pinecone()
    
    if supa_ok and pine_ok:
        print("\n✅✅ ALL SYSTEMS GO! Cloud migration verification passed.")
        sys.exit(0)
    else:
        print("\n❌ Verification FAILED. Please check credentials above.")
        sys.exit(1)
