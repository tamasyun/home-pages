import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";

const source = await readFile("src/i18n.ts", "utf8");
const catalog = JSON.parse(source.split("const messages = ")[1].split(" as const;")[0]);
const placeholders = (value) => [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
for (const [key, translations] of Object.entries(catalog)) {
  for (const lang of ["ja", "en"]) {
    assert.ok(translations[lang], `Missing ${lang}: ${key}`);
    assert.deepEqual(placeholders(translations[lang]), placeholders(key), `Placeholder mismatch: ${key} (${lang})`);
  }
}
const result = await build({
  entryPoints: ["src/i18n.ts"], bundle: true, platform: "node", format: "esm",
  write: false, alias: { obsidian: resolve("tests/obsidian-stub.ts") }
});
const { translateForLanguage, translate } = await import("data:text/javascript;base64," + Buffer.from(result.outputFiles[0].text).toString("base64"));
assert.equal(translateForLanguage("ja", "打开首页"), "ホームを開く");
assert.equal(translateForLanguage("en-US", "打开首页"), "Open home");
assert.equal(translateForLanguage("zh-CN", "打开首页"), "打开首页");
assert.equal(translateForLanguage("fr", "打开首页"), "Open home");
assert.equal(translateForLanguage("ja", "{count} 个入口", { count: 3 }), "3 件のショートカット");
assert.equal(translateForLanguage("ja", "未找到文件：{file}", { file: "{name}.md" }), "ファイルが見つかりません: {name}.md");
assert.equal(translate("打开首页"), "打开首页");
console.log(`PASS localization catalog: ${Object.keys(catalog).length} messages`);
