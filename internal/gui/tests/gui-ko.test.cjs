// Run with Node's test runner and Playwright on the module path; see README.md.
// Korean covers every catalog with the same {placeholders} and tags. The
// window follows its saved or system language, and Settings offers 한국어.
// The window and the gateway's key page break Korean between its words,
// and a long word still fits.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { test } = require("node:test");
const { strings } = require("./strings.cjs");
const { chromium, webkit } = require("playwright");
const { watchSettingsReads, settingsDrawn } = require("./reader.cjs");

const assets = path.resolve(__dirname, "../assets");
const keyPage = path.resolve(__dirname, "../../gateway/keypage.html");

test("Korean covers each catalog with the English placeholders and tags", () => {
  const marks = (s) => [...s.matchAll(/\{\w+\}|<\/?\w+[^>]*>/g)].map((m) => m[0]).sort();
  for (const { file, dict: { zh, ko } } of strings().files) {
    assert.deepEqual(Object.keys(ko).sort(), Object.keys(zh).sort(), file);
    for (const [key, value] of Object.entries(ko)) {
      assert.ok(typeof value === "string" && value.trim(), `${file}: empty Korean for ${key}`);
      assert.deepEqual(marks(value), marks(key), `${file}: Korean for ${JSON.stringify(key)}`);
    }
  }
});

function serve(settings, posted = []) {
  return async (r) => {
    const url = new URL(r.request().url());
    const json = (data) => r.fulfill({ json: data });
    if (url.pathname === "/boot.js") return r.fulfill({ contentType: "text/javascript", body: `window.bootPrefs = ${JSON.stringify({ ...settings, web: false })};` });
    if (url.pathname === "/wails/runtime.js") return r.fulfill({ contentType: "text/javascript", body: "export const Window = {};" });
    if (url.pathname === "/api/state") return json({ agents: [], profiles: [], settings });
    if (url.pathname === "/api/settings") {
      if (r.request().method() === "POST") {
        const body = r.request().postDataJSON();
        posted.push(body.lang);
        Object.assign(settings, body);
      }
      return json(settings);
    }
    if (url.pathname === "/api/gateway/trace") return json({ mine: true, seq: 0, totals: {}, routes: [] });
    if (url.pathname === "/api/providers") return json({
      providers: [{ id: "fixture", name: "Fixture", icon: "generic", agents: [], key: { set: false, masked: "" }, models: [
        { id: "range", name: "Range", on: true, efforts: ["low", "medium", "ultra"] },
        { id: "pair", name: "Pair", on: true, efforts: ["low", "high"] },
      ] }],
      presets: [{ id: "bedrock", name: "Amazon Bedrock", kind: "vendor", icon: "generic", note: "Bedrock API key" }],
      excluded: [], gateway: { running: true, window: true, mine: true, url: "http://127.0.0.1:3999", models: 2, calls: [], groups: [] },
    });
    if (url.pathname === "/api/plugins") return json({ plugins: [] });
    if (url.pathname === "/api/usage/quotas") return json([]);
    if (url.pathname === "/api/usage/requests") {
      const rows = Array.from({ length: 3 }, (_, i) => ({
        t: new Date(Date.now() - i * 1000).toISOString(), agent: "codex", model: "fixture", provider: "local",
        in: 100, out: 126, ms: 3300, ttft_ms: 300, status: 200, tries: i === 0 ? 3 : 1,
      }));
      return json({
        period: url.searchParams.get("period"), rows, total: rows.length, calls: rows.length, errors: 0,
        input: 300, output: 378, series: [], by: {}, agents: [],
        speeds: [{ model: "fixture", requests: 3, tps: 42, ttft_ms: 300 }],
        provider_speeds: [{ model: "fixture", provider: "local", requests: 3, tries: 5, failed: 2, tps: 42, ttft_ms: 300 }],
      });
    }
    if (url.pathname.startsWith("/api/")) return json({});
    const file = path.join(assets, url.pathname === "/" ? "index.html" : url.pathname);
    const contentType = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" }[path.extname(file)];
    try { await r.fulfill({ body: await fs.readFile(file), contentType }); } catch { await r.fulfill({ status: 404, body: "" }); }
  };
}

async function open(browser, system, settings, query = "", width = 1000, posted) {
  const context = await browser.newContext({ locale: system, viewport: { width, height: 760 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  page.setDefaultNavigationTimeout(60000);
  await page.route("**/*", serve(settings, posted));
  await watchSettingsReads(page);
  await page.goto(`http://magpie.test/${query}`);
  await page.waitForFunction(() => load.done);
  return { page, context };
}

const navNames = (page) => Promise.all(["agents", "sessions", "library", "artifacts", "providers"].map((view) =>
  page.locator(`#nav [data-view=${view}]`).textContent()));

const ariaNames = (page) => Promise.all(["#nav", "#sessionTerminalSelect"].map((id) =>
  page.locator(id).getAttribute("aria-label")));

// Korean wraps between words, without sacrificing long paths or a Chinese
// session title with no spaces in a flex row.
async function wrapsKorean(page) {
  const got = await page.evaluate(() => {
    const box = (text) => {
      const d = document.createElement("div");
      d.style.cssText = "position:absolute;left:0;top:0;width:150px";
      d.textContent = text;
      document.body.append(d);
      return d;
    };
    const words = box("라우팅 그룹은 각 요청을 알맞은 모델로 보내고, 모델이 실패하면 다음 모델로 보냅니다.");
    const node = words.firstChild, at = (i) => {
      const r = document.createRange();
      r.setStart(node, i);
      r.setEnd(node, i + 1);
      return Math.round(r.getBoundingClientRect().top);
    };
    const split = [];
    let lines = 1;
    for (let i = 1; i < node.length; i++) {
      if (at(i) === at(i - 1)) continue;
      if (/\S/.test(node.data[i])) lines++;
      if (/[가-힣]/.test(node.data[i - 1]) && /[가-힣]/.test(node.data[i])) split.push(node.data.slice(Math.max(0, i - 3), i + 3));
    }
    const path = box("~/.claude/settings.json에 추가한 뒤 claude를 시작하세요.");
    const row = box("");
    row.style.display = "flex";
    row.append(Object.assign(document.createElement("span"), { textContent: "帮我把这个项目的所有测试都跑一遍然后修复失败的用例" }));
    const got = { split, lines, over: path.scrollWidth - path.clientWidth, row: row.scrollWidth - row.clientWidth };
    for (const d of [words, path, row]) d.remove();
    return got;
  });
  assert.ok(got.lines > 2, `the sentence wraps: ${JSON.stringify(got)}`);
  assert.deepEqual(got.split, [], "a line broke inside a word");
  assert.ok(got.over <= 0, `the path runs ${got.over}px past its box`);
  assert.ok(got.row <= 0, `the Chinese title runs ${got.row}px past its row`);
}

for (const [name, engine] of Object.entries({ chromium, webkit })) {
  test(`${name}: Korean follows the system, saved preference and URL override`, async (t) => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    for (const [lang, sys, query, want] of [
      ["ko", "en-US", "", "ko-KR"],
      ["system", "ko-KR", "", "ko-KR"],
      ["system", "ko", "", "ko-KR"],
      ["en", "ko-KR", "", "en"],
      ["ko", "en-US", "?locale=en", "en"],
      ["system", "fr-FR", "", "en"],
    ]) {
      const { page, context } = await open(browser, sys, { lang, theme: "light" }, query);
      assert.equal(await page.locator("html").getAttribute("lang"), want, `${lang} on ${sys} ${query}`);
      const labels = want === "ko-KR" ? ["에이전트", "세션", "라이브러리", "아티팩트", "공급자"] : ["Agents", "Sessions", "Library", "Artifacts", "Providers"];
      assert.deepEqual(await navNames(page), labels);
      await context.close();
    }
    const { page, context } = await open(browser, "ko-KR", { lang: "system", theme: "light" }, "?mode=panel", 440);
    await page.locator("#ptabs [data-ptab=agents]").waitFor();
    assert.equal(await page.locator("#ptabs [data-ptab=agents]").innerText(), "에이전트");
    assert.equal(await page.locator("#ptabs [data-ptab=stats]").innerText(), "사용량");
    await context.close();

    const { page: usage } = await open(browser, "en-US", { lang: "ko", theme: "light" }, "?view=usage");
    await usage.locator("#usageTab [data-seg=requests]").press("Enter");
    await usage.locator("#ledSpeed .led-spd-by .opt").filter({ hasText: "공급자" }).press("Enter");
    const failure = usage.locator("#ledSpeed .by-prov td[title='5건 중 2건 실패']");
    await failure.waitFor({ state: "attached" });
    assert.equal(await failure.textContent(), "40%");
  });

  test(`${name}: Korean model badges keep English reasoning levels`, async (t) => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const { page } = await open(browser, "ko-KR", { lang: "ko", theme: "light" }, "?view=gateway");
    const badges = page.locator("#gwModels .mi-effort");
    await badges.first().waitFor();
    assert.deepEqual(await badges.allTextContents(), ["low–ultra", "low / high"]);
    assert.match(await page.locator("#gwModels .minfo").first().getAttribute("title"), /^추론 수준: low, medium, ultra\n/);
  });

  test(`${name}: the provider picker translates its built-in descriptions`, async (t) => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const { page } = await open(browser, "ko-KR", { lang: "ko", theme: "light" }, "?view=providers", 440);
    await page.locator("#addProvider").click();
    const preset = page.locator("#addSheet .tile", { has: page.getByText("Amazon Bedrock", { exact: true }) });
    await preset.waitFor();
    assert.equal(await preset.getAttribute("title"), "Bedrock API 키");
  });

  test(`${name}: the Korean menu choice saves, reloads and relabels accessible names`, async (t) => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const settings = { lang: "en", theme: "light" }, posted = [];
    const { page } = await open(browser, "en-US", settings, "?view=settings&tab=general", 440, posted);
    await settingsDrawn(page);
    assert.deepEqual(await ariaNames(page), ["Main navigation", "Session terminal"]);
    const pick = page.locator("#langPick");
    await pick.press("Enter");
    const items = page.locator(".proto-menu .pm-item");
    await items.first().waitFor();
    const menu = await items.evaluateAll((buttons) => buttons.map((button) => {
      const name = button.querySelector(".pm-name"), box = button.getBoundingClientRect();
      return { text: name.textContent, visible: box.left >= 0 && box.right <= innerWidth && name.scrollWidth <= name.clientWidth + 1 };
    }));
    assert.deepEqual(menu.map((item) => item.text), ["System", "English", "简体中文", "繁體中文", "日本語", "Deutsch", "한국어"]);
    assert.ok(menu.every((item) => item.visible), JSON.stringify(menu));
    await items.filter({ hasText: "한국어" }).press("Enter");
    await page.waitForFunction(() => document.documentElement.lang === "ko-KR");
    assert.deepEqual(posted, ["ko"]);
    assert.deepEqual(await ariaNames(page), ["주 탐색", "세션 터미널"]);
    const previews = page.locator("#uiFontRow .font-preview, #codeFontRow .font-preview");
    await page.waitForFunction(() => [...document.querySelectorAll(".font-preview")].every((el) => el.textContent === "Aa 0123 · 한글"));
    assert.deepEqual(await previews.allTextContents(), ["Aa 0123 · 한글", "Aa 0123 · 한글"]);

    await page.reload();
    await settingsDrawn(page);
    assert.equal(await page.locator("html").getAttribute("lang"), "ko-KR");
    assert.match(await page.locator("#prefs").getAttribute("title"), /^설정/);
    assert.equal(await page.locator("#setTab-general").textContent(), "일반");
    assert.equal(await pick.getAttribute("aria-label"), "언어");
    assert.equal(await pick.innerText(), "한국어");
    assert.deepEqual(await previews.allTextContents(), ["Aa 0123 · 한글", "Aa 0123 · 한글"]);

    await pick.press("Enter");
    await items.filter({ hasText: "English" }).press("Enter");
    await page.waitForFunction(() => document.documentElement.lang === "en");
    assert.deepEqual(posted, ["ko", "en"]);
    assert.deepEqual(await ariaNames(page), ["Main navigation", "Session terminal"]);
  });

  test(`${name}: the Korean window and key page wrap words without overflowing`, async (t) => {
    const html = await fs.readFile(keyPage, "utf8");
    const browser = await engine.launch();
    t.after(() => browser.close());
    const { page } = await open(browser, "ko-KR", { lang: "ko", theme: "light" }, "", 360);
    await t.test("window", () => wrapsKorean(page));
    await t.test("key page", async () => {
      await page.route("http://gw.test:3999/me", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: html }));
      await page.goto("http://gw.test:3999/me");
      await wrapsKorean(page);
    });
  });
}
