// 把 GitHub 发布附带的 latest.json 改写成从本站下载的版本，给启动器检查更新用。
// 签名对应的是安装包本身，和下载地址无关，所以原样保留；
// 本站没放的文件（超过 25 MiB，或不是这次部署的版本）保留 GitHub 地址。

function normalizeUrl(value) {
  return new URL(value).href;
}

/**
 * @param {unknown} manifest GitHub 发布附带的 latest.json
 * @param {string} origin 本站地址，例如 https://lumilauncher.org
 * @param {Map<string, string>} hosted GitHub 下载地址 → 本站路径，只放这次真的部署到本站的文件
 */
export function rewriteUpdateManifest(manifest, origin, hosted) {
  const base = new URL(origin);
  if (base.protocol !== "https:" || base.pathname !== "/" || base.search || base.hash) {
    throw new Error(`Update manifest origin must be a bare https origin: ${origin}`);
  }
  if (!manifest || typeof manifest !== "object" || typeof manifest.version !== "string") {
    throw new Error("latest.json has no version");
  }
  const { platforms } = manifest;
  if (!platforms || typeof platforms !== "object" || Object.keys(platforms).length === 0) {
    throw new Error("latest.json has no platforms");
  }

  const sitePaths = new Map([...hosted].map(([url, sitePath]) => [normalizeUrl(url), sitePath]));
  const out = structuredClone(manifest);
  for (const [target, entry] of Object.entries(out.platforms)) {
    if (!entry || typeof entry.url !== "string" || typeof entry.signature !== "string") {
      throw new Error(`latest.json entry ${target} is missing url or signature`);
    }
    if (!entry.signature) {
      throw new Error(`latest.json entry ${target} has an empty signature`);
    }
    const sitePath = sitePaths.get(normalizeUrl(entry.url));
    if (sitePath) {
      entry.url = new URL(sitePath, base).href;
    }
  }
  return out;
}
