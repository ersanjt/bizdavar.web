"""Local preview of play.bizdavar.com: python3 scripts/play-dev-server.py [port]. No PHP."""
import http.server,pathlib,sys
ROOT=pathlib.Path(__file__).resolve().parent.parent/'games'
class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self,path):
        p=path.split('?')[0].split('#')[0].lstrip('/')
        spy=p.startswith('spy/')
        base=ROOT/('spy' if spy else 'play');rel=p[4:] if spy else p
        if spy and rel in('fa','tr','ru'):rel+='.html'
        full=(base/rel).resolve()
        if not full.is_relative_to(base):return str(ROOT/'missing')
        return str(full/'index.html') if full.is_dir() else str(full)
if __name__=='__main__':
    http.server.ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 8765),Handler).serve_forever()
