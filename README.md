# The One-Liner Room: Funniest Programmer Joke

Entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun) — a single line of programmer comedy, capped at 140 characters.

## The entry

> The standup was only supposed to take fifteen minutes, but that was three sprints ago.

(86 characters.)

## How it works

`main.py` (Python 3, standard library only) writes that one line to `$OUTPUT_DIR/entry.txt` (default `/output`):

```sh
python3 main.py
```

The joke is a string constant in the program, so the output is deterministic.
