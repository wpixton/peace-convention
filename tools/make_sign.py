"""Make the QR code and the printable check-in sign.

    py tools/make_sign.py https://your-name.github.io/your-site/

Needs one add-on, installed once:  py -m pip install segno
Results go in the "sign" folder.
"""
import html
import io
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "sign"

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Check-in sign</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:wght@700&family=Open+Sans&display=swap">
<style>
  @page {{ size: letter portrait; margin: 0.6in; }}
  body {{ margin: 0; font-family: "Open Sans", Helvetica, Arial, sans-serif; text-align: center; color: #000; }}
  h1 {{ font-family: "Newsreader", Georgia, serif; font-size: 34pt; margin: 0.2in 0 0.1in; }}
  p {{ font-size: 22pt; margin: 0.1in 0; }}
  svg {{ width: 5.8in; height: 5.8in; }}
  .url {{ font: 16pt Consolas, monospace; overflow-wrap: anywhere; }}
</style>
</head>
<body>
  <h1>{name}</h1>
  <p>Scan for the schedule, handouts and surveys</p>
  {svg}
  <p>Or type this address:</p>
  <p class="url">{url}</p>
</body>
</html>
"""


def main():
    if len(sys.argv) != 2 or not re.match(r"https?://\S+$", sys.argv[1]):
        sys.exit("Give the live web address, for example:\n"
                 "  py tools/make_sign.py https://your-name.github.io/your-site/")
    url = sys.argv[1]
    try:
        import segno
    except ImportError:
        sys.exit("First install the QR add-on:  py -m pip install segno")

    data = (ROOT / "data.js").read_text(encoding="utf-8")
    found = re.search(r'\bname:\s*"([^"]*)"', data)
    name = found.group(1) if found else "[Convention Name]"

    OUT.mkdir(exist_ok=True)
    qr = segno.make(url, error="q", micro=False)
    qr.save(str(OUT / "qr-code.png"), scale=40, border=4)  # well over 1000 pixels wide
    qr.save(str(OUT / "qr-code.svg"), scale=10, border=4)  # sharp at any size

    buffer = io.BytesIO()
    qr.save(buffer, kind="svg", border=4, xmldecl=False, omitsize=True)
    page = PAGE.format(name=html.escape(name), url=html.escape(url), svg=buffer.getvalue().decode("utf-8"))
    (OUT / "check-in-sign.html").write_text(page, encoding="utf-8")

    print("Done. Open sign/check-in-sign.html in a browser and print it.")
    print("Then scan the printed sign with a phone to check it.")


if __name__ == "__main__":
    main()
