import { createCanvas, Image } from "@napi-rs/canvas";
import { svgToPng } from "./svg-to-png.js";

// Counts pixels whose channels differ enough to be a colour rather than grey,
// which is what separates a colour emoji from a monochrome box or outline.
function colourPixels(png: Buffer): number {
  const image = new Image();
  image.src = png;
  const canvas = createCanvas(image.width, image.height);
  const context = canvas.getContext("2d");
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, image.width, image.height);
  let count = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    if (Math.max(r, g, b) - Math.min(r, g, b) > 80) count++;
  }
  return count;
}

function svg(text: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30" font-family="Hack, Monaco, Courier, monospace" font-size="20"><rect width="60" height="30" fill="#222"/><text x="5" y="22" fill="#eee">${text}</text></svg>`;
}

describe("svgToPng", () => {
  it("scales the image", () => {
    const image = new Image();
    image.src = svgToPng(svg("ab"), 2);
    expect([image.width, image.height]).toEqual([120, 60]);
  });

  it("draws emoji in colour", () => {
    expect(colourPixels(svgToPng(svg("ab")))).toBe(0);
    expect(colourPixels(svgToPng(svg("😍")))).toBeGreaterThan(100);
  });
});
