# hardware-demo

A static site for Ridgeline Hardware, a fictional store. It has no backend and no build step.
Open an issue to request a feature, and a coding agent builds it. Useful things to include:
the page name, the part of the product affected, and any implementation details.

```bash
python3 -m http.server 8000   # view the site at http://localhost:8000
scripts/deploy.sh             # deploy HEAD to http://127.0.0.1:8090
scripts/deploy.sh stop
```

| Path | What it is |
| --- | --- |
| `*.html`, `css/`, `js/` | The site. These are the only files the agent can edit. |
| `checks/baseline.json` | Browser checks that must always pass |
| `checks/features/` | Checks the agent added, one file per issue |
| `docs/screenshots/` | Screenshots the agent took of each feature |

The cart is kept in the browser's `localStorage`.
