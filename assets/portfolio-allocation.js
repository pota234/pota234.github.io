(function (root) {
  "use strict";

  const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSGJIv51zgEOZQ6sGHEksTFwOYCZkDvgDjOV0HinNO6_zxoRvGGsSNhGkYiuuHwIiv4rBw5nMpuTmbL/pub?output=csv";
  const COLORS = ["#1f4d3b", "#c8a95b", "#698574", "#d9c989", "#9eafa1", "#c9c5b8", "#315f4e", "#b89a4d", "#547a67", "#e2d39a", "#82998b", "#aaa995", "#244b3c", "#d1b66f", "#789181", "#c5b879", "#a8b8aa", "#8e927f", "#3c6b56"];

  function clean(value) {
    return String(value == null ? "" : value).replace(/^\uFEFF/, "").trim();
  }

  function normalize(value) {
    return clean(value).toLowerCase().replace(/\s+/g, " ");
  }

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;

    for (let i = 0; i < text.length; i += 1) {
      const character = text[i];
      if (quoted) {
        if (character === '"' && text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else if (character === '"') {
          quoted = false;
        } else {
          field += character;
        }
      } else if (character === '"' && field.length === 0) {
        quoted = true;
      } else if (character === ",") {
        row.push(field);
        field = "";
      } else if (character === "\n" || character === "\r") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
        if (character === "\r" && text[i + 1] === "\n") i += 1;
      } else {
        field += character;
      }
    }

    if (quoted) throw new Error("The published CSV contains an unfinished quoted field.");
    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function parseAllocation(value) {
    const source = clean(value).replace(/%/g, "").replace(/,/g, "");
    if (!source) return NaN;
    const amount = Number(source);
    return Number.isFinite(amount) && amount >= 0 ? amount : NaN;
  }

  function validTicker(value) {
    const ticker = clean(value);
    if (!ticker || /^(last[\s_-]*updated|total[\s_-]*allocation)$/i.test(ticker)) return false;
    return /^[A-Z0-9.^_-]{1,20}$/i.test(ticker);
  }

  function extractLastUpdated(rows) {
    for (const row of rows) {
      for (let i = 0; i < row.length; i += 1) {
        if (normalize(row[i]) !== "last updated") continue;
        for (let j = i + 1; j < row.length; j += 1) {
          const candidate = clean(row[j]);
          if (candidate && !Number.isNaN(Date.parse(candidate))) return candidate;
        }
      }
    }
    return "";
  }

  function parsePortfolioCSV(text) {
    const rows = parseCSV(text);
    const headerIndex = rows.findIndex(function (row) {
      const names = row.map(normalize);
      return names.includes("ticker") && names.includes("company") && names.includes("actual allocation (%)");
    });
    if (headerIndex < 0) throw new Error("The CSV is missing the Ticker, Company, or Actual Allocation (%) column.");

    const headers = rows[headerIndex].map(normalize);
    const tickerIndex = headers.indexOf("ticker");
    const companyIndex = headers.indexOf("company");
    const allocationIndex = headers.indexOf("actual allocation (%)");
    const holdings = [];

    for (let i = headerIndex + 1; i < rows.length; i += 1) {
      const cells = rows[i];
      const ticker = clean(cells[tickerIndex]);
      const allocation = parseAllocation(cells[allocationIndex]);
      if (!validTicker(ticker) || !Number.isFinite(allocation)) continue;
      holdings.push({ ticker: ticker.toUpperCase(), company: clean(cells[companyIndex]), allocation: allocation });
    }

    if (holdings.length === 0) throw new Error("The CSV contains no valid portfolio holdings.");
    return { holdings: holdings, lastUpdated: extractLastUpdated(rows) };
  }

  function buildAllocation(holdings) {
    const sorted = holdings.slice().sort(function (a, b) {
      if (b.allocation !== a.allocation) return b.allocation - a.allocation;
      const tickerOrder = a.ticker.toUpperCase().localeCompare(b.ticker.toUpperCase(), "en", { sensitivity: "base" });
      if (tickerOrder !== 0) return tickerOrder;
      return a.company.localeCompare(b.company, "en", { sensitivity: "base" });
    });

    // Keep every holding as an individual chart segment and legend row.
    const segments = sorted;
    const total = sorted.reduce(function (sum, holding) { return sum + holding.allocation; }, 0);
    if (!(total > 0)) throw new Error("The portfolio has no positive allocation to chart.");
    return { sorted: sorted, segments: segments, total: total };
  }

  async function fetchPortfolioData(fetchFunction) {
    const request = fetchFunction || root.fetch;
    if (typeof request !== "function") throw new Error("This browser does not support loading the published portfolio data.");
    const controller = typeof root.AbortController === "function" ? new root.AbortController() : null;
    const timeout = controller ? root.setTimeout(function () { controller.abort(); }, 15000) : null;
    try {
      const response = await request(CSV_URL, {
        cache: "no-store",
        headers: { Accept: "text/csv,text/plain;q=0.9,*/*;q=0.1" },
        signal: controller ? controller.signal : undefined
      });
      if (!response || !response.ok) throw new Error("The published portfolio sheet could not be reached.");
      const content = await response.text();
      if (!content.trim()) throw new Error("The published portfolio sheet is empty.");
      return parsePortfolioCSV(content);
    } finally {
      if (timeout !== null) root.clearTimeout(timeout);
    }
  }

  function formatPercent(value) {
    return new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + "%";
  }

  function buildGradient(segments, total) {
    const visible = segments.map(function (segment, index) {
      return { segment: segment, color: COLORS[index % COLORS.length] };
    }).filter(function (item) { return item.segment.allocation > 0; });
    let cursor = 0;
    const stops = visible.map(function (item, index) {
      const start = cursor;
      cursor += item.segment.allocation / total * 100;
      const end = index === visible.length - 1 ? 100 : cursor;
      return item.color + " " + start.toFixed(4) + "% " + end.toFixed(4) + "%";
    });
    return "conic-gradient(" + stops.join(", ") + ")";
  }

  function renderAllocation(documentRef, data, lastUpdated) {
    const summary = buildAllocation(data.holdings);
    const chart = documentRef.getElementById("allocation-donut");
    const totalLabel = documentRef.getElementById("allocation-total");
    const legend = documentRef.getElementById("allocation-legend");
    const view = documentRef.getElementById("allocation-view");
    const status = documentRef.getElementById("allocation-status");
    const updated = documentRef.getElementById("allocation-updated");

    // Build a genuinely interactive SVG donut. Each holding is an individual
    // focusable segment; this enables hover, keyboard focus, and legend syncing.
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = documentRef.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "allocation-svg");
    svg.setAttribute("viewBox", "0 0 240 240");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", "Portfolio allocation segments. Focus a segment to hear its ticker and weight.");
    svg.setAttribute("focusable", "true");

    const radius = 86;
    const circumference = 2 * Math.PI * radius;
    const strokeWidth = 28;
    const segments = summary.segments.filter(function (segment) { return segment.allocation > 0; });
    let offset = 0;

    segments.forEach(function (segment, index) {
      const length = segment.allocation / summary.total * circumference;
      const circle = documentRef.createElementNS(svgNS, "circle");
      circle.setAttribute("class", "allocation-segment");
      circle.setAttribute("cx", "120");
      circle.setAttribute("cy", "120");
      circle.setAttribute("r", String(radius));
      circle.setAttribute("fill", "none");
      circle.setAttribute("stroke", COLORS[index % COLORS.length]);
      circle.setAttribute("stroke-width", String(strokeWidth));
      circle.setAttribute("stroke-dasharray", length + " " + (circumference - length));
      circle.setAttribute("stroke-dashoffset", String(-offset));
      circle.setAttribute("transform", "rotate(-90 120 120)");
      circle.setAttribute("tabindex", "0");
      circle.setAttribute("role", "img");
      circle.setAttribute("aria-label", segment.ticker + ", " + (segment.company || segment.ticker) + ", " + formatPercent(segment.allocation));
      circle.dataset.index = String(index);
      circle.dataset.ticker = segment.ticker;
      circle.dataset.company = segment.company || segment.ticker;
      circle.dataset.allocation = formatPercent(segment.allocation);
      svg.appendChild(circle);
      offset += length;
    });

    const center = chart.querySelector(".allocation-donut-center");
    let tooltip = chart.querySelector(".allocation-tooltip");
    if (!tooltip) {
      tooltip = documentRef.createElement("div");
      tooltip.className = "allocation-tooltip";
      tooltip.setAttribute("role", "status");
      tooltip.setAttribute("aria-live", "polite");
    }
    tooltip.hidden = true;
    chart.replaceChildren(svg, center, tooltip);
    chart.style.background = "none";
    chart.setAttribute("aria-label", "Interactive portfolio allocation chart. Focus or hover over a segment to see its holding and weight.");

    function highlight(index, showTooltip) {
      const segmentNodes = svg.querySelectorAll(".allocation-segment");
      const legendNodes = legend.querySelectorAll(".allocation-legend-item");
      segmentNodes.forEach(function (node) {
        const active = Number(node.dataset.index) === index;
        node.classList.toggle("is-active", active);
        node.classList.toggle("is-muted", index !== null && !active);
      });
      legendNodes.forEach(function (node) {
        const active = Number(node.dataset.index) === index;
        node.classList.toggle("is-active", active);
      });
      if (index !== null && showTooltip) {
        const selected = summary.segments[index];
        tooltip.textContent = selected.ticker + " · " + (selected.company || selected.ticker) + " · " + formatPercent(selected.allocation);
        tooltip.hidden = false;
      } else {
        tooltip.hidden = true;
      }
    }

    svg.querySelectorAll(".allocation-segment").forEach(function (node) {
      const index = Number(node.dataset.index);
      node.addEventListener("pointerenter", function () { highlight(index, true); });
      node.addEventListener("pointerleave", function () { highlight(null, false); });
      node.addEventListener("focus", function () { highlight(index, true); });
      node.addEventListener("blur", function () { highlight(null, false); });
    });

    totalLabel.textContent = formatPercent(summary.total);

    const rows = summary.segments.map(function (segment, index) {
      const item = documentRef.createElement("li");
      item.className = "allocation-legend-item";
      item.dataset.index = String(index);
      item.tabIndex = 0;
      item.setAttribute("aria-label", (index + 1) + ". " + segment.ticker + ", " + (segment.company || segment.ticker) + ", " + formatPercent(segment.allocation));
      const rank = documentRef.createElement("span");
      rank.className = "allocation-rank";
      rank.textContent = String(index + 1);
      rank.setAttribute("aria-hidden", "true");
      const marker = documentRef.createElement("span");
      marker.className = "allocation-swatch";
      marker.style.setProperty("--allocation-color", COLORS[index % COLORS.length]);
      marker.setAttribute("aria-hidden", "true");
      const name = documentRef.createElement("span");
      name.className = "allocation-name";
      const ticker = documentRef.createElement("strong");
      ticker.textContent = segment.ticker;
      name.appendChild(ticker);
      if (segment.company) {
        const company = documentRef.createElement("small");
        company.textContent = segment.company;
        name.appendChild(company);
      }
      const percentage = documentRef.createElement("span");
      percentage.className = "allocation-percentage";
      percentage.textContent = formatPercent(segment.allocation);
      item.append(rank, marker, name, percentage);
      item.addEventListener("pointerenter", function () { highlight(index, true); });
      item.addEventListener("pointerleave", function () { highlight(null, false); });
      item.addEventListener("focus", function () { highlight(index, true); });
      item.addEventListener("blur", function () { highlight(null, false); });
      return item;
    });

    legend.replaceChildren.apply(legend, rows);
    view.hidden = false;
    view.setAttribute("aria-busy", "false");
    status.textContent = "Live from the published sheet · checks for updates every five minutes.";
    if (lastUpdated) {
      updated.textContent = "Last updated: " + lastUpdated;
      updated.hidden = false;
    } else {
      updated.textContent = "";
      updated.hidden = true;
    }
    return summary;
  }

  function mountPortfolioWidget(documentRef, fetchFunction, scheduleFunction) {
    const view = documentRef.getElementById("allocation-view");
    const status = documentRef.getElementById("allocation-status");
    let hasData = false;
    let loading = false;

    async function refresh() {
      if (loading) return;
      loading = true;
      view.setAttribute("aria-busy", "true");
      if (hasData) status.textContent = "Checking for updated allocations…";
      try {
        const data = await fetchPortfolioData(fetchFunction);
        renderAllocation(documentRef, data, data.lastUpdated);
        hasData = true;
      } catch (error) {
        if (hasData) {
          status.textContent = "The latest data could not be refreshed. Showing the last loaded allocations.";
        } else {
          view.hidden = true;
          view.setAttribute("aria-busy", "false");
          status.textContent = "Portfolio allocations are temporarily unavailable. Please check back later.";
        }
      } finally {
        loading = false;
      }
    }

    refresh();
    const schedule = scheduleFunction || root.setInterval;
    if (typeof schedule === "function") schedule(function () { if (!documentRef.hidden) refresh(); }, 5 * 60 * 1000);
    return { refresh: refresh };
  }

  const api = {
    parseCSV: parseCSV,
    parsePortfolioCSV: parsePortfolioCSV,
    buildAllocation: buildAllocation,
    buildGradient: buildGradient,
    fetchPortfolioData: fetchPortfolioData,
    renderAllocation: renderAllocation,
    mountPortfolioWidget: mountPortfolioWidget,
    formatPercent: formatPercent,
    csvUrl: CSV_URL
  };

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else if (root.document) {
    root.PortfolioAllocation = api;
    mountPortfolioWidget(root.document);
  }
}(typeof window === "object" ? window : globalThis));


