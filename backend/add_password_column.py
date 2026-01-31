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
    print("=== MIGRATION: ADD PASSWORD COLUMN ===")
    engine = create_engine(DATABASE_URL)
    
    with engine.connect() as conn:
        try:
            # Check if column exists
            print("Checking if column exists...")
            # This is a bit hacky for cross-db compatibility, but for postgres specific:
            check_sql = text("""
                SELECT column_name 
                FROM information_schema.columns 
                WHERE table_name='identity_owners' AND column_name='hashed_password';
            """)
            result = conn.execute(check_sql).fetchone()
            
            if result:
                print("Column 'hashed_password' already exists. Skipping.")
            else:
                print("Adding 'hashed_password' column...")
                alter_sql = text("ALTER TABLE identity_owners ADD COLUMN hashed_password VARCHAR;")
                conn.execute(alter_sql)
                conn.commit()
                print("Success: Column added.")
                
        except Exception as e:
            print(f"Migration Failed: {e}")
            sys.exit(1)

if __name__ == "__main__":
    migrate()
