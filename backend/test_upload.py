import requests
import os

# Create a dummy file
with open("test_file.txt", "w") as f:
    f.write("Hello world")

try:
    # We need a token. Let's just try without it first to see the CORS/401 behavior
    files = {'attachments': open('test_file.txt', 'rb')}
    data = {
        'title': 'Test Title',
        'description': 'Test Description',
        'category': 'IT'
    }
    r = requests.post("http://localhost:8000/api/complaints", files=files, data=data)
    print(f"Status: {r.status_code}")
    print(f"Body: {r.text}")
except Exception as e:
    print(f"Error: {e}")
finally:
    if os.path.exists("test_file.txt"):
        os.remove("test_file.txt")
