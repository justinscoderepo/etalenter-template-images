// Writes <folder>/thumbs/<name>.webp (480px wide) for every card image. Re-run after adding images:
//   NODE_PATH=../etalenterwordpress/nextjs/node_modules node tools/make-thumbs.cjs
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

(async () => {
  for (const dir of ['items', 'categories']) {
    const root = path.join(__dirname, '..', dir);
    fs.mkdirSync(path.join(root, 'thumbs'), { recursive: true });
    let made = 0;
    for (const f of fs.readdirSync(root).filter((n) => n.endsWith('.webp'))) {
      const out = path.join(root, 'thumbs', f);
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(path.join(root, f)).mtimeMs) continue;
      await sharp(path.join(root, f)).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 70 }).toFile(out);
      made++;
    }
    console.log(dir, made);
  }
})();
