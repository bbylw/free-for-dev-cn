import "./style.css";
import readmeUrl from "../README.md?url";

declare global {
  interface Window {
    $docsify?: Record<string, unknown>;
  }
}

window.$docsify = {
  name: "免费开发者服务大全",
  repo: "ripienaar/free-for-dev",
  homepage: readmeUrl,
  search: ["/"],
  auto2top: true,
  maxLevel: 3,
  subMaxLevel: 2,
  darklightTheme: {
    siteFont: "Source Sans Pro, Helvetica Neue",
    defaultTheme: "light",
    codeFontFamily: "Roboto Mono, Monaco, courier, monospace",
    bodyFontSize: "15px",
  },
};

const scripts = [
  "https://cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js",
  "https://cdn.jsdelivr.net/npm/docsify/lib/plugins/search.min.js",
  "https://cdn.jsdelivr.net/npm/docsify-darklight-theme@latest/dist/index.min.js",
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

async function start(): Promise<void> {
  for (const src of scripts) {
    await loadScript(src);
  }
}

void start();
