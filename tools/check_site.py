"""Check the built website before publishing.

Usage: python3 tools/check_site.py [folder]     (default folder: docs)

Fails if a page links to a file that does not exist, or shows a picture
stored on Yuque, which blocks other websites.
"""
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

BLOCKED_HOSTS = ("nlark.com",)


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        self.links += [value for name, value in attrs if name in ("href", "src") and value]


def check(site):
    problems, checked = [], 0
    for page in sorted(site.rglob("*.html")):
        parser = LinkParser()
        parser.feed(page.read_text(encoding="utf-8"))
        for link in parser.links:
            url = urlsplit(link)
            if url.netloc:
                if url.netloc.endswith(BLOCKED_HOSTS):
                    problems.append(f"{page}: blocked picture {link}")
                continue
            if url.scheme or not url.path:
                continue
            checked += 1
            path = unquote(url.path)
            target = site / path.lstrip("/") if path.startswith("/") else page.parent / path
            if target.is_dir():
                target = target / "index.html"
            if not target.exists():
                problems.append(f"{page}: missing {link}")
    return problems, checked


def main():
    site = Path(sys.argv[1] if len(sys.argv) > 1 else "docs")
    if not (site / "index.html").exists():
        sys.exit(f"No website found in {site}. Run 'mkdocs build' first.")
    problems, checked = check(site)
    print("\n".join(problems))
    print(f"{checked} internal links checked, {len(problems)} problems")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
