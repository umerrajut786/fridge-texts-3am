import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const main = join(dirname(fileURLToPath(import.meta.url)), "..", "main.ts");
const expected =
  "3:07am: hey, it's your fridge. You opened me twice, took nothing. You're not hungry, you're avoiding that email. Also: the milk expires today. Close me gently.";

test("writes the exact entry within the 160-char cap", () => {
  const dir = mkdtempSync(join(tmpdir(), "entry-"));
  const r = spawnSync(process.execPath, [main], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
    encoding: "utf8",
  });
  assert.equal(r.status, 0, r.stderr);
  const written = readFileSync(join(dir, "entry.txt"), "utf8");
  assert.equal(written, expected + "\n");
  assert.ok([...expected].length <= 160, `${[...expected].length} chars`);
});
