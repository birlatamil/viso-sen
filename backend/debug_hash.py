from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

def test_hash():
    password = "password123"
    print(f"Hashing: '{password}' (Type: {type(password)}, Len: {len(password)})")
    
    try:
        hashed = pwd_context.hash(password)
        print(f"Success: {hashed}")
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_hash()
