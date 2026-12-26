// splash-boot.js — Instant non-blocking splash screen for StoryChat AI
(function () {
  if (document.getElementById("sc-instant-splash")) return;

  // 1. Inject lightweight CSS (no external files, zero delay)
  const style = document.createElement("style");
  style.textContent = `
    #sc-instant-splash {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: #0d0d14;
      color: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: system-ui, -apple-system, sans-serif;
      transition: opacity 0.25s ease, visibility 0.25s ease;
    }
    #sc-instant-splash.sc-hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .sc-splash-title {
      font-size: 26px;
      font-weight: 700;
      letter-spacing: 0.4px;
      margin: 0 0 10px;
      background: linear-gradient(90deg, #a78bfa, #7c3aed);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .sc-splash-sub {
      font-size: 13px;
      color: #9ca3af;
      margin: 0 0 22px;
    }
    .sc-spinner {
      width: 28px;
      height: 28px;
      border: 3px solid rgba(124, 58, 237, 0.25);
      border-top-color: #7c3aed;
      border-radius: 50%;
      animation: sc-spin 0.7s linear infinite;
    }
    @keyframes sc-spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  // 2. Render splash immediately
  const splash = document.createElement("div");
  splash.id = "sc-instant-splash";
  splash.innerHTML = `
    <div class="sc-splash-title">StoryChat AI</div>
    <div class="sc-splash-sub">Opening your stories...</div>
    <div class="sc-spinner"></div>
  `;
  document.body.prepend(splash);

  // 3. Helper to dismiss cleanly
  window.hideStoryChatSplash = function () {
    const el = document.getElementById("sc-instant-splash");
    if (!el) return;
    el.classList.add("sc-hide");
    setTimeout(() => el.remove(), 260);
  };

  // 4. Never block the user: auto-hide once page is ready OR after 1.8s max
  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(window.hideStoryChatSplash, 450);
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(window.hideStoryChatSplash, 450);
    });
  }
  setTimeout(window.hideStoryChatSplash, 1800);
})();
