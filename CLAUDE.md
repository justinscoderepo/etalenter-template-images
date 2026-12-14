# CLAUDE.md

## Mandatory: OpenAI models - free daily usage only (image generation excepted)

Owner rule, 2026-11-25. For every OpenAI text/API call (code, scripts, loops, agents, config defaults) use only these models:

- Up to 1 million tokens/day, shared: `gpt-5.4`, `gpt-5.2`, `gpt-5.1`, `gpt-5`, `gpt-4.1`, `gpt-4o`, `o1`, `o3`
- Up to 10 million tokens/day, shared (prefer these): `gpt-5.4-mini`, `gpt-5.4-nano`, `gpt-5-mini`, `gpt-5-nano`, `gpt-4.1-mini`, `gpt-4.1-nano`, `gpt-4o-mini`, `o3-mini`, `o4-mini`

- Any other model (for example `gpt-6*`, `gpt-5.6*`) is billed: do not use it without the owner's approval.
- Image generation is the only exception; image models may be used.
- Usage beyond the daily limits is billed, so bulk runs must stay inside them.
- Free usage applies only to traffic shared with OpenAI: never send personal or participant data.
- A stricter project rule still applies (for example, no `gpt-4.1` for competition guide content).


## Mandatory: make thumbnails for new or changed card images

etalenter.com cards load `items/thumbs/<name>.webp` and `categories/thumbs/<name>.webp` (480px wide). After adding or changing any image in `items/` or `categories/`, run this from the repo root and commit the thumbnails in the same commit:

```bash
NODE_PATH=../etalenterwordpress/nextjs/node_modules node tools/make-thumbs.cjs
```

A missing thumbnail does not break the page (it falls back to the full image), but it costs a failed request and a slow load.
