import requests
import json

def test_signup():
    url = "http://127.0.0.1:8000/api/signup"
    data = {
        "name": "Debug User",
        "email": "debug_new@example.com",
        "password": "password123"
    }
    
    try:
        print(f"Sending POST to {url}...")
        response = requests.post(url, json=data)
        
        print(f"Status Code: {response.status_code}")
        print("Response JSON:")
        try:
            print(json.dumps(response.json(), indent=2))
        except:
            print(response.text)
            
    except Exception as e:
        print(f"Request Failed: {e}")

if __name__ == "__main__":
    test_signup()
