
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
import threading
import webbrowser

os.chdir(Path(__file__).parent)

server = ThreadingHTTPServer(
    ("127.0.0.1", 8000),
    SimpleHTTPRequestHandler
)

def open_website():
    webbrowser.open("http://127.0.0.1:8000/index.html")

threading.Timer(1, open_website).start()

print("Surprise website is running!")
print("http://127.0.0.1:8000")

server.serve_forever()
