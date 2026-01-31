import os
import sys
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

# Setup environment
load_dotenv()

DATABASE_URL = "postgresql://postgres:birlatamil860@db.jfjnxreqioracwgxlekd.supabase.co:5432/postgres"

def inspect_schema():
    print("=== INSPECTING SCHEMA ===")
    engine = create_engine(DATABASE_URL)
    
    with engine.connect() as conn:
        try:
            sql = text("""
                SELECT column_name, data_type, is_nullable 
                FROM information_schema.columns 
                WHERE table_name='identity_owners';
            """)
            result = conn.execute(sql).fetchall()
            
            print(f"{'COLUMN':<20} | {'TYPE':<15} | {'NULLABLE':<10}")
            print("-" * 50)
            for row in result:
                print(f"{row[0]:<20} | {row[1]:<15} | {row[2]:<10}")
                
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    inspect_schema()
