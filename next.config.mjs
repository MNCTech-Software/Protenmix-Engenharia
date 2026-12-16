const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const repoName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] || "Protenmix-Engenharia";

// Em GitHub Actions (GitHub Pages em subcaminho), aplica "/<repositorio>" automaticamente.
// Localmente (npm run dev / npm run build) mantém a raiz "".
// Pode ser sobrescrito explicitamente via NEXT_PUBLIC_BASE_PATH (ex.: "" para domínio próprio).
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined
    ? process.env.NEXT_PUBLIC_BASE_PATH
    : isGitHubActions
      ? `/${repoName}`
      : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  ...(basePath ? { basePath, assetPrefix: `${basePath}/` } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
