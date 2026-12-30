/* ============================================================
   Muhammad Miftahul Khair — Portfolio & Online CV
   JavaScript Vanilla — tanpa library.
   1. Loader            6. Scroll progress & back to top
   2. Tema gelap/terang 7. Link navigasi aktif
   3. Navigasi mobile   8. Reveal saat scroll
   4. Kursor kustom     9. Typing effect
   5. Smooth anchor    10. Partikel hero
   ============================================================ */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = document.getElementById("nav");
  var navH = 78;

  /* ---------- 1. Loading screen ---------- */
  var loader = document.getElementById("loader");
  var loaderDone = false;

  function hideLoader() {
    if (loaderDone || !loader) return;
    loaderDone = true;
    loader.classList.add("is-hidden");
    window.setTimeout(function () {
      if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
    }, 700);
  }

  window.addEventListener("load", function () {
    window.setTimeout(hideLoader, reduceMotion ? 100 : 400);
  });
  window.setTimeout(hideLoader, 2800); // jaring pengaman bila aset lambat

  /* ---------- 2. Tema gelap / terang ---------- */
  var themeToggle = document.getElementById("themeToggle");

  function setTheme(theme, persist) {
    doc.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      themeToggle.setAttribute(
        "title",
        theme === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang"
      );
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f6fb" : "#05060a");
    if (persist) {
      try { localStorage.setItem("theme", theme); } catch (e) {}
    }
  }

  setTheme(doc.getAttribute("data-theme") === "light" ? "light" : "dark", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(doc.getAttribute("data-theme") === "light" ? "dark" : "light", true);
    });
  }

  /* ---------- 3. Navigasi mobile ---------- */
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Buka menu");
  }

  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });

    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1040) closeMenu();
    });
  }

  /* ---------- 4. Kursor kustom ---------- */
  var cursor = document.getElementById("cursor");
  var cursorDot = document.getElementById("cursorDot");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (cursor && cursorDot && finePointer && !reduceMotion) {
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight / 2;
    var tx = cx;
    var ty = cy;
    var cursorVisible = false;

    document.body.classList.add("has-cursor");

    document.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        cursor.style.opacity = "1";
        cursorDot.style.opacity = "1";
      }
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      cursorVisible = false;
      cursor.style.opacity = "0";
      cursorDot.style.opacity = "0";
    });

    document.addEventListener("mouseover", function (e) {
      var hot = e.target.closest("a, button, .project, .skill-card, .fact, [contenteditable], input, textarea");
      cursor.classList.toggle("is-hover", Boolean(hot));
    });

    (function loop() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.transform = "translate3d(" + cx + "px," + cy + "px,0) translate(-50%,-50%)";
      cursorDot.style.transform = "translate3d(" + tx + "px," + ty + "px,0) translate(-50%,-50%)";
      window.requestAnimationFrame(loop);
    })();
  }

  /* ---------- 5. Anchor internal (offset navbar) ---------- */
  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute("href");
    if (!id || id === "#") return;
    var target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    closeMenu();

    var top = target.getBoundingClientRect().top + window.pageYOffset - navH - 6;
    window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });

    if (history.replaceState) history.replaceState(null, "", id);
  });

  /* ---------- 6. Scroll progress, navbar, back to top ---------- */
  var scrollBar = document.getElementById("scrollBar");
  var toTop = document.getElementById("toTop");
  var ticking = false;

  function onScrollFrame() {
    ticking = false;
    var y = window.pageYOffset || doc.scrollTop;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    var pct = Math.min(100, Math.max(0, (y / max) * 100));

    if (scrollBar) scrollBar.style.width = pct + "%";
    if (nav) nav.classList.toggle("is-scrolled", y > 24);
    if (toTop) toTop.classList.toggle("is-visible", y > 520);

    updateActiveLink(y);
  }

  function requestScrollFrame() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScrollFrame);
  }

  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  requestScrollFrame();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 7. Link navigasi aktif ---------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );
  var navAnchors = navLinks
    ? Array.prototype.slice.call(navLinks.querySelectorAll(".nav-link"))
    : [];

  function updateActiveLink(y) {
    if (!sections.length || !navAnchors.length) return;
    var current = sections[0].id;
    var probe = y + navH + 90;

    sections.forEach(function (section) {
      if (section.offsetTop <= probe) current = section.id;
    });

    // Saat berada di paling bawah, tandai bagian terakhir
    if (y + window.innerHeight >= doc.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }

    navAnchors.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + current);
    });
  }

  /* ---------- 8. Reveal saat scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 9. Typing effect ---------- */
  var typedEl = document.getElementById("typed");
  var roles = [
    "Web Developer",
    "Mahasiswa Ilmu Komputer",
    "Pengembang Website & Aplikasi",
    "Pengembang Laravel & CodeIgniter"
  ];

  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = roles[0];
      typedEl.style.webkitTextFillColor = "inherit";
      typedEl.style.color = "var(--red-soft)";
    } else {
      var roleIndex = 0;
      var charIndex = 0;
      var deleting = false;

      var tick = function () {
        var word = roles[roleIndex];
        charIndex += deleting ? -1 : 1;
        typedEl.textContent = word.slice(0, charIndex);

        var delay = deleting ? 45 : 85;
        if (!deleting && charIndex === word.length) {
          deleting = true;
          delay = 1700;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 380;
        }
        window.setTimeout(tick, delay);
      };

      window.setTimeout(tick, 700);
    }
  }

  /* ---------- 10. Partikel hero ---------- */
  var canvas = document.getElementById("particles");

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var dots = [];
    var dpr = 1;
    var running = true;
    var rafId = null;
    var heroVisible = true;

    function sizeCanvas() {
      var rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots(rect.width, rect.height);
    }

    function buildDots(w, h) {
      var count = Math.min(64, Math.max(18, Math.round(w / 18)));
      dots = [];
      for (var i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.7 + 0.6,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          a: Math.random() * 0.45 + 0.18,
          warm: Math.random() > 0.5
        });
      }
    }

    function draw() {
      var w = canvas.width / dpr;
      var h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.x += d.vx;
        d.y += d.vy;

        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10;
        if (d.y > h + 10) d.y = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.warm
          ? "rgba(251, 113, 133, " + d.a + ")"
          : "rgba(96, 165, 250, " + d.a + ")";
        ctx.fill();
      }
    }

    function loop() {
      if (!running) return;
      draw();
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (running && rafId) return;
      running = true;
      if (reduceMotion) { draw(); return; }
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
    }

    sizeCanvas();
    if (reduceMotion) {
      draw();
    } else {
      start();
    }

    var resizeTimer;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        sizeCanvas();
        if (reduceMotion) draw();
      }, 180);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else if (heroVisible) start();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible && !document.hidden) start();
        else stop();
      }, { threshold: 0 }).observe(canvas);
    }
  }

  /* ---------- 11. Progress bar keahlian ---------- */
  var skillCards = Array.prototype.slice.call(document.querySelectorAll(".skill-card"));

  function fillSkills(card) {
    Array.prototype.forEach.call(card.querySelectorAll(".skill"), function (skill) {
      var value = parseFloat(skill.getAttribute("data-value")) || 0;
      var fill = skill.querySelector(".bar-fill");
      if (fill) {
        fill.style.width = Math.min(100, Math.max(0, value)) + "%";
      }
    });
  }

  if (skillCards.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var skillObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            fillSkills(entry.target);
            skillObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.25 }
      );
      skillCards.forEach(function (card) { skillObserver.observe(card); });
    } else {
      skillCards.forEach(fillSkills);
    }
  }

  /* ---------- 12. Kartu lanyard: bisa ditarik & diayun ---------- */
  var lanyard = document.getElementById("lanyard");
  var idCard = document.getElementById("idCard");

  if (lanyard && idCard) {
    var ANG_MAX = 30;
    var EXTRA_MAX = 110;
    var ang = 0;
    var angV = 0;
    var extra = 0;
    var extraV = 0;
    var targetAng = 0;
    var targetExtra = 0;
    var lastAng = 0;
    var lastExtra = 0;
    var drag = null;
    var cardRaf = null;

    function clampValue(value, min, max) {
      return Math.max(min, Math.min(max, value));
    }

    function paintCard() {
      lanyard.style.setProperty("--ang", ang.toFixed(2) + "deg");
      lanyard.style.setProperty("--extra", Math.max(0, extra).toFixed(1) + "px");
      lanyard.style.setProperty("--card-tilt", (-ang * 0.34).toFixed(2) + "deg");
    }

    function scheduleCard() {
      if (cardRaf === null) cardRaf = window.requestAnimationFrame(cardFrame);
    }

    function cardFrame() {
      cardRaf = null;

      if (drag) {
        ang += (targetAng - ang) * 0.28;
        extra += (targetExtra - extra) * 0.26;
        lastAng = ang;
        lastExtra = extra;
        paintCard();
        scheduleCard();
        return;
      }

      angV += -0.07 * ang - 0.12 * angV;
      extraV += -0.08 * extra - 0.14 * extraV;
      ang += angV;
      extra += extraV;

      if (Math.abs(ang) < 0.06 && Math.abs(angV) < 0.06) { ang = 0; angV = 0; }
      if (Math.abs(extra) < 0.3 && Math.abs(extraV) < 0.3) { extra = 0; extraV = 0; }

      paintCard();

      if (ang !== 0 || extra !== 0) {
        scheduleCard();
      }
    }

    function cardGeom(event) {
      var box = lanyard.getBoundingClientRect();
      var dx = event.clientX - (box.left + box.width / 2);
      var dy = event.clientY - box.top;
      return {
        ang: (Math.atan2(dx, Math.max(dy, 26)) * 180) / Math.PI,
        dist: Math.sqrt(dx * dx + dy * dy) || 1
      };
    }

    function endDrag(event) {
      if (!drag) return;
      if (idCard.hasPointerCapture && idCard.hasPointerCapture(drag.pointerId)) {
        idCard.releasePointerCapture(drag.pointerId);
      }
      angV = clampValue((ang - lastAng) * 0.9, -9, 9);
      extraV = clampValue((extra - lastExtra) * 0.6, -7, 7);
      drag = null;
      idCard.classList.remove("is-dragging");
      scheduleCard();
    }

    if (!reduceMotion) {
      idCard.addEventListener("pointerdown", function (event) {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        var g = cardGeom(event);
        drag = {
          pointerId: event.pointerId,
          baseAng: ang,
          startAng: g.ang,
          startDist: g.dist
        };
        targetAng = ang;
        targetExtra = Math.max(0, extra);
        lastAng = ang;
        lastExtra = extra;
        idCard.classList.add("is-dragging");
        if (idCard.setPointerCapture) idCard.setPointerCapture(event.pointerId);
        event.preventDefault();
        scheduleCard();
      });

      idCard.addEventListener("pointermove", function (event) {
        if (!drag || event.pointerId !== drag.pointerId) return;
        var g = cardGeom(event);
        targetAng = clampValue(drag.baseAng + (g.ang - drag.startAng), -ANG_MAX, ANG_MAX);
        targetExtra = clampValue((g.dist - drag.startDist) * 0.7, 0, EXTRA_MAX);
        scheduleCard();
      });

      idCard.addEventListener("pointerup", endDrag);
      idCard.addEventListener("pointercancel", endDrag);

      idCard.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          angV = angV > 2 ? -7.5 : 7.5;
          extraV = 2.4;
          scheduleCard();
        } else if (event.key === "Escape") {
          ang = 0;
          angV = 0;
          extra = 0;
          extraV = 0;
          paintCard();
        }
      });
    }
  }

  /* ---------- 13. Validasi form kontak ---------- */
  var form = document.getElementById("contactForm");

  if (form) {
    var formStatus = document.getElementById("formStatus");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var validators = {
      nama: function (value) {
        if (!value.trim()) return "Nama wajib diisi.";
        if (value.trim().length < 2) return "Nama minimal 2 karakter.";
        return "";
      },
      email: function (value) {
        if (!value.trim()) return "Email wajib diisi.";
        if (!emailPattern.test(value.trim())) return "Format email belum valid, contoh: nama@email.com";
        return "";
      },
      subjek: function (value) {
        if (!value.trim()) return "Subjek wajib diisi.";
        if (value.trim().length < 3) return "Subjek minimal 3 karakter.";
        return "";
      },
      pesan: function (value) {
        if (!value.trim()) return "Pesan wajib diisi.";
        if (value.trim().length < 10) return "Pesan minimal 10 karakter.";
        return "";
      }
    };

    function validateField(name) {
      var input = form.elements[name];
      if (!input) return "";
      var field = input.closest(".field");
      var errorEl = field ? field.querySelector('[data-error-for="' + name + '"]') : null;
      var message = validators[name](input.value);

      if (field) field.classList.toggle("has-error", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message;

      return message;
    }

    Object.keys(validators).forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;

      input.addEventListener("blur", function () { validateField(name); });
      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field && field.classList.contains("has-error")) validateField(name);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var invalidCount = 0;
      var firstInvalid = null;

      Object.keys(validators).forEach(function (name) {
        var message = validateField(name);
        if (message) {
          invalidCount += 1;
          if (!firstInvalid) firstInvalid = form.elements[name];
        }
      });

      if (invalidCount > 0) {
        if (formStatus) {
          formStatus.textContent =
            "Periksa kembali " + invalidCount + " kolom yang belum benar.";
          formStatus.classList.add("is-error");
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var nama = form.elements.nama.value.trim();
      var email = form.elements.email.value.trim();
      var subjek = form.elements.subjek.value.trim();
      var pesan = form.elements.pesan.value.trim();

      var body =
        "Nama: " + nama + "\n" +
        "Email: " + email + "\n\n" +
        pesan;

      var mailto =
        "mailto:miftahulkhair2677@gmail.com" +
        "?subject=" + encodeURIComponent("[Portfolio] " + subjek) +
        "&body=" + encodeURIComponent(body);

      if (formStatus) {
        formStatus.classList.remove("is-error");
        formStatus.textContent = "Membuka aplikasi email Anda…";
      }

      window.location.href = mailto;

      window.setTimeout(function () {
        if (!formStatus) return;
        formStatus.textContent =
          "Jika email belum terbuka, kirim langsung ke miftahulkhair2677@gmail.com.";
      }, 1400);
    });
  }

  /* ---------- 14. Tahun pendidikan yang bisa diedit ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".tl-year"), function (year) {
    year.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        year.blur();
      }
    });

    year.addEventListener("blur", function () {
      if (!year.textContent.trim()) year.textContent = "Tahun menyusul";
    });
  });

  /* ---------- 15. Tahun copyright ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
