// Share preview images (Open Graph: WhatsApp, Instagram, Messenger, Google…), 1200 × 630 JPEG.
//   public/og/ode.jpg             the whole site (a photo from the studio shoot)
//   public/og/figures/<slug>.jpg  each figure page, from that figure's own photo
// Run after changing a figure photo:  node scripts/og-images.mjs
// The figure's photo is shown whole in the middle, over a soft, darkened copy of itself that fills the frame.
import sharp from "sharp";
import { mkdirSync, readFileSync } from "node:fs";

const W = 1200, H = 630;
const root = new URL("../", import.meta.url);
const pub = (p) => new URL(`public/${p}`, root).pathname;

async function framed(src, out) {
  const bg = await sharp(src).resize(W, H, { fit: "cover" }).blur(40).modulate({ brightness: 0.8 }).toBuffer();
  const fg = await sharp(src).resize({ height: H, width: W, fit: "inside" }).toBuffer();
  await sharp(bg).composite([{ input: fg, gravity: "center" }]).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
}

// site-wide image: the Allegra studio photo, cropped to 1200 × 630 top kept so her raised foot stays in, dancer in the middle (survives WhatsApp's square crop)
mkdirSync(pub("og/figures"), { recursive: true });
await sharp(pub("images/communaute-big.webp")).resize(W, H, { fit: "cover", position: "north" }).jpeg({ quality: 82, mozjpeg: true }).toFile(pub("og/ode.jpg"));

// one per figure that has a photo (figureDims.json lists them)
const dims = JSON.parse(readFileSync(new URL("src/data/figureDims.json", root), "utf8"));
for (const slug of Object.keys(dims)) await framed(pub(`images/figures/${slug}.webp`), pub(`og/figures/${slug}.jpg`));
console.log(`og: ode.jpg + ${Object.keys(dims).length} figures`);
