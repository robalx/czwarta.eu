/* ============================================================================
   czwarta.eu — app.js
   Theme · mobile nav · search (kbd) · copy · scrollspy · diagram · ffmpeg
   builder · protocol recommender. Vanilla, no deps.
   ============================================================================ */
(function () {
  "use strict";
  var root = document.documentElement;
  var body = document.body;

  /* ----------------------------------------------------------------- THEME */
  var THEME_KEY = "czwarta-theme";
  function appliedTheme() {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function setTheme(t, persist) {
    root.setAttribute("data-theme", t);
    if (persist) localStorage.setItem(THEME_KEY, t);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(t === "dark"));
      b.setAttribute("aria-label", t === "dark" ? "Przełącz na motyw jasny" : "Przełącz na motyw ciemny");
    });
  }
  // apply early to avoid flash
  setTheme(appliedTheme(), false);
  // react to system changes only if user hasn't chosen
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved !== "light" && saved !== "dark") setTheme(e.matches ? "dark" : "light", false);
  });

  /* ----------------------------------------------------- delegated actions */
  document.addEventListener("click", function (e) {
    var themeBtn = e.target.closest("[data-theme-toggle]");
    if (themeBtn) {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
      return;
    }
    var open = e.target.closest("[data-menu-open]");
    if (open) { body.classList.add("sidebar-open"); open.setAttribute("aria-expanded", "true"); return; }
    var close = e.target.closest("[data-menu-close]") || e.target.closest(".sidebar-overlay");
    if (close) {
      body.classList.remove("sidebar-open");
      var mo = document.querySelector("[data-menu-open]");
      if (mo) mo.setAttribute("aria-expanded", "false");
      return;
    }
  });

  /* ----------------------------------------------------- active nav + year */
  (function markNav() {
    var here = location.pathname.split("/").pop() || "index.html";
    var markedActive = false;
    document.querySelectorAll(".nav-link").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href) return;
      var target = href.split("#")[0] || "index.html";
      if (!markedActive && (target === here || (here === "" && target === "index.html"))) {
        a.classList.add("active");
        markedActive = true;
      }
    });
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
    document.querySelectorAll('a[href="https://github.com"]').forEach(function (link) {
      link.href = "https://github.com/robalx/czwarta.eu";
    });
  })();

  /* ------------------------------------------------------- shared footer */
  (function loadFooter() {
    var placeholder = document.querySelector("[data-footer-placeholder]");
    if (!placeholder) return;

    var script = document.currentScript;
    if (!script || !script.src) {
      var missingScriptError = new Error("Could not resolve app.js URL for footer.html");
      console.error("Nie udało się załadować wspólnej stopki.", missingScriptError);
      placeholder.setAttribute("role", "alert");
      placeholder.setAttribute("aria-busy", "false");
      placeholder.textContent = "Nie udało się załadować stopki.";
      return;
    }

    var footerUrl = new URL("../footer.html", script.src);
    fetch(footerUrl.href)
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (markup) {
        var template = document.createElement("template");
        template.innerHTML = markup;
        var footer = template.content.querySelector("footer.footer");
        if (!footer) throw new Error("footer.html does not contain footer.footer");
        footer.querySelectorAll('a[href^="./"]').forEach(function (link) {
          link.href = new URL(link.getAttribute("href"), footerUrl).href;
        });
        placeholder.replaceWith(footer);
        document.querySelectorAll("[data-year]").forEach(function (el) {
          el.textContent = new Date().getFullYear();
        });
      })
      .catch(function (error) {
        console.error("Nie udało się załadować wspólnej stopki.", error);
        placeholder.setAttribute("role", "alert");
        placeholder.setAttribute("aria-busy", "false");
        placeholder.textContent = "Nie udało się załadować stopki.";
      });
  })();

  /* ----------------------------------------------------------- copy buttons */
  function addCopy(target, getText) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "copy-btn";
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Kopiuj';
    btn.setAttribute("aria-label", "Kopiuj do schowka");
    btn.addEventListener("click", function () {
      var text = getText();
      var done = function () {
        btn.classList.add("copied");
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Skopiowano';
        setTimeout(function () {
          btn.classList.remove("copied");
          btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Kopiuj';
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (err) {}
        document.body.removeChild(ta);
      }
    });
    target.appendChild(btn);
  }
  document.querySelectorAll(".code-block").forEach(function (block) {
    var head = block.querySelector(".code-head");
    if (!head) return;
    var code = block.querySelector("code");
    addCopy(head, function () { return code ? code.innerText : block.innerText; });
  });

  /* --------------------------------------------------------------- search */
  var SEARCH = [
    { t: "Linux, GNOME i zdalny dostęp", p: "linux-gnome.html", k: "linux gnome wayland rdp vnc rozszerzenie shell" },
    { t: "Kolektory i archiwizacja danych", p: "data-storage.html", k: "kolektor metryka log backup retencja archiwum" },
    { t: "Panele HTTP i wizualizacja danych", p: "panels-http.html", k: "panel http dashboard status wykres dane json" },
    { t: "Panel pogodowy", p: "panels-http.html#pogoda", k: "pogoda meteorologia dane panel HTTP" },
    { t: "Monitoring promieniowania", p: "panels-http.html#promieniowanie", k: "radiacja detektor pomiar panel danych" },
    { t: "Wizualizacja jednostek AIS", p: "panels-http.html#ais", k: "AIS statki jednostki morskie ruch" },
    { t: "Panel ruchu lotniczego", p: "panels-http.html#ruch-lotniczy", k: "samoloty lotnictwo ruch lotniczy" },
    { t: "Zestawienie jednostek i statków powietrznych", p: "panels-http.html#zestawienie", k: "tabela AIS statki samoloty dane" },
    { t: "Agregacja danych meteorologicznych lotnictwa", p: "panels-http.html#agregacja-meteo", k: "METAR SPECI TAF SIGMET AIRMET AIREP PIREP meteorologia lotniskowa dane przestrzenne" },
    { t: "Protokoły, API i integracje", p: "protocols-api.html", k: "http rest api mqtt integracja webhook kontrakt zdarzenie" },
    { t: "Automatyzacja i wykorzystanie AI", p: "ai-tools.html", k: "ai sztuczna inteligencja programowanie analiza dokumentacja testy node red" },
    { t: "Monitoring wizyjny - wcześniejszy projekt", p: "monitoring.html", k: "kamera nvr vms rejestracja obraz" },
    { t: "Protokoły wideo (archiwum)", p: "protocols.html", k: "monitoring onvif rtsp rtp hls webrtc sip kamera" },
    { t: "ONVIF", p: "protocols.html#onvif", k: "standard kamery ip discover ptz profile" },
    { t: "RTSP / RTP", p: "protocols.html#rtsp", k: "strumien rtsp rtp 554 kamera real time" },
    { t: "RTMP / HLS / WebRTC", p: "protocols.html#browser", k: "przegladarka hls rtmp webrtc latency player" },
    { t: "SIP", p: "protocols.html#sip", k: "domofon audio dwukierunkowy sesja voip" },
    { t: "Konwerter protokołów", p: "protocols.html#recommender", k: "jaki protokol wybrac rekomendacja" },
    { t: "ZoneMinder", p: "oss.html#zoneminder", k: "vms linux nvr php open source" },
    { t: "Shinobi", p: "oss.html#shinobi", k: "nodejs nvr hls lekki" },
    { t: "Frigate", p: "oss.html#frigate", k: "ai detection tensorflow mqtt home assistant" },
    { t: "Motion / MotionEye", p: "oss.html#motion", k: "raspberry pi motion detection webcam" },
    { t: "Porównanie OSS", p: "oss.html#compare", k: "tabela porownanie nvr vms" },
    { t: "Architektura DIY", p: "architecture.html#pipeline", k: "pipeline kamery serwer nvr detekcja powiadomienia archiwum" },
    { t: "Klikalny diagram", p: "architecture.html#pipeline", k: "interaktywny diagram wezly" },
    { t: "Przechwytywanie klatki (Python)", p: "libraries.html#python", k: "opencv cv2 videocapture rtsp klatka frame jpg" },
    { t: "Builder komend ffmpeg", p: "libraries.html#builder", k: "ffmpeg generator hls mp4 snapshot rtsp" },
    { t: "Biblioteki Python", p: "libraries.html#python", k: "opencv onvif-zeep imutils flask fastapi" },
    { t: "JavaScript / Node.js", p: "libraries.html#node", k: "node-rtsp-stream ffmpeg-static mqtt websocket" },
    { t: "Go", p: "libraries.html#go", k: "gortsplib proxy rtsp serwer" },
    { t: "Infra / DevOps", p: "libraries.html#devops", k: "ffmpeg docker nginx rtmp prometheus grafana" },
    { t: "Home Assistant", p: "integration.html#home-assistant", k: "automatyka domowa ha camera" },
    { t: "Node-RED", p: "integration.html#node-red", k: "flow wizualny mqtt automatyzacja" },
    { t: "Akceleratory AI", p: "integration.html#ai", k: "coral tpu intel ncs jetson edge" },
    { t: "MQTT", p: "integration.html#mqtt", k: "broker pub sub iot telemetry" },
    { t: "Zasoby i dokumentacja", p: "resources.html", k: "linki docs onvif ffmpeg opencv" },
    { t: "Strona główna", p: "index.html", k: "start overview monitoring wizyjny" }
  ];

  var searchBox = document.querySelector("[data-search]");
  if (searchBox) {
    var input = searchBox.querySelector(".search-input");
    var results = searchBox.querySelector(".search-results");
    var items = [];
    var activeIdx = -1;

    function score(entry, q) {
      var hay = (entry.t + " " + entry.k).toLowerCase();
      if (!q) return 0;
      if (entry.t.toLowerCase().indexOf(q) === 0) return 100;
      if (entry.t.toLowerCase().indexOf(q) > -1) return 80;
      if (entry.k.indexOf(q) > -1) return 60;
      if (hay.indexOf(q) > -1) return 40;
      // word-boundary token match
      var tokens = q.split(/\s+/);
      var hits = 0;
      tokens.forEach(function (tok) { if (tok && hay.indexOf(tok) > -1) hits++; });
      return hits ? 20 + hits * 5 : 0;
    }
    function render(q) {
      q = (q || "").trim().toLowerCase();
      results.innerHTML = "";
      items = [];
      if (!q) { searchBox.classList.remove("open"); return; }
      var ranked = SEARCH.map(function (e) { return { e: e, s: score(e, q) }; })
        .filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 8);
      if (!ranked.length) {
        results.innerHTML = '<div class="sr-empty">Brak wyników dla „' + q.replace(/</g, "&lt;") + "”</div>";
        searchBox.classList.add("open");
        return;
      }
      ranked.forEach(function (x, i) {
        var a = document.createElement("a");
        a.className = "sr-item" + (i === 0 ? " active" : "");
        a.href = "./" + x.e.p;
        a.innerHTML = '<span class="sr-title">' + x.e.t + "</span>" +
          '<span class="sr-path">' + x.e.p + "</span>";
        a.addEventListener("mouseenter", function () { setActive(i); });
        results.appendChild(a);
        items.push(a);
      });
      activeIdx = 0;
      searchBox.classList.add("open");
    }
    function setActive(i) {
      activeIdx = i;
      items.forEach(function (el, idx) { el.classList.toggle("active", idx === i); });
      if (items[i]) items[i].scrollIntoView({ block: "nearest" });
    }
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("focus", function () { if (input.value) render(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (items.length) setActive(Math.min(activeIdx + 1, items.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (items.length) setActive(Math.max(activeIdx - 1, 0)); }
      else if (e.key === "Enter") {
        if (items[activeIdx]) { e.preventDefault(); window.location.href = items[activeIdx].href; }
      } else if (e.key === "Escape") { input.blur(); searchBox.classList.remove("open"); }
    });
    document.addEventListener("click", function (e) {
      if (!searchBox.contains(e.target)) searchBox.classList.remove("open");
    });
  }

  /* ------------------------------------------------------------- scrollspy */
  (function scrollspy() {
    var observer = null;

    function initialize() {
      if (observer) observer.disconnect();
      var toc = document.querySelector("[data-toc]");
      if (!toc) return;
      var links = Array.prototype.slice.call(toc.querySelectorAll("a"));
      var byId = {};
      links.forEach(function (l) {
        var id = l.getAttribute("href").slice(1);
        var sec = document.getElementById(id);
        if (sec) byId[id] = { link: l, sec: sec };
      });
      var ids = Object.keys(byId);
      if (!ids.length) return;
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var id = en.target.id;
          if (!byId[id]) return;
          if (en.isIntersecting) {
            links.forEach(function (l) { l.classList.remove("active"); });
            byId[id].link.classList.add("active");
          }
        });
      }, { rootMargin: "-" + (parseInt(getComputedStyle(root).getPropertyValue("--topbar-h")) || 58) + "px 0px -70% 0px", threshold: 0 });
      ids.forEach(function (id) { observer.observe(byId[id].sec); });
    }

    if (document.querySelector("[data-markdown-src]")) {
      document.addEventListener("markdown-content-ready", initialize);
    } else {
      initialize();
    }
  })();

  /* ---------------------------------------------------------- shared markdown */
  (function markdown() {
    var targets = Array.prototype.slice.call(document.querySelectorAll("[data-markdown-src]"));
    if (!targets.length) return;

    function appendInline(parent, text) {
      var pattern = /\\([\\`*_{}\[\]#>+\-.!])|\[([^\]]+)\]\(([^)\s]+)\)(\{target="_blank" rel="noopener"\})?|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*|<br\s*\/?>|\{\{muted:([^{}]+)\}\}/g;
      var offset = 0;
      var match;

      while ((match = pattern.exec(text))) {
        if (match.index > offset) parent.appendChild(document.createTextNode(text.slice(offset, match.index)));

        if (match[1]) {
          parent.appendChild(document.createTextNode(match[1]));
        } else if (match[2]) {
          var label = match[2];
          var href = match[3];
          try {
            var url = new URL(href, document.baseURI);
            if (url.protocol === "http:" || url.protocol === "https:" ||
                url.protocol === "mailto:" || url.protocol === "tel:") {
              var link = document.createElement("a");
              link.setAttribute("href", href);
              if (match[4]) {
                link.setAttribute("target", "_blank");
                link.setAttribute("rel", "noopener");
              }
              appendInline(link, label);
              parent.appendChild(link);
            } else {
              parent.appendChild(document.createTextNode(label));
            }
          } catch (error) {
            parent.appendChild(document.createTextNode(label));
          }
        } else if (match[5]) {
          var strong = document.createElement("strong");
          appendInline(strong, match[5]);
          parent.appendChild(strong);
        } else if (match[6]) {
          var code = document.createElement("code");
          code.textContent = match[6];
          parent.appendChild(code);
        } else if (match[7]) {
          var emphasis = document.createElement("em");
          appendInline(emphasis, match[7]);
          parent.appendChild(emphasis);
        } else if (match[0].toLowerCase().indexOf("<br") === 0) {
          parent.appendChild(document.createElement("br"));
        } else if (match[8]) {
          var muted = document.createElement("span");
          muted.className = "muted";
          muted.style.fontSize = "0.85rem";
          muted.textContent = match[8];
          parent.appendChild(muted);
        }

        offset = pattern.lastIndex;
      }

      if (offset < text.length) parent.appendChild(document.createTextNode(text.slice(offset)));
    }

    function slugify(text) {
      return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }

    function render(target, source) {
      var header = target.querySelector("[data-markdown-header]");
      var bodyContent = target.querySelector("[data-markdown-body]");
      var dynamicHeader = Boolean(header);
      if (!bodyContent) throw new Error("Brak kontenera treści Markdown.");

      var staging = target.querySelector("[data-markdown-staging]");
      var componentNodes = staging ? Array.prototype.slice.call(staging.querySelectorAll("[data-markdown-component]")) : [];
      var components = Object.create(null);
      componentNodes.forEach(function (element) {
        var id = element.getAttribute("data-markdown-component");
        if (!id || components[id]) throw new Error("Nieprawidłowy lub powielony komponent Markdown.");
        components[id] = element;
      });

      var lines = source.replace(/\r\n?/g, "\n").split("\n");
      var blocks = document.createDocumentFragment();
      var titleText = "";
      var leadText = "";
      var usedComponents = Object.create(null);
      var index = 0;

      function isBlockStart(line) {
        return /^(#{1,6})\s+/.test(line) || /^[-*]\s+/.test(line) ||
          /^\d+\.\s+/.test(line) || /^```/.test(line) ||
          /^\{\{component:[a-z0-9_-]+\}\}$/.test(line) || /^-{3,}$/.test(line);
      }

      while (index < lines.length) {
        var line = lines[index].trim();
        if (!line) {
          index += 1;
          continue;
        }

        var componentReference = line.match(/^\{\{component:([a-z0-9_-]+)\}\}$/);
        if (componentReference) {
          var componentId = componentReference[1];
          if (!components[componentId] || usedComponents[componentId]) {
            throw new Error("Nie znaleziono komponentu Markdown: " + componentId + ".");
          }
          usedComponents[componentId] = true;
          var placeholder = document.createElement("span");
          placeholder.setAttribute("data-markdown-component-ref", componentId);
          blocks.appendChild(placeholder);
          index += 1;
          continue;
        }

        if (/^-{3,}$/.test(line)) {
          blocks.appendChild(document.createElement("hr"));
          index += 1;
          continue;
        }

        var heading = line.match(/^(#{1,6})\s+(.+?)(?:\s+\{#([a-z0-9-]+)\})?$/);
        if (heading) {
          index += 1;
          var level = heading[1].length;
          var headingText = heading[2].trim();
          if (dynamicHeader && level === 1 && !titleText) {
            titleText = headingText;
            continue;
          }
          if (dynamicHeader && level === 1) throw new Error("Dokument zawiera więcej niż jeden nagłówek główny.");

          var headingElement = document.createElement("h" + level);
          headingElement.id = heading[3] || slugify(headingText);
          appendInline(headingElement, headingText);
          if (level === 2) {
            var anchor = document.createElement("a");
            anchor.className = "anchor";
            anchor.href = "#" + headingElement.id;
            anchor.setAttribute("aria-label", "Odnośnik do sekcji");
            anchor.textContent = "#";
            headingElement.appendChild(anchor);
          }
          blocks.appendChild(headingElement);
          continue;
        }

        var fence = line.match(/^```([a-z0-9_-]*)$/i);
        if (fence) {
          index += 1;
          var codeLines = [];
          while (index < lines.length && lines[index].trim() !== "```") {
            codeLines.push(lines[index]);
            index += 1;
          }
          if (index >= lines.length) throw new Error("Niezamknięty blok kodu w dokumencie Markdown.");
          index += 1;

          var codeBlock = document.createElement("div");
          codeBlock.className = "code-block";
          if (fence[1]) {
            var codeHeader = document.createElement("div");
            codeHeader.className = "code-head";
            var codeLanguage = document.createElement("span");
            codeLanguage.className = "code-lang";
            codeLanguage.textContent = fence[1];
            codeHeader.appendChild(codeLanguage);
            codeBlock.appendChild(codeHeader);
          }
          var pre = document.createElement("pre");
          var blockCode = document.createElement("code");
          blockCode.textContent = codeLines.join("\n");
          pre.appendChild(blockCode);
          codeBlock.appendChild(pre);
          blocks.appendChild(codeBlock);
          continue;
        }

        var listMarker = line.match(/^([-*]|\d+\.)\s+(.*)$/);
        if (listMarker) {
          var ordered = /^\d/.test(listMarker[1]);
          var list = document.createElement(ordered ? "ol" : "ul");
          while (index < lines.length) {
            var item = lines[index].trim().match(/^([-*]|\d+\.)\s+(.*)$/);
            if (!item || /^\d/.test(item[1]) !== ordered) break;
            var listItem = document.createElement("li");
            appendInline(listItem, item[2]);
            list.appendChild(listItem);
            index += 1;
          }
          blocks.appendChild(list);
          continue;
        }

        var paragraphLines = [];
        while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index].trim())) {
          paragraphLines.push(lines[index].trim());
          index += 1;
        }
        var paragraphText = paragraphLines.join(" ");
        if (dynamicHeader && !titleText) throw new Error("Dokument nie zawiera nagłówka głównego.");
        if (dynamicHeader && !leadText) {
          leadText = paragraphText;
        } else {
          var paragraph = document.createElement("p");
          appendInline(paragraph, paragraphText);
          blocks.appendChild(paragraph);
        }
      }

      if (dynamicHeader && (!titleText || !leadText)) throw new Error("Dokument nie zawiera tytułu lub opisu strony.");
      if (!dynamicHeader && !blocks.childNodes.length) throw new Error("Dokument Markdown nie zawiera treści.");

      var references = blocks.querySelectorAll("[data-markdown-component-ref]");
      if (references.length !== componentNodes.length) {
        throw new Error("Nie wszystkie komponenty strony zostały wskazane w Markdown.");
      }
      references.forEach(function (reference) {
        var componentId = reference.getAttribute("data-markdown-component-ref");
        reference.replaceWith(components[componentId]);
      });
      if (staging) staging.remove();

      if (dynamicHeader) {
        var title = document.createElement("h1");
        title.className = "page-title";
        title.textContent = titleText;
        var lead = document.createElement("p");
        lead.className = "page-lead";
        appendInline(lead, leadText);
        header.querySelectorAll(".page-title, .page-lead").forEach(function (element) { element.remove(); });
        header.appendChild(title);
        header.appendChild(lead);
      }
      bodyContent.replaceChildren(blocks);
      bodyContent.setAttribute("aria-busy", "false");
      document.dispatchEvent(new Event("markdown-content-ready"));
    }

    function showError(target, error) {
      var bodyContent = target.querySelector("[data-markdown-body]");
      var header = target.querySelector("[data-markdown-header]");
      if (!bodyContent) {
        console.error("Markdown host requires data-markdown-body.", error);
        return;
      }

      if (header && !header.querySelector(".page-title")) {
        var title = document.createElement("h1");
        title.className = "page-title";
        title.textContent = header.getAttribute("data-fallback-title") || "Treść strony";
        header.appendChild(title);
      }

      bodyContent.replaceChildren();
      var message = document.createElement("p");
      message.setAttribute("role", "alert");
      message.textContent = "Nie udało się wczytać treści strony. " +
        (error && error.message ? error.message : "Sprawdź połączenie i spróbuj ponownie.");
      var retry = document.createElement("button");
      retry.className = "btn";
      retry.type = "button";
      retry.textContent = "Spróbuj ponownie";
      retry.addEventListener("click", function () { load(target); });
      bodyContent.appendChild(message);
      bodyContent.appendChild(retry);
      bodyContent.setAttribute("aria-busy", "false");
    }

    function load(target) {
      var bodyContent = target.querySelector("[data-markdown-body]");
      if (!bodyContent) {
        showError(target, new Error("Brak kontenera treści Markdown."));
        return;
      }

      bodyContent.setAttribute("aria-busy", "true");
      var loading = document.createElement("p");
      loading.setAttribute("role", "status");
      loading.textContent = "Wczytywanie treści…";
      bodyContent.replaceChildren(loading);

      var source = target.getAttribute("data-markdown-src");
      if (!source) {
        showError(target, new Error("Nie wskazano pliku Markdown."));
        return;
      }

      fetch(source)
        .then(function (response) {
          if (!response.ok) throw new Error("Serwer zwrócił HTTP " + response.status + ".");
          return response.text();
        })
        .then(function (markdownSource) { render(target, markdownSource); })
        .catch(function (error) {
          console.error("Markdown content could not be loaded or rendered.", error);
          showError(target, error);
        });
    }

    targets.forEach(load);
  })();

  /* -------------------------------------------------------- diagram clicks */
  (function diagram() {
    var nodes = document.querySelectorAll("[data-node]");
    if (!nodes.length) return;
    var panels = document.querySelectorAll(".dd-panel");
    function show(id) {
      nodes.forEach(function (n) { n.classList.toggle("active", n.getAttribute("data-node") === id); });
      panels.forEach(function (p) { p.classList.toggle("show", p.getAttribute("data-panel") === id); });
      var detail = document.querySelector(".diagram-detail");
      if (detail) detail.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    nodes.forEach(function (n) {
      n.addEventListener("click", function () { show(n.getAttribute("data-node")); });
      n.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(n.getAttribute("data-node")); } });
      if (!n.getAttribute("tabindex")) n.setAttribute("tabindex", "0");
    });
    show(nodes[0].getAttribute("data-node"));
  })();

  /* --------------------------------------------------- ffmpeg command builder */
  (function builder() {
    var b = document.querySelector("[data-builder]");
    if (!b) return;
    var urlEl = b.querySelector("[name=url]");
    var modeEl = b.querySelector("[name=mode]");
    var segEl = b.querySelector("[name=seg]");
    var resEl = b.querySelector("[name=res]");
    var out = b.querySelector("[data-output]");
    var copyHost = b.querySelector("[data-output-copy]");

    function esc(s) { return s; }
    function build() {
      var url = (urlEl.value || "").trim() || "rtsp://user:pass@192.168.1.10:554/stream1";
      var mode = modeEl.value;
      var seg = parseInt(segEl.value, 10) || 4;
      var res = resEl.value;
      var vf = res ? " -vf scale=-2:" + res : "";
      var enc = res ? " -c:v libx264 -preset veryfast -g 60" : " -c:v copy";
      var cmd;
      if (mode === "snapshot") {
        cmd = "ffmpeg -y -rtsp_transport tcp -i \"" + url + "\" \\\n  -frames:v 1 -q:v 2 snapshot.jpg";
      } else if (mode === "hls") {
        cmd = "ffmpeg -rtsp_transport tcp -i \"" + url + "\"" + vf + enc + " -c:a aac \\\n  -f hls -hls_time " + seg + " -hls_list_size 4 \\\n  -hls_flags delete_segments+append_list stream.m3u8";
      } else if (mode === "mp4") {
        cmd = "ffmpeg -rtsp_transport tcp -i \"" + url + "\" -c:v copy -c:a copy \\\n  -f segment -segment_time " + (seg * 60) + " -reset_timestamps 1 \\\n  -strftime 1 \"rec_%Y%m%d_%H%M%S.mp4\"";
      } else if (mode === "png") {
        cmd = "ffmpeg -rtsp_transport tcp -i \"" + url + "\"" + vf + " \\\n  -vf fps=1 -frames:v 1 frame_%03d.png";
      } else if (mode === "webrtc") {
        cmd = "# RTSP -> WHIP (WebRTC) przez mediamtx / MediaMTX proxy\nmediamtx\n# oraz oddzielnie, transkoduj do WHIP:\nffmpeg -rtsp_transport tcp -i \"" + url + "\"" + vf + " -c:v libx264 -preset ultrafast -tune zerolatency \\\n  -g 20 -keyint_min 20 -c:a libopus -f webrtc \"http://localhost:8889/mystream/whip.sdp\"";
      } else {
        cmd = "ffmpeg -i \"" + url + "\"";
      }
      out.textContent = cmd;
    }
    [urlEl, modeEl, segEl, resEl].forEach(function (el) {
      el.addEventListener("input", build); el.addEventListener("change", build);
    });
    // mode visibility for segment/resolution fields
    function syncFields() {
      var mode = modeEl.value;
      var segRow = b.querySelector("[data-field-seg]");
      var resRow = b.querySelector("[data-field-res]");
      if (segRow) segRow.style.display = (mode === "hls" || mode === "mp4") ? "" : "none";
      if (resRow) resRow.style.display = (mode === "hls" || mode === "webrtc" || mode === "png") ? "" : "none";
      build();
    }
    modeEl.addEventListener("change", syncFields);
    syncFields();
    if (copyHost) addCopy(copyHost, function () { return out.textContent; });
  })();

  /* ----------------------------------------------- protocol recommender */
  (function recommender() {
    var r = document.querySelector("[data-recommender]");
    if (!r) return;
    var chips = r.querySelectorAll("[data-reco]");
    var result = r.querySelector("[data-reco-result]");
    var data = {
      browser: { name: "HLS (z fallbackiem na WebRTC)", why: "Najszersza kompatybilność przeglądarek, odtwarzanie przez hls.js, ~2–5 s opóźnienia. WebRTC gdy potrzebujesz <500 ms." },
      latency: { name: "WebRTC (WHIP/WHEP)", why: "Opóźnienie poniżej 500 ms, dwukierunkowe. Wymaga serwera SFU (mediamtx, Janus, LiveKit) — RTSP nie działa w przeglądarce bezpośrednio." },
      record: { name: "RTSP → MP4/segmenty przez ffmpeg", why: "Stabilne nagrywanie 24/7, kopiowanie strumienia (-c copy) bez reencodowania, segmentacja plikami po czasie." },
      audio: { name: "SIP (+ RTP)", why: "Dwukierunkowe audio w domofonach i bramkach. Zestawia sesję między urządzeniami, integruje się z softphone'ami." },
      snapshot: { name: "RTSP + ffmpeg -frames:v 1", why: "Najprostsze pobranie pojedynczej klatki (jpg/png) do analizy, miniatur, powiadomień — bez utrzymywania strumienia." },
      discovery: { name: "ONVIF", why: "Standard odkrywania i konfiguracji kamer IP (PTZ, profile, zdarzenia) — niezależny od producenta." }
    };
    function pick(key) {
      chips.forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-reco") === key); });
      var d = data[key];
      result.innerHTML = '<div class="reco-name">' + d.name + "</div><p class=\"reco-why\">" + d.why + "</p>";
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { pick(c.getAttribute("data-reco")); }); });
    pick(chips[0].getAttribute("data-reco"));
  })();

  /* ------------------------------------------------------ image viewer */
  (function imageViewer() {
    var dialog = document.querySelector("[data-image-viewer]");
    if (!dialog || typeof dialog.showModal !== "function") return;
    var image = dialog.querySelector("[data-image-viewer-image]");
    var caption = dialog.querySelector("[data-image-viewer-caption]");
    var closeButton = dialog.querySelector("[data-image-viewer-close]");
    if (!image || !caption || !closeButton) return;

    document.addEventListener("click", function (e) {
      var link = e.target.closest("[data-enlarge]");
      if (!link) return;
      var thumbnail = link.querySelector("img");
      var source = link.getAttribute("href");
      if (!thumbnail || !source) return;
      e.preventDefault();
      image.src = source;
      image.alt = thumbnail.alt;
      caption.textContent = link.getAttribute("data-caption") || thumbnail.alt;
      dialog.showModal();
    });
    closeButton.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () {
      image.removeAttribute("src");
      caption.textContent = "";
    });
  })();

  /* ---------------------------------------------------- keyboard shortcuts */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;
    if (typing) return;
    if (e.key === "/" && searchBox) {
      e.preventDefault();
      var inp = searchBox.querySelector(".search-input");
      inp.focus(); inp.select();
    } else if (e.key.toLowerCase() === "t") {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    } else if (e.key === "Escape" && body.classList.contains("sidebar-open")) {
      body.classList.remove("sidebar-open");
    }
  });

  /* -------------------------------------------------- progressive reveal */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });
  }
})();
