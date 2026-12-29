import { createTerminal } from "./shell-start.js";
import { drainTerminal } from "../lib/buffer-to-ansi.js";

describe("createTerminal", () => {
  it("gives emoji two cells, as Neovim and real terminals do", async () => {
    const terminal = createTerminal(20, 2);
    try {
      terminal.write("😍x");
      await drainTerminal(terminal);
      const line = terminal.buffer.active.getLine(0)!;
      expect(line.getCell(0)!.getWidth()).toBe(2);
      expect(line.getCell(2)!.getChars()).toBe("x");
    } finally {
      terminal.dispose();
    }
  });
});
