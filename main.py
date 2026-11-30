"""The One-Liner Room: Funniest Programmer Joke.

Writes a single one-line programmer joke (86 characters) to
$OUTPUT_DIR/entry.txt (default /output). Standard library only,
deterministic output.
"""

import os

JOKE = "The standup was only supposed to take fifteen minutes, but that was three sprints ago."

out_dir = os.environ.get("OUTPUT_DIR", "/output")
os.makedirs(out_dir, exist_ok=True)
with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as f:
    f.write(JOKE)
