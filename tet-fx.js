/**
 * Hiệu ứng Tết Đinh Mùi 2027 & Bling-Bling 60fps HiDPI – Ngành Luật (TP. Hồ Chí Minh)
 * - Tắt nhanh để xem giao diện Law xanh ngọc gốc: thêm `?fx=off` vào URL
 * - Bật cưỡng bức: thêm `?fx=on` vào URL
 * - Tôn trọng đầy đủ `prefers-reduced-motion: reduce`
 */
(function () {
  "use strict";

  if (window.__fx) return;
  window.__fx = 1;

  const CFG = window.PORTAL_CONFIG || {};
  const queryFx = (location.search.match(/[?&]fx=(\w+)/) || [])[1];
  if (queryFx === "off") return;

  const now = new Date();
  const alwaysShow = CFG.alwaysShowTet !== false;
  if (!queryFx && !alwaysShow && now > new Date(2027, 1, 28, 23, 59, 59)) {
    return;
  }

  document.documentElement.classList.add("fx-tet");
  const reduceMotion =
    typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = "#9f1239";

  /* ==================== HOA VĂN SVG (MAI / ĐÀO / TIỀN XU) ==================== */
  function flower(x, y, r, color) {
    let s = '<g transform="translate(' + x + " " + y + ')">';
    for (let k = 0; k < 5; k++) {
      const a = (k * 72 * Math.PI) / 180;
      s +=
        '<circle cx="' +
        (Math.sin(a) * r * 0.62).toFixed(1) +
        '" cy="' +
        (-Math.cos(a) * r * 0.62).toFixed(1) +
        '" r="' +
        (r * 0.5).toFixed(1) +
        '" fill="' +
        color +
        '"/>';
    }
    return s + '<circle r="' + (r * 0.28).toFixed(1) + '" fill="#b45309"/></g>';
  }

  function branch(flip) {
    // Tăng sắc mai vàng phương Nam xen hoa đào hồng phấn
    const blossoms = [
      [150, 6, 8, "#ffd23f"],
      [122, 16, 6.6, "#ff9ec0"],
      [100, 38, 8.2, "#ffd23f"],
      [84, 60, 6.2, "#ff9ec0"],
      [64, 44, 7.2, "#fbbf24"],
      [40, 70, 8, "#ffd23f"],
      [24, 92, 6.5, "#ff9ec0"],
      [108, 64, 5.2, "#ffd23f"],
      [58, 78, 5.2, "#ff7aa8"]
    ];
    let s =
      '<svg viewBox="0 0 160 104" xmlns="http://www.w3.org/2000/svg" style="' +
      (flip ? "transform:scaleX(-1)" : "") +
      '"><g fill="none" stroke="#7a4a24" stroke-linecap="round">' +
      '<path d="M158 3C122 9 86 22 52 54S14 92 8 100" stroke-width="3.4"/>' +
      '<path d="M118 14C112 30 104 40 98 48M72 36C66 52 62 64 54 76M96 40C100 54 96 62 90 68" stroke-width="2.2"/></g>';
    blossoms.forEach((p) => {
      s += flower(p[0], p[1], p[2], p[3]);
    });
    return s + "</svg>";
  }

  const tileSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110">' +
    flower(22, 24, 6, "#f59e0b").replace(/<g /, '<g opacity=".22" ') +
    '<g opacity=".16"><circle cx="78" cy="70" r="8" fill="none" stroke="#d97706" stroke-width="1.6"/>' +
    '<rect x="75" y="67" width="6" height="6" fill="none" stroke="#d97706" stroke-width="1.2"/></g>' +
    '<g opacity=".2">' +
    flower(86, 20, 3.6, "#fbbf24") +
    "</g>" +
    '<g opacity=".18">' +
    flower(30, 88, 3.6, "#f472b6") +
    "</g></svg>";
  const TILE = 'url("data:image/svg+xml,' + encodeURIComponent(tileSvg) + '")';

  /* ==================== CSS LỚP PHỦ TẾT & BLING-BLING ==================== */
  const css =
    ".fx-c{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}" +
    ".fx-g{position:absolute;top:0;left:0;width:100%;height:56px;pointer-events:none;z-index:45;overflow:hidden}" +
    ".fx-g svg{position:absolute;inset:0;width:100%;height:100%}" +
    ".fx-b{position:absolute;width:9px;height:13px;border-radius:50% 50% 45% 45%;transform:translate(-50%,0);animation:fxt 1.8s ease-in-out infinite;box-shadow:0 0 8px 1.5px currentColor;will-change:opacity}" +
    '.fx-b:before{content:"";position:absolute;left:50%;top:-4px;width:5px;height:5px;background:#5b2a1a;transform:translateX(-50%);border-radius:1px}' +
    "@keyframes fxt{0%,100%{opacity:1}50%{opacity:.38}}" +
    ".fx-h{position:absolute;top:14px;z-index:46;pointer-events:none;transform-origin:50% 0;animation:fxs 4.2s ease-in-out infinite alternate}" +
    "@keyframes fxs{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}" +
    ".fx-h i{display:block;width:2px;height:34px;margin:0 auto;background:linear-gradient(#caa24a,#8a6a1f)}" +
    ".fx-ln{width:50px;height:40px;margin:-2px auto 0;position:relative;border-radius:46% 46% 44% 44%;background:radial-gradient(ellipse at 50% 35%,#ff5a4a,#d4141c 60%,#8f0a10);box-shadow:0 8px 22px rgba(212,20,28,.55),0 0 14px rgba(255,215,100,.35),inset 0 0 12px rgba(255,200,120,.48);display:grid;place-items:center;color:#ffd96a;font:700 19px/1 serif;text-shadow:0 0 6px rgba(255,230,130,.6)}" +
    '.fx-ln:before,.fx-ln:after{content:"";position:absolute;left:50%;width:22px;height:5px;background:linear-gradient(#f5d77a,#b8892b);transform:translateX(-50%);border-radius:2px}' +
    ".fx-ln:before{top:-3px}.fx-ln:after{bottom:-3px}" +
    ".fx-ln~u{display:block;width:2px;height:20px;margin:3px auto 0;background:#f5d77a;position:relative;text-decoration:none}" +
    '.fx-ln~u:after{content:"";position:absolute;left:-4px;right:-4px;bottom:-5px;height:8px;border-radius:0 0 5px 5px;background:repeating-linear-gradient(90deg,#f5d77a 0 2px,transparent 2px 4px)}' +
    ".fx-w{text-align:center;position:relative;z-index:2}" +
    ".fx-bn{display:inline-block;margin:6px auto 0;padding:8px 20px;border-radius:999px;font-weight:800;font-size:14.5px;letter-spacing:.02em;color:#7a1010;border:1px solid rgba(255,244,190,.95);position:relative;overflow:hidden;background:linear-gradient(120deg,#ffe694,#ffc247 50%,#ffe694);box-shadow:0 6px 20px rgba(0,0,0,.22),0 0 16px rgba(255,214,102,.38)}" +
    '.fx-bn:after{content:"";position:absolute;top:0;left:-60%;width:42%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.82),transparent);transform:skewX(-20deg);animation:fxsh 3s ease-in-out infinite;will-change:transform}' +
    "@keyframes fxsh{0%{transform:translateX(0) skewX(-20deg)}60%,100%{transform:translateX(480%) skewX(-20deg)}}" +
    ".fx-cd{display:block;margin-top:8px;font-size:13px;font-weight:700;color:#fff3c4;text-shadow:0 1px 3px rgba(0,0,0,.38)}" +
    ".fx-s{position:absolute;pointer-events:none;color:#fff5b8;animation:fxtw 2.6s ease-in-out infinite;text-shadow:0 0 10px #ffe678,0 0 18px rgba(255,210,63,.7)}" +
    "@keyframes fxtw{0%,100%{opacity:.08;transform:scale(.42) rotate(0)}50%{opacity:1;transform:scale(1.08) rotate(25deg)}}" +
    /* Linh vật chú dê Đinh Mùi */
    ".fx-goat{display:block;width:104px;height:89px;margin:2px auto -2px;overflow:visible;filter:drop-shadow(0 6px 12px rgba(90,10,15,.26))}" +
    ".fx-goat .hop{transform-origin:70px 118px;transform-box:view-box;animation:fxhop 1.7s ease-in-out infinite}" +
    "@keyframes fxhop{0%,100%{transform:translateY(0) scale(1.04,.96)}35%,60%{transform:translateY(-14px) scale(.97,1.04)}85%{transform:translateY(0) scale(1.05,.95)}}" +
    ".fx-goat .sh{transform-origin:70px 118px;animation:fxsha 1.7s ease-in-out infinite}" +
    "@keyframes fxsha{0%,100%{transform:scale(1);opacity:.28}35%,60%{transform:scale(.72);opacity:.16}}" +
    ".fx-goat .eL{transform-box:fill-box;transform-origin:100% 50%;animation:fxear 1.7s ease-in-out infinite}" +
    ".fx-goat .eR{transform-box:fill-box;transform-origin:0 50%;animation:fxear2 1.7s ease-in-out infinite}" +
    "@keyframes fxear{0%,100%{transform:rotate(0)}40%,60%{transform:rotate(-22deg)}}" +
    "@keyframes fxear2{0%,100%{transform:rotate(0)}40%,60%{transform:rotate(22deg)}}" +
    ".fx-goat .ey{transform-box:fill-box;transform-origin:50% 50%;animation:fxbl 4s infinite}" +
    "@keyframes fxbl{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}" +
    /* Cành hoa góc khung & chân trang */
    ".fx-br{position:absolute;top:-1px;right:8px;width:112px;height:73px;pointer-events:none;z-index:6;transform-origin:100% 0;animation:fxsw 5s ease-in-out infinite alternate}" +
    "@keyframes fxsw{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}" +
    ".fx-br svg{width:100%;height:100%;display:block}" +
    ".fx-ft{position:relative;z-index:2;text-align:center;padding:4px 12px 38px;display:flex;align-items:flex-end;justify-content:center;gap:10px}" +
    ".fx-ft .br{width:120px;height:78px;flex:0 0 auto}.fx-ft .br svg{width:100%;height:100%;display:block}" +
    ".fx-ft b{display:block;font-size:15px;color:#b91c1c;letter-spacing:.03em}" +
    ".fx-ft small{display:block;margin-top:3px;color:#a16207;font-weight:600}" +
    "@media(max-width:520px){.fx-ln{width:40px;height:32px;font-size:15px}.fx-h i{height:26px}.fx-bn{font-size:12.2px;padding:7px 12px;white-space:nowrap;max-width:100%}.fx-goat{width:84px;height:72px}.fx-br{width:62px;height:40px;right:4px}.fx-ft .br{width:78px;height:51px}}" +
    /* Chuyển đổi bảng màu lễ hội Tết */
    "html.fx-tet .hero{background:linear-gradient(120deg,#9f1239,#dc2626 46%,#f59e0b)!important;background-size:200% 200%}" +
    "html.fx-tet .hero .logo{box-shadow:0 8px 22px rgba(120,10,20,.36),0 0 16px rgba(255,218,120,.26);border-color:rgba(255,238,180,.58)}" +
    "@media(prefers-color-scheme:light){" +
    "html.fx-tet body{background:radial-gradient(circle at 12% 8%,rgba(251,191,36,.24),transparent 42%),radial-gradient(circle at 92% 78%,rgba(244,63,94,.14),transparent 46%),#fff6ea!important}" +
    "html.fx-tet .panel{background-color:#fffdf8;background-image:" +
    TILE +
    ";border-color:#f3e3c8}" +
    "html.fx-tet .it{background-color:#ffffff;background-image:linear-gradient(90deg,rgba(251,191,36,.19),rgba(255,255,255,0) 34%);border-color:#efe3cf}" +
    "html.fx-tet .bar{background:color-mix(in srgb,#fffdf8 90%,transparent);border-bottom-color:#f0e2cc}" +
    "}" +
    "@media(prefers-color-scheme:dark){" +
    "html.fx-tet .fx-ft b{color:#fca5a5}html.fx-tet .fx-ft small{color:#fcd34d}" +
    "html.fx-tet .panel{box-shadow:0 1px 2px rgba(0,0,0,.35),0 14px 36px rgba(0,0,0,.46),0 0 0 1px rgba(251,191,36,.12)}" +
    "}" +
    "@media(prefers-reduced-motion:reduce){.fx-h,.fx-b,.fx-bn,.fx-bn:after,.fx-s,.fx-br,.fx-goat *{animation:none!important}.fx-s{opacity:.8}}";

  const styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  /* ==================== 1. DÂY ĐÈN NHẤP NHÁY (.fx-g) ==================== */
  const BULB_COLORS = ["#ff3b3b", "#ffd23f", "#ff8a3d", "#ff7ac8", "#fff0a0"];
  const garlandEl = document.createElement("div");
  garlandEl.className = "fx-g";
  garlandEl.setAttribute("aria-hidden", "true");
  document.body.appendChild(garlandEl);

  function renderGarland() {
    const W = document.documentElement.clientWidth || window.innerWidth;
    const seg = W < 520 ? 90 : 130;
    const sag = W < 520 ? 16 : 24;
    const n = Math.ceil(W / seg);
    let d = "M0,0";
    let bulbsHtml = "";

    for (let i = 0; i < n; i++) {
      const x0 = i * seg;
      const x1 = x0 + seg;
      const cx = x0 + seg / 2;
      d += " Q" + cx + "," + sag * 2 + " " + x1 + ",0";

      [0.14, 0.38, 0.62, 0.86].forEach((t, k) => {
        const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const y = 2 * (1 - t) * t * sag * 2;
        const color = BULB_COLORS[(i * 4 + k) % BULB_COLORS.length];
        bulbsHtml +=
          '<i class="fx-b" style="left:' +
          x.toFixed(1) +
          "px;top:" +
          (y + 1).toFixed(1) +
          "px;color:" +
          color +
          ";background:" +
          color +
          ";animation-delay:" +
          (((i * 4 + k) % 5) * 0.36).toFixed(2) +
          's"></i>';
      });
    }

    garlandEl.innerHTML =
      '<svg preserveAspectRatio="none"><path d="' +
      d +
      '" fill="none" stroke="#5b2a1a" stroke-width="1.6"/></svg>' +
      bulbsHtml;
  }

  renderGarland();
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderGarland, 140);
  });

  /* ==================== 2. HAI LỒNG ĐÈN ĐỎ (.fx-h) ==================== */
  function createLantern(side, charText, delay) {
    const el = document.createElement("div");
    el.className = "fx-h";
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = side + ":10px;animation-delay:" + delay;
    el.innerHTML = '<i></i><div class="fx-ln">' + charText + "</div><u></u>";
    document.body.appendChild(el);
  }

  createLantern("left", "春", "-1.4s");
  createLantern("right", "福", "0s");

  /* ==================== 3. LINH VẬT CHÚ DÊ, BANNER & ĐẾM NGƯỢC ==================== */
  const goatSvg =
    '<svg class="fx-goat" viewBox="0 0 140 122" xmlns="http://www.w3.org/2000/svg" aria-label="Năm Đinh Mùi - con Dê">' +
    '<ellipse class="sh" cx="70" cy="118" rx="34" ry="4.5" fill="#3a0a0a"/>' +
    '<g class="hop">' +
    '<rect x="49" y="106" width="12" height="12" rx="3" fill="#5b3a29"/>' +
    '<rect x="79" y="106" width="12" height="12" rx="3" fill="#5b3a29"/>' +
    '<ellipse cx="70" cy="92" rx="34" ry="23" fill="#fffaf0" stroke="#e8d9bd" stroke-width="1.5"/>' +
    '<path d="M45 28C34 12 26 12 22 22C27 20 34 25 42 36Z" fill="#e7b44c" stroke="#b7852c" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<path d="M95 28C106 12 114 12 118 22C113 20 106 25 98 36Z" fill="#e7b44c" stroke="#b7852c" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<g class="eL"><ellipse cx="33" cy="50" rx="15" ry="8" transform="rotate(-22 33 50)" fill="#fffaf0" stroke="#e8d9bd" stroke-width="1.5"/><ellipse cx="34" cy="50" rx="9" ry="4.5" transform="rotate(-22 34 50)" fill="#ffc2d1"/></g>' +
    '<g class="eR"><ellipse cx="107" cy="50" rx="15" ry="8" transform="rotate(22 107 50)" fill="#fffaf0" stroke="#e8d9bd" stroke-width="1.5"/><ellipse cx="106" cy="50" rx="9" ry="4.5" transform="rotate(22 106 50)" fill="#ffc2d1"/></g>' +
    '<ellipse cx="70" cy="50" rx="34" ry="30" fill="#fffaf0" stroke="#e8d9bd" stroke-width="1.5"/>' +
    '<ellipse cx="70" cy="63" rx="19" ry="13" fill="#fff0d8"/>' +
    '<path d="M65 76Q70 92 75 76Z" fill="#fff0d8" stroke="#e8d9bd" stroke-width="1.2"/>' +
    '<circle cx="49" cy="58" r="5.5" fill="#ffb3c1" opacity=".75"/>' +
    '<circle cx="91" cy="58" r="5.5" fill="#ffb3c1" opacity=".75"/>' +
    '<g class="ey"><circle cx="56" cy="46" r="4.6" fill="#1f2937"/><circle cx="57.5" cy="44.4" r="1.5" fill="#fff"/></g>' +
    '<g class="ey"><circle cx="84" cy="46" r="4.6" fill="#1f2937"/><circle cx="85.5" cy="44.4" r="1.5" fill="#fff"/></g>' +
    '<ellipse cx="70" cy="58" rx="5.2" ry="3.6" fill="#f08fa0"/>' +
    '<path d="M63.5 67Q70 73 76.5 67" fill="none" stroke="#b45309" stroke-width="1.9" stroke-linecap="round"/>' +
    flower(60, 24, 6.5, "#ffd23f") +
    flower(80, 25, 5, "#ff9ec0") +
    '<path d="M43 73Q70 88 97 73L99 82Q70 98 41 82Z" fill="#dc2626"/>' +
    '<circle cx="52" cy="80" r="1.7" fill="#ffd96a"/>' +
    '<circle cx="70" cy="86" r="1.7" fill="#ffd96a"/>' +
    '<circle cx="88" cy="80" r="1.7" fill="#ffd96a"/>' +
    '<path d="M88 84L97 104L85 100Z" fill="#b91c1c"/>' +
    '<rect x="56" y="94" width="28" height="21" rx="3" fill="#dc2626" stroke="#f5c451" stroke-width="1.2"/>' +
    '<path d="M56 97Q70 105 84 97" fill="none" stroke="#f5c451" stroke-width="1.4"/>' +
    '<text x="70" y="111" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffd96a" font-family="Arial,sans-serif">2027</text>' +
    '<circle cx="55" cy="103" r="4" fill="#fffaf0" stroke="#e8d9bd" stroke-width="1.2"/>' +
    '<circle cx="85" cy="103" r="4" fill="#fffaf0" stroke="#e8d9bd" stroke-width="1.2"/>' +
    "</g></svg>";

  function parseTetDate(iso) {
    const parts = String(iso || "2027-02-06").split("-").map(Number);
    if (parts.length === 3 && !parts.some(isNaN)) {
      return new Date(parts[0], parts[1] - 1, parts[2]);
    }
    return new Date(2027, 1, 6);
  }

  const hero = document.querySelector(".hero");
  const h1 = hero && hero.querySelector("h1");
  if (h1) {
    const tetDate = parseTetDate(CFG.tetDateISO);
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.ceil((tetDate - todayMidnight) / 86400000);
    const countdownHtml =
      diffDays > 0
        ? "Còn <b>" + diffDays + "</b> ngày nữa đến Tết Đinh Mùi (mùng 1 – 06/02/2027)"
        : diffDays === 0
          ? "Hôm nay là mùng 1 Tết – Chúc mừng năm mới!"
          : "Chúc cả nhà năm mới vạn sự như ý!";

    const wrap = document.createElement("div");
    wrap.className = "fx-w";
    wrap.innerHTML =
      goatSvg +
      '<span class="fx-bn">🏮 Chúc mừng năm mới 2027 · Xuân Đinh Mùi 🌸</span>' +
      '<span class="fx-cd">' +
      countdownHtml +
      "</span>";
    h1.insertAdjacentElement("afterend", wrap);

    // 18 ngôi sao vàng lấp lánh phân bố hài hòa quanh rìa hero (không che chữ tiêu đề)
    const starCoords = [
      [6, 16, 15], [14, 32, 12], [9, 62, 18], [18, 76, 13], [26, 20, 11],
      [31, 48, 16], [23, 86, 14], [5, 84, 12], [38, 14, 13],
      [62, 14, 14], [74, 20, 12], [69, 50, 17], [77, 78, 13], [86, 30, 15],
      [92, 18, 12], [90, 62, 19], [83, 86, 14], [95, 82, 12]
    ];
    starCoords.forEach((pt, idx) => {
      const sp = document.createElement("span");
      sp.className = "fx-s";
      sp.setAttribute("aria-hidden", "true");
      sp.textContent = idx % 3 ? "✦" : "✧";
      sp.style.cssText =
        "left:" +
        pt[0] +
        "%;top:" +
        pt[1] +
        "%;font-size:" +
        pt[2] +
        "px;animation-delay:" +
        ((idx * 0.27) % 2.6).toFixed(2) +
        "s;animation-duration:" +
        (2.1 + (idx % 5) * 0.38).toFixed(2) +
        "s";
      hero.appendChild(sp);
    });
  }

  /* ==================== 4. CÀNH MAI/ĐÀO KHUNG TRẮNG & CHÂN TRANG ==================== */
  const panel = document.querySelector(".panel");
  if (panel) {
    const brEl = document.createElement("div");
    brEl.className = "fx-br";
    brEl.setAttribute("aria-hidden", "true");
    brEl.innerHTML = branch(false);
    panel.insertBefore(brEl, panel.firstChild);

    const footerEl = document.createElement("footer");
    footerEl.className = "fx-ft";
    footerEl.innerHTML =
      '<div class="br" aria-hidden="true">' +
      branch(false) +
      "</div>" +
      "<div><b>🏮 Vạn sự như ý · An khang thịnh vượng 🏮</b>" +
      "<small>Chúc các bạn thi tốt, năm mới đỗ đạt</small></div>" +
      '<div class="br" aria-hidden="true">' +
      branch(true) +
      "</div>";
    (panel.closest(".wrap") || panel).insertAdjacentElement("afterend", footerEl);
  }

  /* ==================== 5. CANVAS 60FPS HiDPI: MAI VÀNG, ĐÀO, TIỀN XU & BLING-BLING ==================== */
  if (reduceMotion) return;

  const canvas = document.createElement("canvas");
  canvas.className = "fx-c";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let W = 0;
  let H = 0;
  let dpr = 1;

  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Hạt rơi nền: hoa mai vàng (chủ đạo HCM), hoa đào hồng, đồng tiền vàng xoay 3D
  const FALL_COUNT = Math.max(14, Math.min(26, Math.round(window.innerWidth / 44)));
  const GLITTER_COUNT = Math.max(12, Math.min(22, Math.round(window.innerWidth / 58)));
  const falling = [];
  const glitters = [];
  const bursts = [];

  function makeFalling(fromTop) {
    const isCoin = Math.random() < 0.22;
    const r = isCoin ? 4.8 + Math.random() * 2.5 : 4.6 + Math.random() * 4.4;
    // Ưu tiên sắc mai vàng rực rỡ cho TP.HCM (~64% mai vàng, ~36% đào hồng)
    const blossomColor =
      Math.random() < 0.64
        ? Math.random() < 0.5
          ? "#ffd23f"
          : "#fbbf24"
        : "#ff8fb5";
    return {
      coin: isCoin,
      r,
      x: Math.random() * Math.max(W, 320),
      y: fromTop ? -14 - Math.random() * H * 0.28 : Math.random() * Math.max(H, 600),
      vy: 0.44 + Math.random() * 0.68,
      ph: Math.random() * Math.PI * 2,
      sw: 0.42 + Math.random() * 0.88,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.028,
      c: blossomColor,
      a: 0.84
    };
  }

  function makeGlitter() {
    return {
      x: Math.random() * Math.max(W, 320),
      y: Math.random() * Math.max(H, 600),
      r: 2.2 + Math.random() * 3.4,
      vy: -0.12 - Math.random() * 0.22,
      vx: (Math.random() - 0.5) * 0.2,
      tw: Math.random() * Math.PI * 2,
      vtw: 0.035 + Math.random() * 0.045,
      rot: Math.random() * Math.PI,
      gold: Math.random() < 0.78
    };
  }

  for (let i = 0; i < FALL_COUNT; i++) falling.push(makeFalling(false));
  for (let i = 0; i < GLITTER_COUNT; i++) glitters.push(makeGlitter());

  // Tương tác bling-bling: bắn tia sao vàng khi chuyển tab hoặc bấm/hover "Vào nhóm"
  window.addEventListener("portal:sparkle", (ev) => {
    const detail = (ev && ev.detail) || {};
    const x = typeof detail.x === "number" ? detail.x : W / 2;
    const y = typeof detail.y === "number" ? detail.y : H / 3;
    const count = Math.min(24, Math.max(4, detail.count || 12));

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 1.4 + Math.random() * 3.2;
      const palette = ["#ffd700", "#ffe680", "#ffb703", "#fff6cc", "#ff7aa8"];
      bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        r: 3 + Math.random() * 4.2,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.14,
        life: 1,
        decay: 0.02 + Math.random() * 0.016,
        color: palette[i % palette.length]
      });
    }
  });

  function drawStar4(x, y, r, rot, color, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const inner = r * 0.26;
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : inner;
      const ang = (i * Math.PI) / 4;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    ctx.globalAlpha = p.a;
    for (let k = 0; k < 5; k++) {
      ctx.rotate(1.256637);
      ctx.beginPath();
      ctx.ellipse(0, -p.r * 0.55, p.r * 0.42, p.r * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.arc(0, 0, p.r * 0.17, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCoin(p) {
    const flipScale = Math.cos(p.rot);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(flipScale, 1);
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#f5c542";
    ctx.strokeStyle = "#b8862b";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ánh kim lóe nhẹ khi đồng tiền xoay nghiêng đón sáng
    const glint = Math.max(0, 1 - Math.abs(Math.abs(flipScale) - 0.72) * 4.5);
    if (glint > 0.05) {
      ctx.fillStyle = "rgba(255,255,255," + (glint * 0.55).toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(-p.r * 0.22, -p.r * 0.22, p.r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#fff3b0";
    ctx.fillRect(-p.r * 0.28, -p.r * 0.28, p.r * 0.56, p.r * 0.56);
    ctx.strokeRect(-p.r * 0.28, -p.r * 0.28, p.r * 0.56, p.r * 0.56);
    ctx.restore();
  }

  let lastTime = 0;
  function tick(ts) {
    requestAnimationFrame(tick);
    if (document.hidden) {
      lastTime = ts;
      return;
    }
    if (!lastTime) lastTime = ts;
    const dt = Math.min((ts - lastTime) / 16.667, 2.4);
    lastTime = ts;

    ctx.clearRect(0, 0, W, H);

    // 1. Vẽ bụi ánh kim lấp lánh (bokeh star glints)
    for (let i = 0; i < glitters.length; i++) {
      const g = glitters[i];
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      g.tw += g.vtw * dt;
      g.rot += 0.008 * dt;

      if (g.y < -12) g.y = H + 10;
      if (g.x < -12) g.x = W + 10;
      if (g.x > W + 12) g.x = -10;

      const pulse = Math.pow(Math.max(0, Math.sin(g.tw)), 2.2);
      drawStar4(
        g.x,
        g.y,
        g.r * (0.7 + pulse * 0.55),
        g.rot,
        g.gold ? "#ffd859" : "#fff8dc",
        pulse * 0.72
      );
    }

    // 2. Vẽ hoa mai, hoa đào và đồng tiền vàng rơi mượt 60fps
    for (let i = 0; i < falling.length; i++) {
      const p = falling[i];
      p.y += p.vy * dt;
      p.ph += 0.018 * dt;
      p.x += Math.sin(p.ph) * p.sw * dt;
      p.rot += p.vr * dt * (p.coin ? 3.8 : 1);

      if (p.y > H + 16 || p.x < -24 || p.x > W + 24) {
        falling[i] = makeFalling(true);
        continue;
      }
      if (p.coin) drawCoin(p);
      else drawPetal(p);
    }

    // 3. Vẽ tia sáng tương tác (sparkle bursts)
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vx *= Math.pow(0.95, dt);
      b.vy = b.vy * Math.pow(0.95, dt) + 0.055 * dt;
      b.rot += b.vrot * dt;
      b.life -= b.decay * dt;

      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      drawStar4(b.x, b.y, b.r * (0.55 + b.life * 0.6), b.rot, b.color, b.life);
    }
  }

  requestAnimationFrame(tick);
})();
