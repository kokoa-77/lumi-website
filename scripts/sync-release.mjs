import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import { rewriteUpdateManifest } from "./update-manifest.mjs";

const UPSTREAM_REPO = process.env.UPSTREAM_REPO || "kokoa-77/LumiLauncher";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const DOWNLOAD_ASSETS = process.env.SYNC_DOWNLOAD_ASSETS !== "false";
const MAX_PAGES_FILE_BYTES = 25 * 1024 * 1024; // Cloudflare Pages 单个文件上限 25 MiB

const ROOT = process.cwd();
const GENERATED_JSON_PATH = path.join(ROOT, "src", "data", "releases.generated.json");
const FALLBACK_JSON_PATH = path.join(ROOT, "src", "data", "releases.fallback.json");
const PUBLIC_DOWNLOAD_ROOT = path.join(ROOT, "public", "download");

const SITE_URL = process.env.SITE_URL || "https://lumilauncher.org";
const PAGES_URL = process.env.PAGES_URL || "https://lumilauncher.pages.dev";
// 启动器检查更新依次读这两份清单，都读不到再退回 GitHub（地址写在启动器 app/src-tauri/src/updates.rs 的 RELEASE_FEEDS）。
// 已经装出去的版本会一直读这里，文件名和位置不能再改。
const UPDATE_MANIFESTS = [
  ["latest.json", SITE_URL],
  ["latest-pages.json", PAGES_URL],
];

function githubHeaders(accept = "application/vnd.github+json") {
  const headers = {
    Accept: accept,
    "User-Agent": "lumi-website-release-sync",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  }
  return headers;
}

function parseSha256Sums(text) {
  const map = new Map();
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^([a-fA-F0-9]{64})\s+\*?(.+)$/);
    if (match) {
      map.set(match[2].trim(), match[1].toLowerCase());
    }
  }
  return map;
}

function sha256Buffer(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").toLowerCase();
}

function toAnchor(tag) {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function classifyRelease(release) {
  const tag = (release.tag_name || "").toLowerCase();
  if (tag.includes("prereview")) return "prereview";
  const cleanVer = tag.replace(/^v/i, "");
  if (
    release.prerelease ||
    cleanVer.startsWith("0.") ||
    tag.includes("beta") ||
    tag.includes("alpha") ||
    tag.includes("rc")
  ) {
    return "beta";
  }
  return "stable";
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: githubHeaders() });
  if (!res.ok) {
    throw new Error(`GitHub API ${url} failed: HTTP ${res.status} ${res.statusText}`);
  }
  return res.json();
}

async function downloadBuffer(url) {
  const res = await fetch(url, {
    headers: githubHeaders("application/octet-stream"),
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`Download failed (${url}): HTTP ${res.status} ${res.statusText}`);
  }
  const ab = await res.arrayBuffer();
  return Buffer.from(ab);
}

// 只认 GitHub 标成「最新版」的发布：老版本启动器读的也是这一份
async function fetchLatestUpdateManifest() {
  const res = await fetch(`https://api.github.com/repos/${UPSTREAM_REPO}/releases/latest`, {
    headers: githubHeaders(),
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`GitHub API releases/latest failed: HTTP ${res.status} ${res.statusText}`);
  }
  const release = await res.json();
  const asset = (release.assets || []).find((a) => a.name === "latest.json");
  if (!asset) return null;
  return (await downloadBuffer(asset.browser_download_url)).toString("utf8");
}

// 清单有问题时只跳过清单、照常部署网站：启动器读不到这两份会自己退回 GitHub
function publishUpdateManifests(text, hosted, siteVersion) {
  let outputs;
  try {
    const manifest = JSON.parse(text);
    outputs = UPDATE_MANIFESTS.map(([fileName, origin]) => [
      fileName,
      rewriteUpdateManifest(manifest, origin, hosted),
    ]);
  } catch (err) {
    console.warn(`::warning::[sync-release] Update manifests skipped: ${err.message}`);
    return;
  }
  const { version } = outputs[0][1];
  if (version !== siteVersion) {
    console.warn(
      `::warning::[sync-release] latest.json is ${version} but the site hosts ${siteVersion}; its packages download from GitHub.`,
    );
  }
  fs.mkdirSync(PUBLIC_DOWNLOAD_ROOT, { recursive: true });
  for (const [fileName, manifest] of outputs) {
    fs.writeFileSync(
      path.join(PUBLIC_DOWNLOAD_ROOT, fileName),
      `${JSON.stringify(manifest, null, 2)}\n`,
      "utf8",
    );
    console.log(`[sync-release] Wrote public/download/${fileName} (update ${manifest.version}).`);
  }
}

async function main() {
  console.log(`[sync-release] Fetching releases from ${UPSTREAM_REPO}...`);
  // 用 /releases?per_page=10 而不是 /releases/latest，这样也能读到预发布版本
  const rawReleases = await fetchJson(
    `https://api.github.com/repos/${UPSTREAM_REPO}/releases?per_page=10`,
  );

  const published = rawReleases.filter((r) => !r.draft);
  if (published.length === 0) {
    throw new Error(`No published releases found in ${UPSTREAM_REPO}`);
  }

  const latest = published[0];
  const tag = latest.tag_name;
  const cleanVersion = tag.replace(/^v/i, "");
  const assets = latest.assets || [];

  const checksumAsset = assets.find((a) => a.name === "SHA256SUMS.txt");
  // 严格优先匹配 x64，防止按字母排序误将 arm64-setup.exe 当成 Windows 默认下载
  const installerAsset =
    assets.find((a) => /_x64-setup\.exe$/i.test(a.name)) ||
    assets.find((a) => /setup\.exe$/i.test(a.name) && !/arm64/i.test(a.name));
  const portableAsset =
    assets.find((a) => /_x64-portable\.zip$/i.test(a.name)) ||
    assets.find((a) => /portable\.zip$/i.test(a.name) && !/arm64/i.test(a.name));

  const extraAssets = {
    windowsArm64Installer: assets.find((a) => /_arm64-setup\.exe$/i.test(a.name)) || null,
    windowsArm64Portable: assets.find((a) => /_arm64-portable\.zip$/i.test(a.name)) || null,
    macosUniversal: assets.find((a) => /_universal\.dmg$/i.test(a.name)) || null,
    linuxX64AppImage: assets.find((a) => /_(x64|amd64)\.AppImage$/i.test(a.name)) || null,
    linuxX64Deb: assets.find((a) => /_amd64\.deb$/i.test(a.name)) || null,
    linuxX64Rpm: assets.find((a) => /_x86_64\.rpm$/i.test(a.name)) || null,
    linuxArm64AppImage: assets.find((a) => /_(arm64|aarch64)\.AppImage$/i.test(a.name)) || null,
    linuxArm64Deb: assets.find((a) => /_arm64\.deb$/i.test(a.name)) || null,
    linuxArm64Rpm: assets.find((a) => /_aarch64\.rpm$/i.test(a.name)) || null,
  };

  let checksumMap = new Map();
  let checksumText = "";
  if (checksumAsset) {
    console.log(`[sync-release] Downloading ${checksumAsset.name}...`);
    const buf = await downloadBuffer(checksumAsset.browser_download_url);
    checksumText = buf.toString("utf8");
    checksumMap = parseSha256Sums(checksumText);
    console.log(`[sync-release] Parsed ${checksumMap.size} SHA-256 entries.`);
  } else {
    throw new Error(`Release ${tag} is missing SHA256SUMS.txt; refusing to deploy.`);
  }

  // 清空 public/download，Cloudflare Pages 上只放最新版本
  if (fs.existsSync(PUBLIC_DOWNLOAD_ROOT)) {
    fs.rmSync(PUBLIC_DOWNLOAD_ROOT, { recursive: true, force: true });
  }

  const versionDirName = `v${cleanVersion}`;
  const versionOutDir = path.join(PUBLIC_DOWNLOAD_ROOT, versionDirName);
  if (DOWNLOAD_ASSETS) {
    fs.mkdirSync(versionOutDir, { recursive: true });
    fs.writeFileSync(path.join(versionOutDir, "SHA256SUMS.txt"), checksumText, "utf8");
  }

  async function processBinary(asset, kind) {
    if (!asset) return null;
    const expectedSha = checksumMap.get(asset.name);
    if (!expectedSha) {
      throw new Error(`SHA256SUMS.txt has no entry for ${asset.name}; aborting deploy.`);
    }

    let sitePath = null;
    const exceedsPagesLimit = asset.size > MAX_PAGES_FILE_BYTES;

    if (exceedsPagesLimit) {
      console.warn(
        `::warning::[sync-release] ${asset.name} (${asset.size} bytes) exceeds Cloudflare Pages 25 MiB limit; falling back to GitHub Releases.`,
      );
    }

    if (DOWNLOAD_ASSETS) {
      console.log(
        `[sync-release] Downloading & verifying ${kind}: ${asset.name} (${asset.size} B)...`,
      );
      const buf = await downloadBuffer(asset.browser_download_url);
      const actualSha = sha256Buffer(buf);
      if (actualSha !== expectedSha) {
        throw new Error(
          `SHA-256 mismatch for ${asset.name}!\n  expected: ${expectedSha}\n  actual:   ${actualSha}`,
        );
      }
      console.log(`[sync-release] Verified SHA-256 OK for ${asset.name}: ${actualSha}`);

      if (!exceedsPagesLimit) {
        fs.writeFileSync(path.join(versionOutDir, asset.name), buf);
        sitePath = `/download/${versionDirName}/${asset.name}`;
      }
    }

    return {
      name: asset.name,
      size: asset.size,
      sha256: expectedSha,
      githubUrl: asset.browser_download_url,
      sitePath,
    };
  }

  function registerRemoteBinary(asset) {
    if (!asset) return null;
    const expectedSha = checksumMap.get(asset.name) || "";
    return {
      name: asset.name,
      size: asset.size,
      sha256: expectedSha,
      githubUrl: asset.browser_download_url,
      sitePath: null,
    };
  }

  const installer = await processBinary(installerAsset, "installer");
  const portable = await processBinary(portableAsset, "portable");

  const hosted = new Map(
    [installer, portable]
      .filter((item) => item?.sitePath)
      .map((item) => [item.githubUrl, item.sitePath]),
  );
  const manifestText = await fetchLatestUpdateManifest();
  if (manifestText) {
    publishUpdateManifests(manifestText, hosted, cleanVersion);
  } else {
    console.warn(
      "::warning::[sync-release] Latest release has no latest.json; update manifests were not published.",
    );
  }

  const platforms = {
    windowsArm64Installer: registerRemoteBinary(extraAssets.windowsArm64Installer),
    windowsArm64Portable: registerRemoteBinary(extraAssets.windowsArm64Portable),
    macosUniversal: registerRemoteBinary(extraAssets.macosUniversal),
    linuxX64AppImage: registerRemoteBinary(extraAssets.linuxX64AppImage),
    linuxX64Deb: registerRemoteBinary(extraAssets.linuxX64Deb),
    linuxX64Rpm: registerRemoteBinary(extraAssets.linuxX64Rpm),
    linuxArm64AppImage: registerRemoteBinary(extraAssets.linuxArm64AppImage),
    linuxArm64Deb: registerRemoteBinary(extraAssets.linuxArm64Deb),
    linuxArm64Rpm: registerRemoteBinary(extraAssets.linuxArm64Rpm),
  };

  const payload = {
    generatedAt: new Date().toISOString(),
    repo: UPSTREAM_REPO,
    latest: {
      tag,
      version: cleanVersion,
      name: latest.name || tag,
      kind: classifyRelease(latest),
      prerelease: Boolean(latest.prerelease),
      publishedAt: latest.published_at,
      htmlUrl: latest.html_url,
      body: latest.body || "",
      anchor: toAnchor(tag),
      checksumsUrl: checksumAsset.browser_download_url,
      checksumsSitePath: DOWNLOAD_ASSETS ? `/download/${versionDirName}/SHA256SUMS.txt` : null,
      installer,
      portable,
      platforms,
    },
    releases: published.map((r) => ({
      tag: r.tag_name,
      version: r.tag_name.replace(/^v/i, ""),
      name: r.name || r.tag_name,
      kind: classifyRelease(r),
      prerelease: Boolean(r.prerelease),
      publishedAt: r.published_at,
      htmlUrl: r.html_url,
      body: r.body || "",
      anchor: toAnchor(r.tag_name),
      assets: (r.assets || []).map((a) => ({
        name: a.name,
        size: a.size,
        githubUrl: a.browser_download_url,
      })),
    })),
  };

  fs.mkdirSync(path.dirname(GENERATED_JSON_PATH), { recursive: true });
  fs.writeFileSync(GENERATED_JSON_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`[sync-release] Wrote ${path.relative(ROOT, GENERATED_JSON_PATH)} (latest=${tag}).`);

  // 明确要求时顺便更新备用快照
  if (process.env.UPDATE_FALLBACK === "true") {
    const fallbackPayload = structuredClone(payload);
    if (fallbackPayload.latest.installer) fallbackPayload.latest.installer.sitePath = null;
    if (fallbackPayload.latest.portable) fallbackPayload.latest.portable.sitePath = null;
    fallbackPayload.latest.checksumsSitePath = null;
    fs.writeFileSync(FALLBACK_JSON_PATH, `${JSON.stringify(fallbackPayload, null, 2)}\n`, "utf8");
    console.log(`[sync-release] Updated ${path.relative(ROOT, FALLBACK_JSON_PATH)}.`);
  }
}

main().catch((err) => {
  console.error("[sync-release] FAILED:", err instanceof Error ? err.message : err);
  process.exit(1);
});
