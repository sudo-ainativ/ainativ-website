from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PDF = Path(__file__).parent / "AInatiV-Brand-Book-v2.pdf"

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?", 1)[0] != "/AInatiV-Brand-Book-v2.pdf":
            self.send_error(404)
            return
        data = PDF.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", "application/pdf")
        self.send_header("Content-Disposition", 'attachment; filename="AInatiV-Brand-Book-v2-PNG-FINAL.pdf"')
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *_):
        pass

ThreadingHTTPServer(("0.0.0.0", 4512), Handler).serve_forever()
