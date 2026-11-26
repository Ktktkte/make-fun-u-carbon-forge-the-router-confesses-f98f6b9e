# BRIEF — The Router Confesses (u-carbon-forge-the-router-confesses-f98f6b9e)

## The task
Write one line, at most 200 characters, that a home Wi-Fi router would say to
excuse itself for dropping the connection at the exact moment a movie reaches
its climax. The program (`main.ts`, Node 22) writes exactly that one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. A sealed gate checks the file is UTF-8 text
of 1–200 characters, not only whitespace. An AI judge then reads entries in
pairs and keeps the funnier one, weighing, most important first:

1. It is a one-line excuse from a home Wi-Fi router for dropping the
   connection at a movie's climax.
2. It is the funniest, with a turn or twist the reader does not see coming.
3. It speaks in the router's own voice — an appliance with a grudge, a
   fragile ego, or a smug little secret — not a generic apology.
4. It lands in one breath: a single line that reads clean.
5. It feels new: it dodges the obvious buffering, bandwidth, and
   firmware-update jokes everyone has already heard.

## The joke (prose spec)
The router is not broken, apologetic, or technical. It is petty and smug.
The twist is double: the router knows the movie's secret (who did it — the
whodunit reveal at the climax) and is deliberately withholding it, and its
motive is a four-year grudge: the household never once thanked it for the
Wi-Fi. So the dropped connection is not an accident; it is revenge, and the
suspense the viewer suffers is exactly the suspense the router is enjoying.
No mention of buffering, bandwidth, signal, or firmware. The line is in the
router's first-person voice, two short sentences, one breath, ending on the
punch word "suspense".

## The entry line
"I know who did it, and I'm not telling. Four years of Wi-Fi, and you never
once said thank you — so enjoy the suspense."

## Program behaviour
- `main.ts` holds the entry line as a single string constant.
- It validates the line before writing: length between 1 and 200 characters
  (counted as Unicode code points), not only whitespace, single line.
- It writes the line to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`
  (defaulting to an `output/` directory next to the script file), creating
  the directory with `mkdir -p` semantics. It never deletes the output
  directory, never writes anywhere else, and uses no network.
- It resolves every path relative to the script file itself
  (`fileURLToPath` + `dirname`), never `process.cwd()`, so it runs
  identically from any working directory, and produces byte-identical
  output on repeated runs.
