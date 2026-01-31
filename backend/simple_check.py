import os
import sys
from dotenv import load_dotenv
from pinecone import Pinecone
from sqlalchemy import create_engine, text

# Force UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

load_dotenv()

print("STARTING_CHECKS")

# 1. Check Env Vars
pc_key = os.getenv("PINECONE_API_KEY")
pc_index = os.getenv("PINECONE_INDEX")
db_url = os.getenv("DATABASE_URL")

print(f"ENV: PC_KEY={'Set' if pc_key else 'Missing'}, PC_INDEX={pc_index}, DB_URL={db_url[:20]}...")

# 2. Check Pinecone
try:
    print("Checking Pinecone...")
    pc = Pinecone(api_key=pc_key)
    idxs = pc.list_indexes()
    print(f"Pinecone Indexes: {[i.name for i in idxs]}")
    
    if pc_index in [i.name for i in idxs]:
        print("Pinecone: OK")
    else:
        print("Pinecone: Index not found")
except Exception as e:
    print(f"Pinecone Error: {e}")

# 3. Check Supabase
try:
    print("Checking Supabase...")
    if db_url.startswith("postgres://"):
        db_url = db_url.replace("postgres://", "postgresql://", 1)
    
    engine = create_engine(db_url)
    with engine.connect() as conn:
        res = conn.execute(text("SELECT 1"))
        print(f"Supabase Result: {res.scalar()}")
        print("Supabase: OK")
except Exception as e:
    print(f"Supabase Error: {e}")

print("CHECKS_COMPLETE")
