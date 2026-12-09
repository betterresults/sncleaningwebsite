# Notes for Claude

## Code map (Graphify)

This repo uses Graphify, a free local code map, so you can find the right files without reading the whole codebase.

1. At the start of every session, build the map (takes a few seconds, no API cost):
   `pip install --break-system-packages -q graphifyy && graphify update .`
2. Before searching with grep or opening files one by one, ask the map first:
   `graphify query "<what you are looking for>"`, or `graphify explain "<function or file>"`.
   `graphify-out/GRAPH_REPORT.md` lists the main areas of the code.
3. Then open only the files the map points to. If the map looks incomplete or wrong, read the code directly.
4. Never commit `graphify-out/`; it is rebuilt every session and is in `.gitignore`.
