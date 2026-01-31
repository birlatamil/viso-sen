from dotenv import load_dotenv
import os

print("--- JS Loading Env ---")
load_dotenv(override=True)
url = os.getenv("DATABASE_URL")
print(f"URL: {url}")
