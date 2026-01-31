import os
import sys
from dotenv import load_dotenv
from pinecone import Pinecone

# Force UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

load_dotenv()

print("STARTING_PINECONE_ONLY_CHECK")
api_key = os.getenv("PINECONE_API_KEY")

try:
    print("Checking Pinecone (Legacy Init)...")
    # Legacy init for older docs, even though version is new - testing hypothesis
    from pinecone import Pinecone, ServerlessSpec
    pc = Pinecone(api_key=api_key)
    idxs = pc.list_indexes()
    print("Pinecone: OK")
    print(f"Indexes: {[i.name for i in idxs]}")
except Exception as e:
    print(f"Pinecone Error: {e}")

print("CHECK_COMPLETE")
