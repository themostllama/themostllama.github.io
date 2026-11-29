# Paperflip

This GitHub Pages site is the Paperflip app (build 24b). It runs in the browser and stores your data in this phone or computer's local storage.

Live server features — the bots switch, today's gas price, and the agent queue — call the Paperflip API on the box tunnel. The current API URL is in `api-base.json` and is updated when that tunnel is restarted.

- App: https://themostllama.github.io/
- Demo with sample data (no server required): https://themostllama.github.io/?sample=1

This repository has only public static files. It must never contain `private/`, logs, agent queues, PINs, profile data, or webhook secrets.
