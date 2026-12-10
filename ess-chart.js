/*! ess-chart.js v1.0.0 - ESS Group charts for Claude's inline visuals.
 * Usage:
 *   <div id="ess"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/<org>/<repo>@v1.0.0/ess-chart.js"></script>
 *   <script>EssChart({ kind: "line", ... })</script>
 * Loads Chart.js 4.4.1 from cdnjs if it is not already on the page.
 * Kinds: "line" (time series, tiles, running period), "column" (vertical bars,
 * optional groups such as weekday/weekend), "bar" (horizontal bars, sortable).
 */
(function (global) {
  "use strict";
  var CHART_SRC = "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js";
  var LOGO = "data:image/webp;base64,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";
  var ESS = {
    light: { surface: "#FFFFFF", text: "#392D2A", muted: "#6B6360", border: "#D7D5D4", good: "#1F7A4D", warning: "#9A5B12", bad: "#B3261E", series: ["#4351A5", "#B87C33", "#6D87D1", "#944D24", "#059488"] },
    dark: { surface: "#211D1C", text: "#F3EEEA", muted: "#B5ACA7", border: "#3A3432", good: "#4CAF7D", warning: "#D99A4A", bad: "#E5655B", series: ["#5B6CC3", "#BD8638", "#758FD6", "#9D562B", "#0E9A94"] },
    font: "'Century Gothic', CenturyGothic, Barlow, 'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif",
    display: "'ivypresto-display', 'IvyPresto Display', 'Playfair Display', Georgia, 'Times New Roman', serif",
    cuts: { percent: { good: 0.5, warn: -0.5, bad: -3.0 }, occupancy: { good: 0.5, warn: -0.5, bad: -2.0 }, cancellation: { good: -0.5, warn: 0.5, bad: 2.0 } }
  };
  var TEXT = {
    sv: { months: ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"], long: ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"], none: "ingen siffra", vs: "mot", partial: "pågående period", click: "Klicka för att fråga ↗", byValue: "Efter värde", byName: "Efter namn", example: "Exempelsiffror, inte från Fabric", locale: "sv-SE" },
    en: { months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], long: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], none: "no figure", vs: "vs", partial: "partial period", click: "Click to ask ↗", byValue: "By value", byName: "By name", example: "Example figures, not from Fabric", locale: "en-GB" }
  };
  var SHAPES = ["circle", "rect", "rectRot", "triangle", "star"];
  var MARKS = ["●", "■", "◆", "▲", "★"];
  var CSS = ".ess{font-family:var(--ess-font);color:var(--ess-ink);padding:.25rem 0}" +
    ".ess-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;margin:0 0 14px;padding:0 0 10px;border-bottom:1px solid var(--ess-gold);border-radius:0}" +
    ".ess-logo{flex:none;width:68px;height:21px;background:var(--ess-brand);-webkit-mask:var(--ess-logo) left center/contain no-repeat;mask:var(--ess-logo) left center/contain no-repeat}" +
    ".ess-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
    ".ess-row button{font:inherit;font-size:13px;color:var(--ess-soft);background:transparent;border:0.5px solid var(--ess-line);border-radius:var(--radius,8px);padding:4px 10px;cursor:pointer}" +
    ".ess-row button[aria-pressed=true]{color:var(--ess-ink);border-color:var(--ess-soft)}" +
    ".ess-key{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ess-soft)}" +
    ".ess-sw{width:10px;height:10px;border-radius:2px;display:inline-block}" +
    ".ess-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin:0 0 14px}" +
    ".ess-tiles:empty{margin:0}" +
    ".ess .ess-tile{font:inherit;color:var(--ess-ink);text-align:left;background:transparent;border:0;border-top:2px solid var(--ess-gold);border-radius:0;padding:8px 0 0;margin:0;height:auto;width:100%;display:block}" +
    ".ess button.ess-tile{cursor:pointer}" +
    ".ess .ess-tile[aria-pressed=false]{border-top-color:var(--ess-line)}" +
    ".ess .ess-tile[aria-pressed=false] .ess-name{text-decoration:line-through}" +
    ".ess-name{display:block;font-size:13px;color:var(--ess-soft)}" +
    ".ess-fig{display:block;font-family:var(--ess-display);font-size:var(--fig,30px);font-weight:400;line-height:1.2;margin:2px 0;font-variant-numeric:lining-nums tabular-nums;overflow-wrap:anywhere}" +
    ".ess-unit{font-family:var(--ess-font);font-size:13px;color:var(--ess-soft);margin-left:4px}" +
    ".ess-chg{display:block;font-size:13px}" +
    ".ess-plot{position:relative;width:100%;height:280px}" +
    ".ess-next{margin:12px 0 0}.ess-next:empty{margin:0}" +
    ".ess-example{margin:0 0 12px;padding:6px 10px;font-size:13px;color:var(--ess-warn);border:1px solid var(--ess-warn);border-radius:var(--radius,8px)}" +
    ".ess-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}";

  function loadChart(cb) {
    if (global.Chart) return cb();
    var waiting = loadChart.q || (loadChart.q = []);
    waiting.push(cb);
    if (waiting.length > 1) return;
    var s = document.createElement("script");
    s.src = CHART_SRC;
    s.onload = function () { waiting.splice(0).forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }

  function addStyle() {
    if (document.getElementById("ess-chart-css")) return;
    var st = document.createElement("style");
    st.id = "ess-chart-css";
    st.textContent = CSS;
    document.head.appendChild(st);
    if (!document.getElementById("ess-chart-fonts")) {
      var l = document.createElement("link");
      l.id = "ess-chart-fonts";
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css?family=Barlow:400,500|Playfair+Display:400&display=swap";
      document.head.appendChild(l);
    }
  }

  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.append(text);
    return el;
  }

  function EssChart(spec) {
    addStyle();
    var host = typeof spec.el === "string" ? document.querySelector(spec.el) : spec.el;
    if (!host) { host = document.getElementById("ess"); }
    if (!host) { host = make("div"); (document.currentScript && document.currentScript.parentNode || document.body).appendChild(host); }
    var L = TEXT[spec.lang] || TEXT.sv;
    var kind = spec.kind || "line";
    var line = kind === "line", column = kind === "column", bar = kind === "bar";
    var pct = spec.format === "percent";
    var labels = spec.labels.slice();
    var series = spec.series.slice(0, ESS.light.series.length);
    var chat = typeof global.sendPrompt === "function";

    host.className = "ess";
    host.innerHTML = "";
    host.style.setProperty("--ess-logo", "url(\"" + LOGO + "\")");
    if (spec.title) host.append(make("h2", "ess-sr", spec.title));
    var top = make("div", "ess-top");
    var logo = make("span", "ess-logo");
    logo.setAttribute("role", "img");
    logo.setAttribute("aria-label", "ESS Group");
    var keys = make("div", "ess-row");
    top.append(logo, keys);
    host.append(top);
    if (spec.example) host.append(make("p", "ess-example", L.example));
    var tiles = make("div", "ess-tiles");
    host.append(tiles);
    var plot = make("div", "ess-plot");
    if (spec.height) plot.style.height = spec.height + "px";
    if (bar) plot.style.height = labels.length * 40 + 80 + "px";
    var canvas = make("canvas", null, spec.fallback || spec.aria || "");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", spec.aria || spec.title || "ESS chart");
    plot.append(canvas);
    host.append(plot);
    var next = make("div", "ess-row ess-next");
    host.append(next);

    var label = function (s, long) {
      if (spec.labelStyle === "raw") return s;
      var m = /^(\d{4})-(\d{2})$/.exec(s);
      if (m) return long ? L.long[m[2] - 1] + " " + m[1] : L.months[m[2] - 1] + " " + m[1].slice(2);
      var d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
      if (d) return long ? (+d[3]) + " " + L.long[d[2] - 1] + " " + d[1] : String(+d[3]);
      return s;
    };
    var num = function (v, d) { return v.toLocaleString(L.locale, { minimumFractionDigits: d, maximumFractionDigits: d }); };
    var bare = function (v) { return pct ? num(v * 100, 1) + "%" : num(v, spec.format === "price" ? 2 : 0); };
    var show = function (v) { return v == null ? L.none : bare(v) + (spec.unit ? " " + spec.unit : ""); };
    var tick = function (v) {
      if (pct) return Math.round(v * 100) + "%";
      if (Math.abs(v) >= 1e6) return num(v / 1e6, 1) + "M";
      if (Math.abs(v) >= 1e4) return num(v / 1e3, 0) + "k";
      return num(v, 0);
    };
    var delta = function (i, k) {
      var v = series[i].values, a = v[k - 1], b = v[k];
      if (!line || k < 1 || a == null || b == null || labels[k] === spec.running || (!pct && !a)) return null;
      var d = Math.round((pct ? (b - a) * 100 : (b - a) / Math.abs(a) * 100) * 10) / 10;
      var lower = series[i].better === "lower";
      var c = ESS.cuts[pct ? (lower ? "cancellation" : "occupancy") : "percent"];
      var st = (lower ? d <= c.good : d >= c.good) ? "good" : (lower ? d >= c.bad : d <= c.bad) ? "bad" : (lower ? d > c.warn : d < c.warn) ? "warning" : "neutral";
      var arrow = st === "neutral" || d === 0 ? "▬ " : d > 0 ? "▲ " : "▼ ";
      return { st: st, text: arrow + (d > 0 ? "+" : d < 0 ? "-" : "") + num(Math.abs(d), 1) + (pct ? " pp" : "%") + " " + L.vs + " " + label(labels[k - 1]) };
    };

    var root = document.documentElement, media = global.matchMedia("(prefers-color-scheme: dark)"), T, focus = null;
    var theme = function () {
      var css = getComputedStyle(root), mode = root.getAttribute("data-mode");
      var t = (mode ? mode === "dark" : media.matches) ? ESS.dark : ESS.light;
      var pick = function (n, f) { return css.getPropertyValue(n).trim() || f; };
      T = Object.assign({}, t, { ink: pick("--text-primary", t.text), soft: pick("--text-secondary", t.muted), card: pick("--surface-2", t.surface) });
      var vars = { ink: T.ink, soft: T.soft, line: T.border, gold: t.series[1], brand: t.text, warn: t.warning, font: ESS.font, display: ESS.display };
      Object.keys(vars).forEach(function (k) { host.style.setProperty("--ess-" + k, vars[k]); });
    };
    theme();
    var colour = function (i, faded) { return T.series[i] + (faded ? "59" : ""); };
    var dim = function (i) { return focus !== null && focus !== i; };
    var groupOf = function (k) { return spec.groups ? spec.groups[k] || 0 : 0; };

    loadChart(function () {
      var Chart = global.Chart;
      var datasets = series.map(function (s, i) {
        if (line) return {
          label: s.name, data: s.values, borderWidth: 2, tension: 0, spanGaps: false,
          pointStyle: SHAPES[i], pointRadius: labels.length > 20 ? 3 : 4, pointHoverRadius: 6, pointBorderWidth: 2,
          borderColor: function () { return colour(i, dim(i)); }, backgroundColor: function () { return colour(i, dim(i)); }, pointBorderColor: function () { return colour(i, dim(i)); },
          pointBackgroundColor: function (c) { return labels[c.dataIndex] === spec.running ? T.card : colour(i, dim(i)); },
          segment: { borderDash: function (c) { return labels[c.p1DataIndex] === spec.running ? [4, 4] : undefined; } }
        };
        return {
          label: s.name, data: s.values.slice(), borderRadius: 4, borderSkipped: "start", maxBarThickness: column && labels.length > 20 ? 16 : 24,
          backgroundColor: function (c) {
            if (column && spec.groups) return colour(groupOf(c.dataIndex) % T.series.length, false);
            if (series.length > 1) return colour(i, false);
            return colour(0, spec.highlight != null && c.chart.data.labels[c.dataIndex] !== spec.highlight);
          }
        };
      });
      var font = { family: ESS.font, size: 12 };
      var valueAxis = { beginAtZero: !line || spec.zero === true, border: { display: false }, grid: { color: function () { return T.border; } }, ticks: { color: function () { return T.soft; }, font: font, maxTicksLimit: 6, callback: tick } };
      var nameAxis = { grid: { display: false }, border: { color: function () { return T.border; } }, ticks: { color: function () { return T.soft; }, font: { family: ESS.font, size: labels.length > 20 ? 11 : 12 }, autoSkip: labels.length > 31, maxRotation: line && labels.length <= 13 ? 45 : 0, callback: function (v) { return label(this.getLabelForValue(v)); } } };
      var values = { id: "essValues", afterDatasetsDraw: function (c) {
        if (!bar) return;
        var g = c.ctx;
        g.save();
        g.font = "12px " + ESS.font;
        g.fillStyle = T.soft;
        g.textBaseline = "middle";
        c.getDatasetMeta(0).data.forEach(function (b, i) {
          var v = c.data.datasets[0].data[i];
          g.textAlign = v < 0 ? "right" : "left";
          g.fillText(show(v), (v == null ? c.scales.x.getPixelForValue(0) : b.x) + (v < 0 ? -6 : 6), b.y);
        });
        g.restore();
      } };
      var negative = bar && series[0].values.some(function (v) { return v < 0; });
      var chart = new Chart(canvas, {
        type: line ? "line" : "bar",
        data: { labels: labels.slice(), datasets: datasets },
        plugins: [values],
        options: {
          responsive: true, maintainAspectRatio: false, indexAxis: bar ? "y" : "x",
          layout: { padding: bar ? { left: negative ? 72 : 0, right: 90 } : { top: 4 } },
          interaction: { mode: "index", intersect: false, axis: bar ? "y" : "x" },
          scales: bar ? { x: valueAxis, y: nameAxis } : { x: nameAxis, y: valueAxis },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: function () { return T.card; }, borderColor: function () { return T.border; }, borderWidth: 1,
              titleColor: function () { return T.ink; }, bodyColor: function () { return T.ink; }, footerColor: function () { return T.soft; },
              titleFont: { family: ESS.font, size: 13, weight: "500" }, bodyFont: { family: ESS.font, size: 13 }, footerFont: { family: ESS.font, size: 12, weight: "400" },
              padding: 10, cornerRadius: 8, usePointStyle: true, boxPadding: 4,
              callbacks: {
                title: function (items) {
                  var k = items[0].dataIndex, raw = items[0].label;
                  var t = (spec.prefix ? spec.prefix[k] + " " : "") + label(raw, true);
                  return t + (raw === spec.running ? ", " + L.partial : "");
                },
                label: function (item) { return item.dataset.label + ": " + show(item.raw); },
                afterLabel: function (item) { var r = delta(item.datasetIndex, item.dataIndex); return r ? r.text : ""; },
                footer: function () { return chat && spec.ask ? L.click : ""; }
              }
            }
          },
          onHover: function (e, els) { e.native.target.style.cursor = chat && spec.ask && els.length ? "pointer" : "default"; },
          onClick: function (e) {
            if (!chat || !spec.ask) return;
            var hit = chart.getElementsAtEventForMode(e.native, "nearest", { intersect: false, axis: bar ? "y" : "xy" }, true)[0];
            if (hit) global.sendPrompt(spec.ask.replace("{label}", label(chart.data.labels[hit.index], true)).replace("{series}", chart.data.datasets[hit.datasetIndex].label));
          }
        }
      });

      var chips = [];
      var tile = function (name, fig, sub, st, mark) {
        var t = make("div", "ess-tile"), n = make("span", "ess-name");
        if (mark) n.append(mark);
        n.append(name);
        var f = make("span", "ess-fig", fig);
        if (spec.unit && fig !== "—") f.append(make("span", "ess-unit", spec.unit));
        var c = make("span", "ess-chg", sub || " ");
        t.append(n, f, c);
        tiles.append(t);
        chips.push({ chg: c, st: st || "neutral", mark: mark, i: chips.length });
        return t;
      };
      if (spec.tiles) {
        spec.tiles.forEach(function (x) { tile(x.name, x.value == null ? "—" : bare(x.value), x.sub, x.state); });
      } else if (line) {
        var run = labels.indexOf(spec.running);
        var last = run > 0 ? run - 1 : labels.length - 1;
        var many = series.length > 1;
        if (series.length > 3) tiles.style.setProperty("--fig", "22px");
        series.forEach(function (s, i) {
          var mark = make("span", null, MARKS[i] + " ");
          mark.setAttribute("aria-hidden", "true");
          var v = s.values[last], r = delta(i, last);
          var t = tile(s.name + " · " + label(labels[last]), v == null ? "—" : bare(v), r ? r.text : v == null ? L.none : " ", r ? r.st : "neutral", mark);
          chips[chips.length - 1].i = i;
          if (many) {
            var b = make("button", "ess-tile");
            b.type = "button";
            while (t.firstChild) b.append(t.firstChild);
            t.replaceWith(b);
            b.setAttribute("aria-pressed", "true");
            b.addEventListener("click", function () {
              var shown = chart.isDatasetVisible(i);
              if (shown && series.filter(function (_, k) { return chart.isDatasetVisible(k); }).length === 1) return;
              chart.setDatasetVisibility(i, !shown);
              b.setAttribute("aria-pressed", String(!shown));
              focus = shown ? null : i;
              chart.update();
            });
            var hold = function (on) { return function () { focus = on && chart.isDatasetVisible(i) ? i : null; chart.update("none"); }; };
            b.addEventListener("mouseenter", hold(true));
            b.addEventListener("mouseleave", hold(false));
            b.addEventListener("focus", hold(true));
            b.addEventListener("blur", hold(false));
          }
        });
      }

      var swatches = [];
      if (column && spec.groupNames) {
        spec.groupNames.forEach(function (n, g) {
          var k = make("span", "ess-key"), sw = make("span", "ess-sw");
          if (g > 0) { sw.style.outline = "1.5px dashed var(--ess-soft)"; sw.style.outlineOffset = "1px"; }
          k.append(sw, n);
          keys.append(k);
          swatches.push({ sw: sw, g: g });
        });
      }
      if (bar && labels.length > 2) {
        var rows = labels.map(function (l, i) { return [l, series[0].values[i]]; });
        var order = [[L.byValue, function (a, b) { return (b[1] == null ? -Infinity : b[1]) - (a[1] == null ? -Infinity : a[1]); }], [L.byName, function (a, b) { return String(a[0]).localeCompare(String(b[0])); }]];
        var sorts = order.map(function (o, k) {
          var b = make("button", null, o[0]);
          b.type = "button";
          b.setAttribute("aria-pressed", String(k === 0));
          b.addEventListener("click", function () {
            rows.sort(o[1]);
            chart.data.labels = rows.map(function (r) { return r[0]; });
            chart.data.datasets[0].data = rows.map(function (r) { return r[1]; });
            sorts.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
            chart.update();
          });
          return b;
        });
        keys.append.apply(keys, sorts);
      }
      if (chat) (spec.next || []).slice(0, 3).forEach(function (q) {
        var b = make("button", null, q + " ↗");
        b.type = "button";
        b.addEventListener("click", function () { global.sendPrompt(q); });
        next.append(b);
      });

      var repaint = function () {
        theme();
        chips.forEach(function (c) {
          if (c.mark) c.mark.style.color = T.series[c.i];
          c.chg.style.color = c.st === "neutral" ? T.soft : T[c.st];
        });
        swatches.forEach(function (s) { s.sw.style.background = T.series[s.g % T.series.length]; });
        chart.update("none");
      };
      repaint();
      if (media.addEventListener) media.addEventListener("change", repaint);
      new MutationObserver(repaint).observe(root, { attributes: true, attributeFilter: ["data-mode", "class"] });
      if (document.fonts) document.fonts.ready.then(function () { chart.update("none"); });
    });
  }

  EssChart.version = "1.0.0";
  global.EssChart = EssChart;
})(typeof window !== "undefined" ? window : this);
