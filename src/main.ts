import "docsify/dist/themes/core.min.css";
import "./style.css";
import * as DocsifyAPI from "docsify";
import readmeUrl from "../README.md?url";

type Theme = "light" | "dark";

interface DocsifyHook {
  mounted: (callback: () => void) => void;
  doneEach: (callback: () => void) => void;
}

type DocsifyPlugin = (hook: DocsifyHook, vm: unknown) => void;

interface DocsifyConfig extends Record<string, unknown> {
  plugins?: DocsifyPlugin[];
}

declare global {
  interface Window {
    $docsify?: DocsifyConfig;
    Docsify?: typeof DocsifyAPI;
    marked?: typeof DocsifyAPI.marked;
  }
}

const THEME_STORAGE_KEY = "theme";

function createControls(): void {
  const controls = document.createElement("div");
  controls.className = "site-controls";
  controls.innerHTML = `
    <button type="button" class="control-button theme-toggle" aria-label="切换主题" title="切换主题">
      <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"></path>
      </svg>
      <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
      </svg>
    </button>
    <button type="button" class="control-button back-to-top" aria-label="返回顶部" title="返回顶部">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7"></path>
      </svg>
    </button>
  `;
  document.body.appendChild(controls);

  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");
  const progressBar = document.createElement("span");
  progress.appendChild(progressBar);
  document.body.appendChild(progress);

  getDocsifyThemeButton()?.addEventListener("click", () => {
    const nextTheme: Theme = getCurrentTheme() === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Storage can be unavailable in private mode; the theme still applies.
    }
  });

  const backToTop = controls.querySelector<HTMLButtonElement>(".back-to-top");
  backToTop?.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  let ticking = false;
  const updateScrollState = () => {
    const scrollTop = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progressRatio = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;
    progressBar.style.transform = `scaleX(${progressRatio})`;
    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 600);
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollState);
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", updateScrollState, { passive: true });
  updateScrollState();

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", (event) => {
    if (!getStoredTheme()) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });

  applyTheme(getCurrentTheme());
}

function getDocsifyThemeButton(): HTMLButtonElement | null {
  return document.querySelector<HTMLButtonElement>(".theme-toggle");
}

function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function getCurrentTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  if (theme === "light" || theme === "dark") {
    return theme;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0b1220" : "#0f766e");

  const button = getDocsifyThemeButton();
  if (button) {
    const label = theme === "dark" ? "切换到浅色模式" : "切换到深色模式";
    button.setAttribute("aria-label", label);
    button.title = label;
  }
}

function localizeSearchUi(): void {
  const searchInput = document.querySelector<HTMLInputElement>(".search input[type='search']");
  if (searchInput && !searchInput.hasAttribute("aria-label")) {
    searchInput.setAttribute("aria-label", "搜索服务或分类");
  }

  const clearButton = document.querySelector<HTMLButtonElement>(".search .clear-button");
  if (clearButton) {
    clearButton.setAttribute("aria-label", "清除搜索");
    clearButton.title = "清除搜索";
  }

  const status = document.querySelector<HTMLElement>(".search .results-status");
  if (status && status.dataset.localized !== "true") {
    status.dataset.localized = "true";
    const observer = new MutationObserver(() => {
      const text = status.textContent ?? "";
      const match = /^Found (\d+) results?$/.exec(text);
      if (match) {
        status.textContent = `找到 ${match[1]} 个结果`;
      }
    });
    observer.observe(status, { childList: true, characterData: true, subtree: true });
  }
}

function enhanceRenderedContent(): void {
  const headings = document.querySelectorAll<HTMLElement>(
    ".markdown-section h1, .markdown-section h2",
  );
  headings.forEach((heading) => {
    if (heading.textContent?.trim() !== "目录") {
      return;
    }
    heading.classList.add("toc-heading");
    const list = heading.nextElementSibling;
    if (list instanceof HTMLUListElement) {
      list.classList.add("toc-list");
    }
  });

  document.querySelectorAll<HTMLParagraphElement>(".markdown-section p").forEach((paragraph) => {
    if (paragraph.textContent?.trim() === "⬆️ 返回顶部") {
      paragraph.classList.add("page-back-to-top");
    }
  });

  document
    .querySelectorAll<HTMLAnchorElement>('.markdown-section a[href^="http"]')
    .forEach((link) => {
      link.rel = "noopener noreferrer";
    });
}

function enhancePlugin(hook: DocsifyHook): void {
  hook.mounted(() => {
    window.requestAnimationFrame(localizeSearchUi);
  });
  hook.doneEach(() => {
    window.requestAnimationFrame(() => {
      enhanceRenderedContent();
      localizeSearchUi();
    });
  });
}

window.$docsify = {
  name: "免费开发者服务大全",
  repo: "ripienaar/free-for-dev",
  homepage: readmeUrl,
  auto2top: true,
  maxLevel: 3,
  subMaxLevel: 2,
  skipLink: "跳到主要内容",
  search: {
    paths: ["/"],
    placeholder: "搜索服务或分类…",
    noData: "没有找到相关服务",
    depth: 3,
    maxAge: 3600000,
    resultSource: "page",
    insertAfter: ".app-name",
  },
  plugins: [enhancePlugin],
};

async function start(): Promise<void> {
  window.Docsify = DocsifyAPI;
  window.marked = DocsifyAPI.marked;
  await import("docsify/dist/plugins/search.min.js");
  createControls();
  new DocsifyAPI.Docsify();
}

void start();
