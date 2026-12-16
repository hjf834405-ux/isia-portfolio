/* ==========================================================================
   イシア (Issia) Character Portfolio (v2 Editorial Study)
   Pure vanilla JS — offline file:// & GitHub Pages ready
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeToggleBtn");

  /* ---------- 1. Theme Toggle (昼の書斎 / 夜の書斎) ---------- */
  function getInitialTheme() {
    try {
      var saved = localStorage.getItem("isia_study_theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "昼の書斎" : "夜の書斎";
    }
    try {
      localStorage.setItem("isia_study_theme", theme);
    } catch (e) {}
  }

  applyTheme(getInitialTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") || "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });
  }

  /* ---------- 2. Discreet Corner Receptionist Note & Easter Egg ---------- */
  var note = document.getElementById("receptionNote");
  var trigger = document.getElementById("sealTriggerBtn");
  var closeBtn = document.getElementById("recCloseBtn");
  var recAva = document.getElementById("recAva");
  var recMood = document.getElementById("recMood");
  var recSpeech = document.getElementById("recSpeech");

  var pokeCount = 0;

  var LINES = {
    work: {
      ava: "assets/img/isia-avatar.png",
      mood: "受付業務中 ・ 姿勢正しく",
      text: "ひとりで外に出て働きながら、いまはこちらの受付・看板娘を務めています。大変な日もありますが、家族の笑顔を思うと不思議と頑張れるんです。"
    },
    bike: {
      ava: "assets/img/isia-avatar.png",
      mood: "休日の話題 ・ すこし笑顔",
      text: "お休みの日はロードバイクで遠くまで走ります。春の桜坂も秋の峠道も風が心地よくて……あっ、つい少し早口になってしまいましたね。"
    },
    family: {
      ava: "assets/img/isia-avatar.png",
      mood: "家族のことを想う眼差し",
      text: "魔界から一緒に連れてきた姉と妹たちです。姉はマイペースで、妹たちは元気いっぱいなので……私が一番しっかりしていませんとね。"
    },
    poke1: {
      ava: "assets/img/isia-meme-icon.png",
      mood: "動揺中 ・ 素の表情",
      text: "ひゃっ！？ ……っ、こほん。業務中にそっとつつかないでくださいっ。いまの顔は、どうか見なかったことにしていただけますか……？"
    },
    poke2: {
      ava: "assets/img/isia-meme-icon.png",
      mood: "やや限界 ・ 受付カウンターの下には槍",
      text: "も、もう一回ですか！？ ええと、槍はカウンターの下にしまってありますけどっ。……もし甘い差し入れでしたら、喜んでいただきます。"
    }
  };

  function setNoteOpen(open) {
    if (!note || !trigger) return;
    note.hidden = !open;
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (trigger) {
    trigger.addEventListener("click", function () {
      setNoteOpen(note.hidden);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      setNoteOpen(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && note && !note.hidden) {
      setNoteOpen(false);
      if (trigger) trigger.focus();
    }
  });

  document.querySelectorAll("[data-talk]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-talk");
      var entry;
      if (key === "poke") {
        pokeCount += 1;
        entry = pokeCount % 2 === 1 ? LINES.poke1 : LINES.poke2;
      } else {
        entry = LINES[key];
      }
      if (!entry) return;
      if (recAva) recAva.src = entry.ava;
      if (recMood) recMood.textContent = entry.mood;
      if (recSpeech) recSpeech.textContent = entry.text;
    });
  });

  /* ---------- 3. Active Section Highlight in Masthead ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".mast-nav a[href^='#']"));
  var targets = navLinks
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && targets.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (a) {
              a.classList.toggle("is-current", a.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    targets.forEach(function (t) {
      observer.observe(t);
    });
  }
  /* ---------- 4. Artwork Click-to-Zoom Lightbox ---------- */
  var artDialog = document.getElementById("artDialog");
  var artDialogImg = document.getElementById("artDialogImg");
  var artDialogTitle = document.getElementById("artDialogTitle");
  var artDialogDesc = document.getElementById("artDialogDesc");
  var artDialogClose = document.getElementById("artDialogClose");

  function openArtZoom(el) {
    if (!artDialog || !artDialogImg) return;
    artDialogImg.src = el.getAttribute("data-zoom-src") || "";
    artDialogImg.alt = el.getAttribute("data-zoom-title") || "";
    if (artDialogTitle) artDialogTitle.textContent = el.getAttribute("data-zoom-title") || "";
    if (artDialogDesc) artDialogDesc.textContent = el.getAttribute("data-zoom-desc") || "";
    if (typeof artDialog.showModal === "function") {
      artDialog.showModal();
    } else {
      artDialog.setAttribute("open", "");
    }
  }

  function closeArtZoom() {
    if (!artDialog) return;
    if (typeof artDialog.close === "function") {
      artDialog.close();
    } else {
      artDialog.removeAttribute("open");
    }
  }

  document.querySelectorAll("[data-zoom-src]").forEach(function (fig) {
    fig.addEventListener("click", function () {
      openArtZoom(fig);
    });
    fig.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openArtZoom(fig);
      }
    });
  });

  if (artDialogClose) {
    artDialogClose.addEventListener("click", closeArtZoom);
  }
  if (artDialog) {
    artDialog.addEventListener("click", function (e) {
      if (e.target === artDialog) closeArtZoom();
    });
  }
})();
