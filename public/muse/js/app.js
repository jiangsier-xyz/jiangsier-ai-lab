/**
 * Meta Muse vs OpenClaw & Hermes Agent Interactive Report Script
 * Includes:
 * 1. Interactive Meta Muse Workstation Simulator
 * 2. Chart.js Ecosystem Bar Chart
 * 3. Scroll-Spy Navigation
 * 4. Pure Client-Side POSIX USTAR (.tar) Archive Builder & Downloader
 */

document.addEventListener("DOMContentLoaded", () => {
  initWorkstationInteractions();
  initEcosystemChart();
  initScrollSpy();
  initTarDownloadButtons();
});

/* ==================== 1. Workstation Interactive Replica ==================== */
function initWorkstationInteractions() {
  const inspTabs = document.querySelectorAll(".insp-tab");
  const sideNavBtns = document.querySelectorAll(".side-nav-btn");
  const panels = {
    browser: document.getElementById("panel-browser"),
    goals: document.getElementById("panel-goals"),
    activity: document.getElementById("panel-activity")
  };

  function switchInspectorTab(tabKey) {
    Object.keys(panels).forEach((key) => {
      if (panels[key]) {
        panels[key].classList.toggle("hidden", key !== tabKey);
      }
    });
    inspTabs.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabKey);
    });
  }

  inspTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchInspectorTab(btn.getAttribute("data-tab"));
    });
  });

  sideNavBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      sideNavBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const targetTab = btn.getAttribute("data-target-tab");
      if (targetTab) switchInspectorTab(targetTab);
    });
  });

  const btnTriggerBrowser = document.getElementById("btn-trigger-browser");
  if (btnTriggerBrowser) {
    btnTriggerBrowser.addEventListener("click", () => switchInspectorTab("browser"));
  }

  // 5-Scope Grant Chips
  const scopeChips = document.querySelectorAll("#scope-selector .scope-chip");
  scopeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      scopeChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  // Sentinel Allow / Deny
  const btnAllow = document.getElementById("btn-sentinel-allow");
  const btnDeny = document.getElementById("btn-sentinel-deny");
  const feedbackEl = document.getElementById("sentinel-feedback");

  if (btnAllow && feedbackEl) {
    btnAllow.addEventListener("click", () => {
      feedbackEl.classList.remove("hidden");
      feedbackEl.style.background = "#ECFDF5";
      feedbackEl.style.color = "#059669";
      feedbackEl.style.border = "1px solid #A7F3D0";
      feedbackEl.textContent = "演示：已选择批准这次付款请求。此处仅展示审批过程，不会真实扣款。";
    });
  }

  if (btnDeny && feedbackEl) {
    btnDeny.addEventListener("click", () => {
      feedbackEl.classList.remove("hidden");
      feedbackEl.style.background = "#FFFBEB";
      feedbackEl.style.color = "#D97706";
      feedbackEl.style.border = "1px solid #FDE68A";
      feedbackEl.textContent = "演示：已选择拒绝这次付款请求。此处仅展示审批过程，不会真实扣款。";
    });
  }

  // Shopify vs Amazon 403 Scene Switch
  const btnShopify = document.getElementById("btn-shopify-scene");
  const btnAmazon = document.getElementById("btn-amazon-scene");
  const viewShopify = document.getElementById("viewport-shopify");
  const viewAmazon = document.getElementById("viewport-amazon");
  const urlText = document.getElementById("browser-url-text");

  if (btnShopify && btnAmazon) {
    btnShopify.addEventListener("click", () => {
      btnShopify.classList.add("active");
      btnAmazon.classList.remove("active");
      viewShopify.classList.remove("hidden");
      viewAmazon.classList.add("hidden");
      urlText.textContent = "https://babygeardirect.com/checkout/step-2";
    });

    btnAmazon.addEventListener("click", () => {
      btnAmazon.classList.add("active");
      btnShopify.classList.remove("active");
      viewAmazon.classList.remove("hidden");
      viewShopify.classList.add("hidden");
      urlText.textContent = "https://www.amazon.com/dp/B08XYZSTROLLER";
    });
  }

  // Takeover & 2FA
  const btnTakeover = document.getElementById("btn-takeover");
  const takeoverStatus = document.getElementById("takeover-status");
  let takenOver = false;

  if (btnTakeover && takeoverStatus) {
    btnTakeover.addEventListener("click", () => {
      takenOver = !takenOver;
      takeoverStatus.classList.toggle("hidden", !takenOver);
      if (takenOver) {
        takeoverStatus.textContent = "演示：Muse 暂停操作，由您接管浏览器；完成后可交还控制权。此处不连接真实网站。";
      }
      btnTakeover.textContent = takenOver ? "交还控制权给 Muse" : "接管浏览器";
    });
  }

  const btn2fa = document.getElementById("btn-2fa-modal");
  if (btn2fa && takeoverStatus) {
    btn2fa.addEventListener("click", () => {
      takeoverStatus.classList.remove("hidden");
      takeoverStatus.textContent = "演示：双因素认证（2FA）是登录时额外的身份验证。此处仅展示验证提示，不接收真实验证码。";
    });
  }
}

/* ==================== 2. Chart.js Ecosystem Chart ==================== */
function initEcosystemChart() {
  const canvas = document.getElementById("ecosystemChart");
  if (!canvas || typeof Chart === "undefined") return;

  if (typeof ChartDataLabels !== "undefined") {
    Chart.register(ChartDataLabels);
  }

  const ctx = canvas.getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "OpenClaw：聊天平台",
        "Muse：可连接的应用",
        "Hermes：聊天平台",
        "Hermes：运行环境"
      ],
      datasets: [
        {
          data: [50, 40, 20, 7],
          backgroundColor: ["#D97706", "#2563EB", "#0891B2", "#0891B2"],
          borderRadius: 6,
          barThickness: 22
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { right: 85 } },
      plugins: {
        legend: { display: false },
        datalabels: {
          anchor: "end",
          align: "end",
          offset: 6,
          color: "#0F172A",
          font: { weight: "700", size: 12 },
          formatter: (val, context) => {
            const badges = ["50+ 个平台", "40+ 个应用", "约 20 个平台", "7 种环境"];
            return badges[context.dataIndex];
          }
        },
        tooltip: {
          backgroundColor: "#FFFFFF",
          titleColor: "#0F172A",
          bodyColor: "#334155",
          borderColor: "#BFDBFE",
          borderWidth: 1
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 60,
          grid: { color: "#E2E8F0" },
          ticks: { color: "#64748B" }
        },
        y: {
          grid: { display: false },
          ticks: { color: "#0F172A", font: { weight: "600", size: 12 } }
        }
      }
    }
  });
}

/* ==================== 3. Scroll-Spy Navigation ==================== */
function initScrollSpy() {
  const sections = document.querySelectorAll(".report-section");
  const navLinks = document.querySelectorAll(".nav-item, .toc-link");

  window.addEventListener("scroll", () => {
    let currentId = "section-1";
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 160) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });
}

/* ==================== 4. Pure JS POSIX USTAR (.tar) Builder ==================== */
function createPosixTarArchive(files) {
  const encoder = new TextEncoder();
  const blocks = [];

  function writeString(buf, str, offset, length) {
    const bytes = encoder.encode(str);
    for (let i = 0; i < Math.min(bytes.length, length); i++) {
      buf[offset + i] = bytes[i];
    }
  }

  function writeOctal(buf, num, offset, length) {
    const oct = num.toString(8).padStart(length - 1, "0");
    writeString(buf, oct, offset, length - 1);
    buf[offset + length - 1] = 0;
  }

  files.forEach((file) => {
    const contentBytes = encoder.encode(file.content);
    const header = new Uint8Array(512);

    // File name (0..99)
    writeString(header, file.name, 0, 100);
    // File mode (100..107)
    writeOctal(header, 0o644, 100, 8);
    // UID & GID (108..123)
    writeOctal(header, 0, 108, 8);
    writeOctal(header, 0, 116, 8);
    // File size in bytes (124..135)
    writeOctal(header, contentBytes.length, 124, 12);
    // Mtime (136..147)
    writeOctal(header, Math.floor(Date.now() / 1000), 136, 12);
    // Fill checksum spaces (148..155)
    for (let i = 148; i < 156; i++) header[i] = 32;
    // Typeflag '0' normal file (156)
    header[156] = 48;
    // USTAR indicator "ustar\0" + "00" (257..264)
    writeString(header, "ustar", 257, 5);
    writeString(header, "00", 263, 2);

    // Compute header checksum
    let chksum = 0;
    for (let i = 0; i < 512; i++) chksum += header[i];
    const chkOct = chksum.toString(8).padStart(6, "0");
    writeString(header, chkOct, 148, 6);
    header[154] = 0;
    header[155] = 32;

    blocks.push(header);

    // File content padded to 512-byte boundary
    const paddedLength = Math.ceil(contentBytes.length / 512) * 512;
    const contentBlock = new Uint8Array(paddedLength);
    contentBlock.set(contentBytes);
    blocks.push(contentBlock);
  });

  // Two 512-byte zero blocks marking EOF
  blocks.push(new Uint8Array(1024));

  return new Blob(blocks, { type: "application/x-tar" });
}

async function packageAndDownloadTar() {
  let cssContent = "/* styles.css */";
  let jsContent = "// app.js";

  try {
    const cssResp = await fetch("css/styles.css");
    if (cssResp.ok) cssContent = await cssResp.text();
  } catch (e) {
    const styleEl = document.querySelector("style");
    if (styleEl) cssContent = styleEl.textContent;
  }

  try {
    const jsResp = await fetch("js/app.js");
    if (jsResp.ok) jsContent = await jsResp.text();
  } catch (e) {
    jsContent = "// Static report interactive script";
  }

  const htmlContent = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;

  const tarBlob = createPosixTarArchive([
    { name: "meta-muse-report/index.html", content: htmlContent },
    { name: "meta-muse-report/css/styles.css", content: cssContent },
    { name: "meta-muse-report/js/app.js", content: jsContent }
  ]);

  const url = URL.createObjectURL(tarBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "meta-muse-vs-openclaw-site.tar";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function initTarDownloadButtons() {
  const btnTop = document.getElementById("btn-download-tar");
  const btnFooter = document.getElementById("btn-footer-tar");
  if (btnTop) btnTop.addEventListener("click", packageAndDownloadTar);
  if (btnFooter) btnFooter.addEventListener("click", packageAndDownloadTar);
}