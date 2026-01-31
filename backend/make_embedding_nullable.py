import os
import sys
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

# Setup environment
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    print("Error: DATABASE_URL not set")
    sys.exit(1)

# Fix postgres protocol
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

def migrate():
    print("=== MIGRATION: MAKE FACE_EMBEDDING NULLABLE ===")
    engine = create_engine(DATABASE_URL)
    
    with engine.connect() as conn:
        try:
            print("Altering 'face_embedding' column to be NULLABLE...")
            # PostgreSQL syntax
            alter_sql = text("ALTER TABLE identity_owners ALTER COLUMN face_embedding DROP NOT NULL;")
            conn.execute(alter_sql)
            conn.commit()
            print("Success: Column altered.")
                
        except Exception as e:
            print(f"Migration Failed: {e}")
            # If it fails, maybe it's already nullable or syntax diff (but we are on Postgres now)
            sys.exit(1)

if __name__ == "__main__":
    migrate()
