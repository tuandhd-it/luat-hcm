/**
 * Logic nghiệp vụ tra cứu lịch thi & nhóm Zalo – Ngành Luật (TP. Hồ Chí Minh)
 * Kế thừa 100% luồng nghiệp vụ từ trang gốc và sửa các lỗi chuẩn hóa tiếng Việt / từ viết tắt.
 */
(function () {
  "use strict";

  const CFG = (typeof window !== "undefined" && window.PORTAL_CONFIG) || {};
  const AB = (typeof window !== "undefined" && window.ABBREVIATIONS) || {};
  const SH = (typeof window !== "undefined" && window.SHARED_PREFIXES) || [
    "cnxh",
    "khoa hoc du lieu",
    "kinh te vi mo",
    "ktct",
    "lich su dang",
    "toan cho",
    "triet hoc",
    "tu tuong"
  ];

  /**
   * Bản vá #2: Chuẩn hóa chuỗi tiếng Việt không dấu, gọi .toLowerCase() TRƯỚC .replace(/đ/g, "d")
   * để chữ "Đ" viết hoa (Đảng, Đất đai, Đầu tư...) được chuyển thành "d" chính xác.
   */
  function nz(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/đ/g, "d")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getExpansions(key, abbrMap) {
    const map = abbrMap || AB;
    const val = map[key];
    if (!val) return [];
    return Array.isArray(val) ? val : [String(val)];
  }

  /**
   * Bản vá #3: Khớp từ khóa tìm kiếm hai chiều (mở rộng từ viết tắt trên cả tên môn lẫn từ khóa nhập)
   * đồng thời hỗ trợ tra cứu theo Mã học phần (vd: TXLUKD1173, LUKD09) mà không gây nhiễu số thứ tự môn (1, 2).
   */
  function hit(subjectName, courseCode, query, abbrMap) {
    const k = nz(query);
    if (!k) return true;

    const map = abbrMap || AB;
    const n = nz(subjectName);
    const c = nz(courseCode);

    const expandedFromSubject = n
      .split(/[^a-z0-9]+/)
      .flatMap((w) => getExpansions(w, map))
      .map(nz)
      .join(" ");

    const haystack = (n + " " + expandedFromSubject).trim();

    return k.split(/\s+/).every((token) => {
      if (!token) return true;
      if (haystack.includes(token)) return true;
      if (c && (c.startsWith(token) || (token.length >= 3 && c.includes(token)))) {
        return true;
      }
      const expansions = getExpansions(token, map);
      return expansions.some((phrase) => haystack.includes(nz(phrase)));
    });
  }

  /**
   * Tách chuỗi ca thi theo cả dấu phẩy `,` lẫn chấm phẩy `;` (vd: "13:00 - 14:30; 14:45 - 16:15").
   */
  function splitShifts(ca) {
    return String(ca || "")
      .split(/[,;]/)
      .map((t) => t.trim())
      .filter(Boolean);
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, (ch) => (
      {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
      }[ch]
    ));
  }

  // Xuất helper để kiểm thử tự động bằng Node.js
  if (typeof window !== "undefined") {
    window.PortalSearch = { nz, hit, splitShifts, escapeHtml };
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { nz, hit, splitShifts, escapeHtml };
  }

  if (typeof document === "undefined") return;

  // Đồng bộ cấu hình tiêu đề từ PORTAL_CONFIG
  if (CFG.pageTitle) document.title = CFG.pageTitle;
  const heroTitleEl = document.getElementById("hero-title");
  if (heroTitleEl && (CFG.heroTitleLine1 || CFG.heroTitleLine2)) {
    heroTitleEl.innerHTML =
      escapeHtml(CFG.heroTitleLine1 || "Ngành Luật") +
      "<br>" +
      escapeHtml(CFG.heroTitleLine2 || "TP. Hồ Chí Minh");
  }
  const headingEl = document.getElementById("panel-heading");
  if (headingEl && CFG.panelHeading) headingEl.textContent = CFG.panelHeading;
  const subheadingEl = document.getElementById("panel-subheading");
  if (subheadingEl && CFG.panelSubheading) subheadingEl.innerHTML = CFG.panelSubheading;

  const dv = document.getElementById("days");
  const q = document.getElementById("q");
  const pill = document.getElementById("pill");
  const L = document.getElementById("list");
  if (q && CFG.searchPlaceholder) q.placeholder = CFG.searchPlaceholder;

  const ZI =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  const D = Array.isArray(window.SUBJECTS_MAIN) ? window.SUBJECTS_MAIN : [];
  const QT = Array.isArray(window.SUBJECTS_SHARED) ? window.SUBJECTS_SHARED : [];
  const configuredDays = Array.isArray(CFG.days) ? CFG.days.filter(Boolean) : [];
  const days = [...new Set([...configuredDays, ...D.map((x) => x.day).filter(Boolean)])];
  let cur = days[0] || "";

  function emitSparkle(targetEl, ev, count) {
    if (!targetEl || typeof window.dispatchEvent !== "function") return;
    const rect = targetEl.getBoundingClientRect();
    const hasPointer = ev && typeof ev.clientX === "number" && (ev.clientX !== 0 || ev.clientY !== 0);
    const x = hasPointer ? ev.clientX : rect.left + rect.width / 2;
    const y = hasPointer ? ev.clientY : rect.top + rect.height / 2;
    window.dispatchEvent(
      new CustomEvent("portal:sparkle", {
        detail: { x, y, count: count || 12 }
      })
    );
  }

  function renderActionBtn(url) {
    const cleanUrl = String(url || "").trim();
    return cleanUrl
      ? '<a class="go" target="_blank" rel="noopener noreferrer" href="' +
          escapeHtml(cleanUrl) +
          '">Vào nhóm ' +
          ZI +
          "</a>"
      : '<span class="go off">Đang cập nhật</span>';
  }

  function renderShiftBadges(item) {
    const badges = [];
    if (CFG.showCourseCode && item.code) {
      badges.push('<span class="t code">' + escapeHtml(item.code) + "</span>");
    }
    splitShifts(item.ca).forEach((shift) => {
      badges.push('<span class="t">Ca ' + escapeHtml(shift) + "</span>");
    });
    return badges.join("");
  }

  function draw() {
    const k = nz(q ? q.value : "");
    if (dv) dv.classList.toggle("srch", !!k);

    let html = "";
    let totalMatched = 0;
    let animIdx = 0;

    (k ? days : [cur]).forEach((dayKey) => {
      if (!dayKey) return;
      const rows = D.filter((r) => r.day === dayKey && (!k || hit(r.mon, r.code, k)));
      if (!rows.length) return;

      if (k) {
        html += '<div class="dh">Ngày ' + escapeHtml(dayKey) + "</div>";
      }

      rows.forEach((r) => {
        totalMatched++;
        html +=
          '<div class="it" style="--i:' +
          animIdx++ +
          '"><div><b>' +
          escapeHtml(r.mon) +
          '</b><small class="ts">' +
          renderShiftBadges(r) +
          "</small></div>" +
          renderActionBtn(r.link) +
          "</div>";
      });
    });

    // Lọc môn dùng chung khi có từ khóa tìm kiếm (giữ nguyên 100% quy tắc web gốc)
    const sharedMatched = k
      ? QT.filter((item) => {
          const shTags = String(item.sh || "")
            .split(",")
            .map((s) => s.trim());
          const normMon = nz(item.mon);
          return (
            shTags.includes("luat") &&
            hit(item.mon, item.code, k) &&
            SH.some((prefix) => normMon.startsWith(prefix)) &&
            !D.some((o) => o.link && o.link === item.link)
          );
        })
      : [];

    let sharedHtml = "";
    if (sharedMatched.length) {
      const label = CFG.sharedSectionLabel || "Môn dùng chung với ngành Quản trị kinh doanh";
      sharedHtml =
        '<div class="cnt sh">' +
        escapeHtml(label) +
        " · " +
        sharedMatched.length +
        " nhóm</div>";

      sharedMatched.forEach((r) => {
        const formattedCa = String(r.ca || "").replace(/\s*-\s*/, " – ");
        sharedHtml +=
          '<div class="it" style="--i:' +
          animIdx++ +
          '"><div><b>' +
          escapeHtml(r.mon) +
          '</b><small class="ts"><span class="t">Ngày ' +
          escapeHtml(r.day) +
          '</span><span class="t">Ca ' +
          escapeHtml(formattedCa) +
          "</span></small></div>" +
          renderActionBtn(r.link) +
          "</div>";
      });
    }

    let emptyMsg = "Chưa có nhóm nào.";
    if (D.length) {
      emptyMsg = k
        ? "Không tìm thấy môn phù hợp."
        : "Đang cập nhật danh sách ca thi ngày " + escapeHtml(cur) + ".";
    }

    L.innerHTML =
      (totalMatched
        ? '<div class="cnt">' +
          totalMatched +
          " nhóm · " +
          (k ? "tìm trên tất cả các ngày thi" : "ngày " + escapeHtml(cur)) +
          "</div>" +
          html
        : sharedMatched.length
          ? ""
          : '<div class="empty">' + emptyMsg + "</div>") + sharedHtml;
  }

  function movePill(btn) {
    if (!btn || !pill) return;
    pill.style.width = btn.offsetWidth + "px";
    pill.style.transform = "translateX(" + (btn.offsetLeft - 4) + "px)";
  }

  function buildTabs() {
    if (!dv) return;
    dv.querySelectorAll(".d").forEach((el) => el.remove());
    dv.style.setProperty("--n", Math.max(days.length, 1));

    days.forEach((dayKey) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.setAttribute("aria-selected", dayKey === cur ? "true" : "false");
      btn.className = "d" + (dayKey === cur ? " on" : "");
      btn.textContent = dayKey;
      btn.onclick = (ev) => {
        const changed = cur !== dayKey;
        cur = dayKey;
        dv.querySelectorAll(".d").forEach((el) => {
          const active = el === btn;
          el.classList.toggle("on", active);
          el.setAttribute("aria-selected", active ? "true" : "false");
        });
        movePill(btn);
        emitSparkle(btn, ev, changed ? 13 : 8);
        draw();
      };
      dv.appendChild(btn);
    });

    requestAnimationFrame(() => movePill(dv.querySelector(".d.on")));
  }

  window.addEventListener("resize", () => {
    if (dv) movePill(dv.querySelector(".d.on"));
  });

  if (q) {
    q.addEventListener("input", draw);
  }

  // Hiệu ứng bụi vàng nhẹ khi hover hoặc bấm nút "Vào nhóm"
  if (L) {
    let lastHoverAt = 0;
    L.addEventListener("pointerover", (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("a.go") : null;
      if (!btn) return;
      if (btn.contains(ev.relatedTarget)) return;
      const now = performance.now();
      if (now - lastHoverAt < 380) return;
      lastHoverAt = now;
      emitSparkle(btn, null, 7);
    });

    L.addEventListener("click", (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("a.go") : null;
      if (!btn) return;
      emitSparkle(btn, ev, 16);
    });
  }

  buildTabs();
  draw();
})();
