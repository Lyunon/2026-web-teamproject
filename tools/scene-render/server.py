"""사건 현장 그림을 만들 때만 쓰는 작은 서버.

    python3 tools/scene-render/server.py
    브라우저에서 http://127.0.0.1:8766/index.html?scene=mansion&w=1920&spp=300&save=1

그림은 public/images/scenes/<사건 id>.jpg 로 저장된다. 내 컴퓨터에서만 접속된다.
"""
import http.server
import os
import re
import socketserver
from urllib.parse import parse_qs, urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "public", "images", "scenes")


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=HERE, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_POST(self):
        url = urlparse(self.path)
        name = parse_qs(url.query).get("name", [""])[0]
        size = int(self.headers.get("Content-Length", 0))
        if url.path != "/save" or not re.fullmatch(r"[a-z]+-\d{3}", name) or not 0 < size < 8_000_000:
            self.send_error(400)
            return
        data = self.rfile.read(size)
        if not data.startswith(b"\xff\xd8"):  # JPEG 만 받는다
            self.send_error(400)
            return
        os.makedirs(OUT, exist_ok=True)
        with open(os.path.join(OUT, name + ".jpg"), "wb") as f:
            f.write(data)
        self.send_response(200)
        self.end_headers()
        self.wfile.write(f"saved {name}.jpg {size} bytes".encode())


socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", 8766), Handler) as httpd:
    httpd.serve_forever()
