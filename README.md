# eTalenter template images

AI-generated imagery for the eTalenter event category templates, served over GitHub Pages.

| Folder | Count | What it is |
|---|---|---|
| `categories/` | 12 | One landscape image per template category |
| `groups/` | 10 | One per age band, shared across all templates |
| `items/` | 509 | One per competition item, shared where items mean the same thing |

All images are 1200px-wide WebP, flat vector illustration on white.

Item images are keyed by *meaning*, not by title: the six language variants of Prasangam all
resolve to `items/elocution.webp`, because they are one photograph of someone giving a speech.
Age groups collapse the 189 distinct group names down to ten real bands.

Referenced from `etaletnerStaticDb` as the `ImageUrl` on each category, age group, competition
item and competition row.

## Competition image batches

- Start with distinct competition items that have no image. Reuse an existing image for equivalent variants. Create a separate image when the equipment, action, or format needs a visibly different scene.
- Use neutral sportswear, props, and settings. Include religious or cultural clothing, symbols, and decorations only when they are part of the competition itself.
- Keep the flat vector style on white backgrounds with color on participants, equipment, and playing surfaces. Generate grids of nine, then crop each valid panel to a 1200 × 800 WebP in `items/`.
- Update the relevant image references in `etaletnerStaticDb` and commit both repositories. Recreate an existing image only when it has been identified for correction.

## `_old` files

Each image has a `<key>_old.webp` alongside it holding the earlier photographic version, kept for
reference. Nothing reads them today; the URL is derivable if a future page wants photographs:

```js
const photoUrl = item.ImageUrl.replace('.webp', '_old.webp');
```
