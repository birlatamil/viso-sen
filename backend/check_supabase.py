import os
import sys
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

# Force UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

load_dotenv()

print("STARTING_SUPABASE_ONLY_CHECK")

db_url = os.getenv("DATABASE_URL")
print(f"DB_URL={db_url[:20]}...")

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
    import traceback
    traceback.print_exc()
    print(f"Supabase Error: {e}")
    sys.exit(1)

print("CHECK_COMPLETE")
