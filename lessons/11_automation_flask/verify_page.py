from html.parser import HTMLParser
from pathlib import Path
from collections import Counter
import re
from urllib.parse import unquote

root = Path(__file__).resolve().parents[2]
page = root / "docs/lessons/11-automation-flask/index.html"

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.links = []
        self.progress = []
        self.copies = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        for attr in ("href", "src"):
            if attr in a:
                self.links.append(a[attr])
        if "data-progress" in a:
            self.progress.append(a["data-progress"])
        if "data-copy" in a:
            self.copies.append(a["data-copy"])

p = Page()
p.feed(page.read_text(encoding="utf-8"))
assert not [x for x,c in Counter(p.ids).items() if c>1]
assert len(p.progress) == len(set(p.progress)) == 12
assert set(p.copies) <= set(p.ids)
for link in p.links:
    if link.startswith("#"):
        assert link[1:] in p.ids, link
    elif link.startswith("https://github.com/ValRCS/Python_RTU_2026_27/blob/main/"):
        assert (root / unquote(link.split("/blob/main/", 1)[1])).is_file(), link
    elif link.startswith("https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/"):
        assert (root / unquote(link.split("/blob/main/", 1)[1])).is_file(), link
    elif not re.match(r"[a-z]+:", link):
        assert (page.parent / unquote(link.split("#")[0])).exists(), link
js = (root / "docs/assets/js/lesson11.js").read_text(encoding="utf-8")
for id in re.findall(r'\$\("([\w-]+)"\)', js):
    assert id in p.ids, id
print("OK: 12 progress sections, IDs, code-copy targets, links, JS references")
