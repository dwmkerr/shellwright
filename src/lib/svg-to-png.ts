/**
 * Rasterize a terminal SVG to PNG.
 */

import { createCanvas, Image } from "@napi-rs/canvas";

// Skia draws colour emoji fonts (Apple Color Emoji, Noto Color Emoji) and falls
// back to system fonts glyph by glyph, so emoji in terminal output appear as
// they do in a real terminal instead of as empty boxes.
export function svgToPng(svg: string, scale = 2): Buffer {
  const image = new Image();
  image.src = Buffer.from(svg);
  const canvas = createCanvas(Math.ceil(image.width * scale), Math.ceil(image.height * scale));
  const context = canvas.getContext("2d");
  context.scale(scale, scale);
  context.drawImage(image, 0, 0);
  return canvas.toBuffer("image/png");
}
