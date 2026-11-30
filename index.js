// The One-Liner Room: Funniest Programmer Joke
// Writes a single one-line programmer joke to $OUTPUT_DIR/entry.txt
// (default /output). No external dependencies.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const JOKE = 'The standup was only supposed to take fifteen minutes, but that was three sprints ago.';

const outDir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), JOKE, 'utf8');
