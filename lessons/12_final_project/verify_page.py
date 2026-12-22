"""Pārbauda 12. lapas ID, lokālās un kursa GitHub/Colab saites."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parents[2]
PAGE = ROOT / "docs/lessons/12-final-project/index.html"
REPO = "ValRCS/Python_RTU_2026_27"

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.copy_ids = [], [], []
        self.progress = self.quizzes = self.notes = 0

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "details" and values.get("class") in {"deeper", "explore"}:
            self.notes += 1
        if "id" in values:
            self.ids.append(values["id"])
        for attr in ("href", "src"):
            if attr in values:
                self.links.append(values[attr])
        if "data-copy" in values:
            self.copy_ids.append(values["data-copy"])
        if "data-progress" in values:
            self.progress += 1
        if "l12-quiz" in values.get("class", "").split():
            self.quizzes += 1

parser = PageParser()
parser.feed(PAGE.read_text(encoding="utf-8"))
duplicates = [k for k, v in Counter(parser.ids).items() if v > 1]
assert not duplicates, duplicates
assert parser.notes >= 25
assert {"review", "practice", "demo", "road", "evolution", "format-view", "scenario"} <= set(parser.ids)
assert parser.progress == 12 and parser.quizzes == 12
assert set(parser.copy_ids) <= set(parser.ids)
for link in parser.links:
    parts = urlsplit(link)
    if not parts.scheme and not parts.netloc:
        target = PAGE.parent / unquote(parts.path) if parts.path else PAGE
        assert target.exists(), link
        if target.resolve() == PAGE.resolve() and parts.fragment:
            assert parts.fragment in parser.ids, link
    else:
        for prefix in (f"https://github.com/{REPO}/blob/main/", f"https://colab.research.google.com/github/{REPO}/blob/main/"):
            if link.startswith(prefix):
                assert (ROOT / unquote(link[len(prefix):].split("#")[0])).is_file(), link
print(f"OK: {len(parser.ids)} unikāli ID, {len(parser.links)} saites, {parser.quizzes} viktorīnas")

