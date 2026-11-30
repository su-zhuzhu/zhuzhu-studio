#!/usr/bin/env node
/* zhuzhu studio — 一键部署到阿里云 OSS（直接驱动本机 ossutil，不引 SDK）
 *
 * 用法：
 *   npm run deploy                    # vite build + 上传
 *   npm run deploy -- --dry           # 只打印要执行的命令，不碰 bucket
 *   npm run deploy -- --prune         # 顺手删掉远端 assets/ 里本地已经没有的旧 hash 产物
 *   npm run deploy -- --no-website    # 跳过静态网站设置检查
 *
 * 凭证不在这里：ossutil 自己 config 过了就直接用，本文件只关心"传哪儿、怎么设缓存"。
 * deploy/config.json 可以改 bucket 名 / ossutil 路径，它不进 git（见 .gitignore）。
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const CONFIG = path.join(HERE, "config.json");
const TEMPLATE = path.join(HERE, "config.example.json");

const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const die = (msg) => {
  console.error(`\n\x1b[31m部署中止：\x1b[0m${msg}\n`);
  process.exit(1);
};

/* ---------- 配置 ---------- */
if (!existsSync(CONFIG)) {
  writeFileSync(CONFIG, readFileSync(TEMPLATE, "utf8"));
  die(
    `deploy/config.json 不存在，已按模板生成一份：\n  ${CONFIG}\n` +
      `核对 bucket / ossutil 路径再跑（凭证走 ossutil 自己的配置，这个文件不进 git）`
  );
}
const cfg = {
  ossutil: "C:/bin/ossutil.exe",
  bucket: "zhuzhu-studio",
  region: "oss-cn-shanghai", // 只用来拼最后打印的站点地址
  site: "https://zhuzhu.website/", // 绑定域名（没有就留空，退回 OSS 默认域名）
  prefix: "",
  dist: "dist",
  cacheControl: {
    assets: "public, max-age=31536000, immutable",
    root: "no-cache",
  },
  ...JSON.parse(readFileSync(CONFIG, "utf8")),
};
for (const [k, v] of Object.entries(cfg)) {
  if (typeof v === "string" && /TODO/i.test(v)) die(`deploy/config.json 里 ${k} 还是 TODO 占位值`);
}

const BIN = cfg.ossutil || "ossutil";
const DIST = path.resolve(ROOT, cfg.dist || "dist");
const PREFIX = String(cfg.prefix || "").replace(/^\/+|\/+$/g, ""); // 不要首尾斜杠
const DEST = (p = "") =>
  `oss://${cfg.bucket}/${PREFIX ? PREFIX + "/" : ""}${p}`.replace(/\/$/, "");

if (!existsSync(BIN)) die(`找不到 ossutil：${BIN}（在 deploy/config.json 里改成你的路径）`);
if (!existsSync(path.join(DIST, "index.html"))) {
  die(`${DIST} 里没有 index.html —— 先 npm run build`);
}

/* 跑 ossutil：默认 stdio 直通，把进度原样打在终端上。
   注意 encoding 只能是编码名（"utf8"），透传要走 stdio —— 写成 encoding:"inherit" 会直接抛
   ERR_UNKNOWN_ENCODING，而且 --dry 走不到这条分支，只有真上传时才炸。 */
function oss(args, { capture = false } = {}) {
  const r = spawnSync(BIN, args, capture ? { encoding: "utf8" } : { stdio: "inherit" });
  if (r.error) die(`调用 ossutil 失败：${r.error.message}`);
  return { code: r.status, out: capture ? String(r.stdout || "") : "" };
}

const walk = (dir, base = "") =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? walk(path.join(dir, e.name), path.posix.join(base, e.name))
      : [path.posix.join(base, e.name)]
  );
const localFiles = walk(DIST);
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

console.log(
  `\n\x1b[1mzhuzhu studio → ${DEST("")}/\x1b[0m  （ossutil ${existsSync(BIN) ? path.basename(BIN) : "?"}）` +
    `${has("--dry") ? "  \x1b[33m[dry-run]\x1b[0m" : ""}\n` +
    `本地 ${localFiles.length} 个文件\n`
);

/* ---------- 两趟同步：hash 产物永久缓存，入口与 SEO 文件不缓存 ---------- */
// sync 的语义是「源目录的内容 → 目标前缀」，所以直接给目录，不要写结尾斜杠以外的花样
const passes = [
  {
    src: path.join(DIST, "assets"),
    dest: DEST("assets"),
    cache: cfg.cacheControl.assets,
    skip: !localFiles.some((f) => f.startsWith("assets/")),
    label: "assets/（带 hash，immutable）",
  },
  {
    src: DIST,
    dest: DEST(""),
    cache: cfg.cacheControl.root,
    // 第二趟排除 assets，免得把 immutable 的头又刷成 no-cache
    extra: ["--exclude", "/assets/**"],
    label: "根目录文件（index.html / logo / robots / sitemap，no-cache）",
  },
];

for (const p of passes) {
  if (p.skip) {
    console.log(`\x1b[33m!\x1b[0m 跳过 ${p.label}（本地没有）`);
    continue;
  }
  const args = [
    "sync",
    p.src,
    p.dest,
    "--force",
    "--cache-control",
    p.cache,
    ...(p.extra || []),
  ];
  // 打印时给带空格的值加引号，方便照抄到终端（实际是数组传参，不经过 shell）
  const shown = args.map((a) => (/\s/.test(a) ? `"${a}"` : a)).join(" ");
  console.log(`\n\x1b[1m▶ ${p.label}\x1b[0m\n  ${BIN} ${shown}`);
  if (has("--dry")) continue;
  const r = oss(args);
  if (r.code !== 0) die(`ossutil sync 失败（退出码 ${r.code}）：${p.label}`);
}

/* ---------- --prune：清掉远端 assets/ 里本地已不存在的旧产物（自己比文件名，不用 --delete，
 *           免得和上面的 --exclude 互相打架把整个 assets 删了）---------- */
if (has("--prune")) {
  const r = oss(["ls", DEST("assets"), "--short-format"], { capture: true });
  if (r.code !== 0) {
    console.warn(`\x1b[33m!\x1b[0m 列不出远端 assets/（退出码 ${r.code}），跳过清理`);
  } else {
    const remote = r.out
      .split(/\r?\n/)
      .map((l) => l.trim().match(/^(oss:\/\/\S+)$/)?.[1])
      .filter(Boolean);
    const mine = new Set(localFiles.filter((f) => f.startsWith("assets/")).map((f) => DEST(f)));
    const stale = remote.filter((k) => !mine.has(k));
    console.log(`\n\x1b[1m▶ 清理远端多余产物：${stale.length} 个\x1b[0m`);
    for (const k of stale) {
      console.log(`  ${k}`);
      if (!has("--dry") && oss(["rm", k, "--force"]).code !== 0) console.warn(`\x1b[33m! 删不掉 ${k}\x1b[0m`);
    }
  }
}

/* ---------- 静态网站设置：只读校验（SPA 必须有 404 回落，否则 /about 直连报 NoSuchKey）---------- */
if (!has("--no-website")) {
  const WEBSITE_XML =
    "<WebsiteConfiguration>" +
    "<IndexDocument><Suffix>index.html</Suffix><SupportSubDir>false</SupportSubDir><Type>0</Type></IndexDocument>" +
    "<ErrorDocument><Key>index.html</Key><HttpStatus>200</HttpStatus></ErrorDocument>" +
    "</WebsiteConfiguration>";

  if (has("--fix-website")) {
    console.log(`\n\x1b[1m▶ 写入静态网站设置（首页 index.html / 404 回落 index.html，返回码 200）\x1b[0m`);
    const w = oss(["api", "put-bucket-website", "--bucket", cfg.bucket, "--website-configuration", WEBSITE_XML]);
    if (w.code !== 0) die(`put-bucket-website 失败（退出码 ${w.code}）`);
  }

  const r = oss(["api", "get-bucket-website", "--bucket", cfg.bucket], { capture: true });
  const grab = (re) => (String(r.out).match(re) || [])[1] || "";
  const errorKey = grab(/<ErrorDocument>[\s\S]*?<Key>\s*([^<\s]+)\s*<\/Key>/i);
  const status = grab(/<ErrorDocument>[\s\S]*?<HttpStatus>\s*(\d+)\s*<\/HttpStatus>/i) || "404";

  if (r.code !== 0) {
    console.warn(
      `\n\x1b[33m!\x1b[0m 读不到静态网站设置（退出码 ${r.code}）。控制台「数据管理 → 静态页面」里确认：` +
        `默认首页 index.html、404 页面 index.html`
    );
  } else if (errorKey !== "index.html") {
    console.log(
      `\n\x1b[31m✗\x1b[0m 404 回落页是 "${errorKey}"，不是 index.html —— /about /byc 这类前端路由直接访问会报 NoSuchKey。\n` +
        `   修：npm run deploy -- --fix-website`
    );
  } else if (status !== "200") {
    // 回落页对了但返回码仍是 404：浏览器能渲染，爬虫却会把这些 URL 判成 404（sitemap 里那四条白列）
    console.log(
      `\n\x1b[33m!\x1b[0m 404 回落页对了，但返回码是 ${status}：用户看着正常，` +
        `搜索引擎会把 /about /byc /hearai 记成 404 页面。\n` +
        `   修：npm run deploy -- --fix-website   （改成回落 index.html 且返回 200）`
    );
  } else {
    console.log("\n\x1b[32m✓\x1b[0m 静态网站设置正确：回落 index.html 且返回码 200");
  }
}

/* ---------- 收尾 ---------- */
const site =
  (cfg.site || `https://${cfg.bucket}.${cfg.region}.aliyuncs.com/`).replace(/\/$/, "") +
  "/" + (PREFIX ? PREFIX + "/" : "");
console.log(
  `\n${has("--dry") ? "试跑完成（什么都没传）" : "\x1b[32m上传完成\x1b[0m"}：${localFiles.length} 个文件 · ` +
    `${kb(localFiles.reduce((n, f) => n + readSize(path.join(DIST, f)), 0))}\n` +
    `站点：${site}\n` +
    `index.html 是 no-cache，发版即生效；绑了 CDN 记得单独刷 /index.html\n`
);

function readSize(p) {
  try {
    return readFileSync(p).length;
  } catch {
    return 0;
  }
}
