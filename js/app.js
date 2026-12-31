(function () {
  const state = MS.loadState();
  const appEl = document.getElementById("app");
  const toastEl = document.getElementById("toastContainer");

  const ui = {
    view: "home", // home | licence | pharmacists | stock | location | order | poster | list | admin
    demoBarOpen: false,
    selectedCategory: "All",
    searchQuery: "",
    stockSearch: "",
    stockAvail: "all",
    stockSort: "name",
    idCardFlipped: false,
    feedbackOpen: false,
    basket: [],
    adminTab: "stock",
    adminSearch: "",
    ordersFilter: "open"
  };

  function getStore() {
    return state.stores[state.activeStoreKey] || state.stores.retail;
  }

  function t() {
    return MS.I18N[state.lang] || MS.I18N.en;
  }

  function toast(msg, kind = "") {
    const el = document.createElement("div");
    el.className = "toast " + kind;
    el.textContent = msg;
    toastEl.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function applyTheme() {
    const theme = MS.THEMES[state.colour] || MS.THEMES.teal;
    const root = document.documentElement.style;
    root.setProperty("--primary", theme.primary);
    root.setProperty("--primary-dark", theme.dark);
    root.setProperty("--primary-mid", theme.mid);
    root.setProperty("--primary-light", theme.light);
    root.setProperty("--primary-soft", theme.soft);
    root.setProperty("--bg", theme.tint);
  }

  function persist() {
    MS.saveState(state);
  }

  function renderDemoBar() {
    if (!ui.demoBarOpen) return "";
    const tx = t();
    return `
      <div class="demo-bar no-print">
        <div class="demo-bar-inner">
          <div class="demo-note">${MS.esc(tx.sampleNote)}</div>
          <div class="demo-controls">
            <div class="demo-group">
              <span class="demo-group-label">${tx.design}</span>
              ${["official", "modern", "signboard", "shelf"]
                .map(
                  (d) => `<button type="button" class="preset-btn ${state.design === d ? "active" : ""}" data-design="${d}" style="text-transform:capitalize;">${d}</button>`
                )
                .join("")}
            </div>
            <div class="demo-divider"></div>
            <div class="demo-group">
              <span class="demo-group-label">${tx.colour}</span>
              ${Object.entries(MS.THEMES)
                .map(
                  ([key, val]) => `<button type="button" class="swatch-btn ${state.colour === key ? "active" : ""}" style="background:${val.primary};" title="${val.label}" data-colour="${key}"></button>`
                )
                .join("")}
            </div>
            <div class="demo-divider"></div>
            <div class="demo-group">
              <button type="button" class="preset-btn ${state.activeStoreKey === "retail" ? "active" : ""}" data-store="retail">${tx.retail}</button>
              <button type="button" class="preset-btn ${state.activeStoreKey === "hospital" ? "active" : ""}" data-store="hospital">${tx.hospital}</button>
            </div>
            <button type="button" class="preset-btn ${ui.view === "admin" ? "active" : ""}" data-go="admin">${tx.ownerLogin}</button>
            <button type="button" class="preset-btn" id="closeDemoBarBtn" title="Hide demo bar">&times;</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDemoToggle() {
    return `
      <button
        type="button"
        class="demo-toggle-fab no-print ${ui.demoBarOpen ? "active" : ""}"
        id="demoToggleBtn"
        title="${ui.demoBarOpen ? "Hide theme bar" : "Theme / Demo options"}"
        aria-label="Toggle demo bar"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <path d="M4 6h16M4 12h16M4 18h16"/>
          <circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/>
          <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/>
          <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>
        </svg>
      </button>
    `;
  }

  function renderHeader(store) {
    const tx = t();
    const name = state.lang === "hi" ? store.nameHi || store.nameEn : store.nameEn;
    if (state.design === "official") {
      const plusSvg = (MS.ICONS.plus || MS.ICONS.capsule).svg;
      return `
        <div class="utility-bar no-print">
          <div class="utility-bar-inner">
            <a class="utility-call" href="tel:${MS.esc(store.phone)}">
              ${MS.OFF_ICONS ? MS.OFF_ICONS.phone : ""} Call ${MS.esc(store.phone)}
            </a>
            <div class="utility-actions">
              <button type="button" class="utility-btn" id="langToggleBtn">${tx.langToggle}</button>
              <button type="button" class="utility-btn" data-go="admin">${state.adminLoggedIn ? "Owner Portal" : tx.login}</button>
            </div>
          </div>
        </div>
        <header class="official-header no-print">
          <div class="official-header-inner">
            <div class="official-brand" data-go="home">
              <div class="official-logo-sq">${plusSvg}</div>
              <span class="official-brand-text">${MS.esc(name)}</span>
            </div>
            <nav class="official-nav">
              <button type="button" class="official-nav-link ${ui.view === "home" ? "active" : ""}" data-go="home">${state.lang === "hi" ? "होम" : "Home"}</button>
              <button type="button" class="official-nav-link ${ui.view === "licence" ? "active" : ""}" data-go="licence">${state.lang === "hi" ? "लाइसेंस विवरण" : "License Details"}</button>
              <button type="button" class="official-nav-link ${ui.view === "pharmacists" ? "active" : ""}" data-go="pharmacists">${state.lang === "hi" ? "पंजीकृत फार्मासिस्ट" : "Registered Pharmacists"}</button>
              <button type="button" class="official-nav-link ${ui.view === "stock" ? "active" : ""}" data-go="stock">${state.lang === "hi" ? "दवाइयां" : "Medicines"}</button>
              <button type="button" class="official-nav-link ${ui.view === "location" ? "active" : ""}" data-go="location">${state.lang === "hi" ? "संपर्क" : "Contact"}</button>
            </nav>
          </div>
        </header>
      `;
    }
    const icon = (MS.ICONS[store.logoIcon] || MS.ICONS.capsule).svg;
    return `
      <header class="site-header no-print">
        <div class="header-top">
          <div class="brand-mark" data-go="home">
            <div class="logo-box">${icon}</div>
            <div class="brand-name">${MS.esc(name)}</div>
          </div>
          <div class="header-actions">
            <button type="button" class="lang-btn" id="langToggleBtn">${tx.langToggle}</button>
            <button type="button" class="login-btn" data-go="admin">${state.adminLoggedIn ? "Owner Portal" : tx.login}</button>
          </div>
        </div>
        <nav class="header-nav">
          <button type="button" class="nav-tab ${ui.view === "home" ? "active" : ""}" data-go="home">${tx.home}</button>
          <button type="button" class="nav-tab ${ui.view === "stock" ? "active" : ""}" data-go="stock">${tx.stock}</button>
          <button type="button" class="nav-tab ${ui.view === "location" ? "active" : ""}" data-go="location">${tx.location}</button>
        </nav>
      </header>
    `;
  }

  function renderFooter(store) {
    const tx = t();
    if (state.design === "official") {
      const plusSvg = (MS.ICONS.plus || MS.ICONS.capsule).svg;
      return `
        <footer class="official-footer no-print">
          <div class="official-footer-grid">
            <div>
              <div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:0.75rem;">
                <div class="official-logo-sq" style="background:#fff; color:var(--primary); width:30px; height:30px;">${plusSvg}</div>
                <strong style="color:#fff; font-size:0.98rem;">${MS.esc(store.nameEn)}</strong>
              </div>
              <p>${state.lang === "hi" ? "सुरक्षित दवाओं और पारदर्शी जानकारी के लिए प्रतिबद्ध एक लाइसेंस प्राप्त फार्मेसी।" : "A licensed pharmacy committed to safe medicines and transparent information."}</p>
            </div>
            <div>
              <h5>${state.lang === "hi" ? "त्वरित लिंक" : "Quick links"}</h5>
              <button type="button" data-go="home">${state.lang === "hi" ? "होम" : "Home"}</button>
              <button type="button" data-go="licence">${state.lang === "hi" ? "लाइसेंस विवरण" : "License Details"}</button>
              <button type="button" data-go="pharmacists">${state.lang === "hi" ? "पंजीकृत फार्मासिस्ट" : "Registered Pharmacists"}</button>
              <button type="button" data-go="stock">${state.lang === "hi" ? "दवाइयां" : "Medicines"}</button>
              <button type="button" data-go="location">${state.lang === "hi" ? "संपर्क" : "Contact"}</button>
            </div>
            <div>
              <h5>${state.lang === "hi" ? "लाइसेंस जानकारी" : "License Information"}</h5>
              <p style="color:#94a3b8; font-size:0.72rem; margin-bottom:0.1rem;">${state.lang === "hi" ? "लाइसेंस नंबर" : "License No."}</p>
              <p style="color:#fff; font-weight:700; margin-bottom:0.45rem;">${MS.esc(store.licence.form20)}</p>
              <button type="button" data-go="licence">${state.lang === "hi" ? "लाइसेंस विवरण देखें" : "View license details"} &rarr;</button>
              <button type="button" data-go="pharmacists">${state.lang === "hi" ? "फार्मासिस्ट जानकारी" : "Pharmacist information"} &rarr;</button>
            </div>
            <div>
              <h5>${state.lang === "hi" ? "संपर्क" : "Contact"}</h5>
              <p>${MS.esc(store.address)}</p>
              <a href="tel:${MS.esc(store.phone)}" style="margin-top:0.35rem; color:#fff;">${MS.esc(store.phone)}</a>
              <p style="margin-top:0.15rem;">${MS.esc(store.email || "contact@pharmacy-demo.in")}</p>
            </div>
          </div>
          <div class="official-footer-bottom">
            <span>Information displayed on this website is maintained by the pharmacy for public transparency and UP FSDA verification.</span>
            <span>${MS.esc(store.nameEn)} &middot; ${MS.formatShortDate(store.lastChecked)}</span>
          </div>
        </footer>
      `;
    }
    return `
      <footer class="site-footer no-print">
        <div class="footer-inner">
          <div>
            <h4>${MS.esc(store.nameEn)}</h4>
            <p>${MS.esc(store.address)}</p>
            <p style="margin-top:0.4rem; color:#64748b;">Licence: ${MS.esc(store.licence.form20)}${store.licence.form21 ? `, ${MS.esc(store.licence.form21)}` : ""}</p>
          </div>
          <div>
            <h4>${state.lang === "hi" ? "पेज" : "Pages"}</h4>
            <button type="button" data-go="home">${tx.home}</button>
            <button type="button" data-go="stock">${tx.stock}</button>
            <button type="button" data-go="location">${tx.location}</button>
            <button type="button" data-go="poster">${tx.printPoster}</button>
          </div>
          <div>
            <h4>${state.lang === "hi" ? "समय और संपर्क" : "Hours & Contact"}</h4>
            <p>${tx.monSat}: ${MS.esc(store.hoursWeekday)}</p>
            <p>${tx.sunday}: ${MS.esc(store.hoursSunday)}</p>
            <a href="tel:${MS.esc(store.phone)}" style="margin-top:0.35rem; color:#e2e8f0;">${MS.esc(store.phone)}</a>
          </div>
        </div>
      </footer>
    `;
  }

  function renderBasketBar() {
    if (ui.view === "admin" || ui.view === "order" || ui.view === "poster" || ui.view === "list" || ui.basket.length === 0) {
      document.body.classList.add("no-basket-pad");
      return "";
    }
    document.body.classList.remove("no-basket-pad");
    const count = ui.basket.reduce((s, b) => s + b.qty, 0);
    const total = ui.basket.reduce((s, b) => s + Number(b.mrp) * b.qty, 0);
    const tx = t();
    return `
      <div class="basket-bar no-print">
        <div class="basket-bar-inner">
          <div>
            <strong>${tx.basket}: ${count}</strong>
            <span style="opacity:0.85; font-size:0.86rem; margin-left:0.4rem;">&#8377;${total.toFixed(2)} ${tx.atMrp}</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" style="background:#fff; color:var(--primary-dark);" data-go="order">${tx.orderBtn} &rarr;</button>
        </div>
      </div>
    `;
  }

  function addToBasket(id) {
    const store = getStore();
    const m = store.medicines.find((x) => x.id === id);
    if (!m || MS.getMedStatus(m) === "out") return;
    const found = ui.basket.find((b) => b.id === id);
    if (found) found.qty += 1;
    else ui.basket.push({ id: m.id, brand: m.brand, mrp: m.mrp, rx: m.rx, qty: 1 });
    toast(`Added ${m.brand}`, "ok");
    render();
  }

  function updateBasket(id, delta) {
    const idx = ui.basket.findIndex((b) => b.id === id);
    if (idx === -1) return;
    ui.basket[idx].qty += delta;
    if (ui.basket[idx].qty <= 0) ui.basket.splice(idx, 1);
    render();
  }

  function render() {
    applyTheme();
    const store = getStore();
    const tx = t();
    document.title = state.lang === "hi" ? store.nameHi || store.nameEn : store.nameEn;

    const ctx = {
      store,
      state,
      t: tx,
      lang: state.lang,
      basket: ui.basket,
      selectedCategory: ui.selectedCategory,
      searchQuery: ui.searchQuery,
      stockSearch: ui.stockSearch,
      stockAvail: ui.stockAvail,
      stockSort: ui.stockSort,
      idCardFlipped: ui.idCardFlipped,
      feedbackOpen: ui.feedbackOpen,
      adminTab: ui.adminTab,
      adminSearch: ui.adminSearch,
      ordersFilter: ui.ordersFilter
    };

    const isOfficial = state.design === "official";
    let mainHtml = "";
    if (ui.view === "home") mainHtml = isOfficial ? MS.renderOfficialHome(ctx) : MS.renderHomeView(ctx);
    else if (ui.view === "licence") mainHtml = MS.renderOfficialLicenseView(ctx);
    else if (ui.view === "pharmacists") mainHtml = MS.renderOfficialPharmacistsView(ctx);
    else if (ui.view === "stock") mainHtml = isOfficial ? MS.renderOfficialStockView(ctx) : MS.renderStockView(ctx);
    else if (ui.view === "location") mainHtml = isOfficial ? MS.renderOfficialContactSection(store, state.lang, true) : MS.renderLocationView(ctx);
    else if (ui.view === "order") mainHtml = MS.renderOrderView(ctx);
    else if (ui.view === "poster") mainHtml = MS.renderPosterView(ctx);
    else if (ui.view === "list") mainHtml = MS.renderPrintListView(ctx);
    else if (ui.view === "admin") {
      mainHtml = state.adminLoggedIn ? MS.renderAdminShell(ctx) : MS.renderAdminLogin(store);
    }

    const showChrome = ui.view !== "admin";
    appEl.innerHTML = `
      ${renderDemoBar()}
      ${showChrome ? renderHeader(store) : ""}
      <main>${mainHtml}</main>
      ${showChrome && ui.view !== "poster" && ui.view !== "list" ? renderFooter(store) : ""}
      ${renderBasketBar()}
      ${renderDemoToggle()}
    `;

    bindEvents(store);
  }

  function bindEvents(store) {
    // Demo bar tiny toggle button
    const demoToggleBtn = document.getElementById("demoToggleBtn");
    if (demoToggleBtn) {
      demoToggleBtn.addEventListener("click", () => {
        ui.demoBarOpen = !ui.demoBarOpen;
        render();
      });
    }
    const closeDemoBarBtn = document.getElementById("closeDemoBarBtn");
    if (closeDemoBarBtn) {
      closeDemoBarBtn.addEventListener("click", () => {
        ui.demoBarOpen = false;
        render();
      });
    }

    // Demo bar controls
    document.querySelectorAll("[data-design]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.design = btn.dataset.design;
        if (ui.view !== "home") ui.view = "home";
        persist();
        render();
      });
    });

    document.querySelectorAll("[data-colour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.colour = btn.dataset.colour;
        persist();
        render();
      });
    });

    document.querySelectorAll("[data-store]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeStoreKey = btn.dataset.store;
        ui.basket = [];
        ui.selectedCategory = "All";
        ui.searchQuery = "";
        ui.stockSearch = "";
        persist();
        render();
      });
    });

    // Navigation
    document.querySelectorAll("[data-go]").forEach((el) => {
      el.addEventListener("click", () => {
        ui.view = el.dataset.go;
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      });
    });

    // Language toggle
    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "en" ? "hi" : "en";
        persist();
        render();
      });
    }

    // Category chips
    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.selectedCategory = btn.dataset.cat;
        render();
      });
    });

    // Basket actions
    document.querySelectorAll("[data-basket-add]").forEach((b) =>
      b.addEventListener("click", () => addToBasket(b.dataset.basketAdd))
    );
    document.querySelectorAll("[data-basket-inc]").forEach((b) =>
      b.addEventListener("click", () => updateBasket(b.dataset.basketInc, 1))
    );
    document.querySelectorAll("[data-basket-dec]").forEach((b) =>
      b.addEventListener("click", () => updateBasket(b.dataset.basketDec, -1))
    );

    // Hero autocomplete search
    const heroInput = document.getElementById("heroSearchInput");
    const heroDrop = document.getElementById("heroSearchDropdown");
    const heroGo = document.getElementById("heroSearchGo");
    if (heroInput && heroDrop) {
      const updateDrop = () => {
        const q = heroInput.value.trim();
        ui.searchQuery = q;
        if (!q) { heroDrop.style.display = "none"; return; }
        const ql = q.toLowerCase();
        const matches = store.medicines.filter(
          (m) => m.brand.toLowerCase().includes(ql) || m.generic.toLowerCase().includes(ql)
        ).slice(0, 6);
        const hi = (txt) => {
          const safe = MS.esc(txt);
          const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
          return safe.replace(re, `<mark class="search-highlight">$1</mark>`);
        };
        if (!matches.length) {
          heroDrop.innerHTML = `<div class="search-item" style="color:var(--muted);">No medicine found for "${MS.esc(q)}".</div>`;
        } else {
          heroDrop.innerHTML = matches.map((m) => {
            const st = MS.getMedStatus(m);
            return `
              <div class="search-item">
                <div>
                  <div style="font-weight:700; font-size:0.9rem;">${hi(m.brand)}</div>
                  <div style="font-size:0.78rem; color:var(--muted);">${hi(m.generic)} &middot; &#8377;${Number(m.mrp).toFixed(2)}</div>
                </div>
                <div style="display:flex; align-items:center; gap:0.45rem;">
                  <span class="stock-pill ${st === "in" ? "pill-in" : st === "low" ? "pill-low" : "pill-out"}">${st === "in" ? t().inStock : st === "low" ? t().lowStock : t().outOfStock}</span>
                  ${st !== "out" ? `<button type="button" class="btn btn-sm btn-soft" data-drop-add="${MS.esc(m.id)}">+ ${t().add}</button>` : ""}
                </div>
              </div>
            `;
          }).join("");
        }
        heroDrop.style.display = "block";
        heroDrop.querySelectorAll("[data-drop-add]").forEach((btn) => {
          btn.addEventListener("click", () => addToBasket(btn.dataset.dropAdd));
        });
      };
      heroInput.addEventListener("input", updateDrop);
      if (heroGo) {
        heroGo.addEventListener("click", () => {
          ui.stockSearch = heroInput.value;
          ui.view = "stock";
          render();
        });
      }
    }

    // Stock page search + Official table filters
    const stockSearchEl = document.getElementById("stockPageSearch");
    if (stockSearchEl) {
      stockSearchEl.addEventListener("input", (e) => {
        ui.stockSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("stockPageSearch");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }
    const stockAvailEl = document.getElementById("stockAvailFilter");
    if (stockAvailEl) {
      stockAvailEl.addEventListener("change", (e) => {
        ui.stockAvail = e.target.value;
        render();
      });
    }
    const stockSortEl = document.getElementById("stockSortSelect");
    if (stockSortEl) {
      stockSortEl.addEventListener("change", (e) => {
        ui.stockSort = e.target.value;
        render();
      });
    }
    const stockApplyEl = document.getElementById("stockSearchApplyBtn");
    if (stockApplyEl) {
      stockApplyEl.addEventListener("click", () => {
        const s = document.getElementById("stockPageSearch");
        if (s) ui.stockSearch = s.value;
        render();
      });
    }

    // Tactile ID Card & Stamp
    document.querySelectorAll("[data-flip-id]").forEach((b) =>
      b.addEventListener("click", () => {
        ui.idCardFlipped = !ui.idCardFlipped;
        const el = document.getElementById("pharmIdFlipper");
        if (el) el.classList.toggle("flipped", ui.idCardFlipped);
      })
    );

    const copyRegBtn = document.getElementById("copyRegBtn");
    if (copyRegBtn) {
      copyRegBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(store.pharmacist.regNumber).catch(() => {});
        toast(`Copied ${store.pharmacist.regNumber}`, "ok");
      });
    }

    const pressStampBtn = document.getElementById("pressStampBtn");
    if (pressStampBtn) {
      pressStampBtn.addEventListener("click", () => {
        const st = document.getElementById("licenceStamp");
        if (!st) return;
        st.classList.remove("animate");
        void st.offsetWidth;
        st.classList.add("animate");
      });
    }

    // vCard / Address / QR Download
    const saveContactBtn = document.getElementById("saveContactBtn");
    if (saveContactBtn) {
      saveContactBtn.addEventListener("click", () => {
        MS.downloadVCard(store);
        toast("Contact (.vcf) saved", "ok");
      });
    }

    const copyAddrBtn = document.getElementById("copyAddrBtn");
    if (copyAddrBtn) {
      copyAddrBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(store.address).catch(() => {});
        toast("Address copied", "ok");
      });
    }

    const dlQrBtn = document.getElementById("downloadQrBtn");
    if (dlQrBtn) {
      dlQrBtn.addEventListener("click", async () => {
        await MS.downloadQrPng(window.location.href.split("#")[0], "store-qr.png");
        toast("QR code saved", "ok");
      });
    }

    // Feedback form
    const fbToggle = document.getElementById("toggleFeedbackBtn");
    if (fbToggle) {
      fbToggle.addEventListener("click", () => {
        ui.feedbackOpen = !ui.feedbackOpen;
        render();
      });
    }
    const fbForm = document.getElementById("feedbackForm");
    if (fbForm) {
      fbForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(fbForm);
        store.messages = store.messages || [];
        store.messages.unshift({
          id: "MSG-" + Date.now(),
          createdAt: new Date().toISOString(),
          type: fd.get("type") || "feedback",
          name: fd.get("name") || "Anonymous",
          phone: fd.get("phone") || "",
          text: fd.get("text"),
          done: false
        });
        persist();
        ui.feedbackOpen = false;
        toast("Message sent to store owner!", "ok");
        render();
      });
    }

    // Checkout form
    const coForm = document.getElementById("checkoutForm");
    if (coForm) {
      coForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(coForm);
        const total = ui.basket.reduce((s, b) => s + Number(b.mrp) * b.qty, 0);
        const id = "ORD-" + Math.floor(1000 + Math.random() * 9000);
        store.orders = store.orders || [];
        store.orders.unshift({
          id,
          createdAt: new Date().toISOString(),
          status: "open",
          customerName: fd.get("customerName"),
          customerPhone: fd.get("customerPhone"),
          fulfilment: fd.get("fulfilment"),
          note: fd.get("note"),
          amount: total,
          items: ui.basket.map((b) => ({ ...b }))
        });
        ui.basket = [];
        persist();
        toast(`Order ${id} sent to Owner Portal!`, "ok");
        ui.view = "home";
        render();
      });
    }

    // ---------------- Admin Events ----------------
    const loginForm = document.getElementById("adminLoginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.adminLoggedIn = true;
        persist();
        toast("Welcome to Owner Portal", "ok");
        render();
      });
    }

    const logoutBtn = document.getElementById("adminLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        state.adminLoggedIn = false;
        persist();
        ui.view = "home";
        render();
      });
    }

    document.querySelectorAll("[data-admin-tab]").forEach((btn) =>
      btn.addEventListener("click", () => {
        ui.adminTab = btn.dataset.adminTab;
        render();
      })
    );

    const verifyBtn = document.getElementById("verifyListBtn");
    if (verifyBtn) {
      verifyBtn.addEventListener("click", () => {
        store.lastChecked = new Date().toISOString();
        persist();
        toast("Stock list marked verified today!", "ok");
        render();
      });
    }

    const adminSearchEl = document.getElementById("adminStockSearch");
    if (adminSearchEl) {
      adminSearchEl.addEventListener("input", (e) => {
        ui.adminSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("adminStockSearch");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }

    document.querySelectorAll("[data-toggle-avail]").forEach((chk) =>
      chk.addEventListener("change", () => {
        const m = store.medicines.find((x) => x.id === chk.dataset.toggleAvail);
        if (!m) return;
        m.available = chk.checked;
        if (chk.checked && Number(m.qty) <= 0) m.qty = 20;
        persist();
        render();
      })
    );

    document.querySelectorAll("[data-qty-inc]").forEach((b) =>
      b.addEventListener("click", () => {
        const m = store.medicines.find((x) => x.id === b.dataset.qtyInc);
        if (m) { m.qty = Number(m.qty) + 1; m.available = true; persist(); render(); }
      })
    );
    document.querySelectorAll("[data-qty-dec]").forEach((b) =>
      b.addEventListener("click", () => {
        const m = store.medicines.find((x) => x.id === b.dataset.qtyDec);
        if (m) { m.qty = Math.max(0, Number(m.qty) - 1); if (m.qty === 0) m.available = false; persist(); render(); }
      })
    );

    document.querySelectorAll("[data-del-med]").forEach((b) =>
      b.addEventListener("click", () => {
        store.medicines = store.medicines.filter((x) => x.id !== b.dataset.delMed);
        persist();
        toast("Medicine removed");
        render();
      })
    );

    // Add tab: Tap what you sell
    document.querySelectorAll("[data-tap-add]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const item = MS.TAP_TO_ADD_CATALOG[Number(btn.dataset.tapAdd)];
        if (!item) return;
        const exists = store.medicines.some((m) => m.brand.toLowerCase() === item.brand.toLowerCase());
        if (exists) { toast(`${item.brand} already in stock`); return; }
        store.medicines.unshift({
          ...item,
          id: "tap_" + Date.now(),
          qty: 30,
          available: true
        });
        store.lastChecked = new Date().toISOString();
        persist();
        toast(`Added ${item.brand}`, "ok");
        render();
      })
    );

    // Add tab: Quick multi-line add
    const bulkForm = document.getElementById("quickBulkForm");
    if (bulkForm) {
      bulkForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(bulkForm);
        const lines = String(fd.get("lines") || "").split("\n").map((l) => l.trim()).filter(Boolean);
        const cat = fd.get("category") || "Fever & pain";
        const rx = Boolean(fd.get("rx"));
        lines.forEach((line, i) => {
          const parts = line.split(",");
          const brand = parts[0].trim();
          const mrp = Number((parts[1] || "0").trim()) || 0;
          store.medicines.unshift({
            id: "q_" + Date.now() + "_" + i,
            brand,
            generic: brand,
            mfg: "Standard",
            pack: "1 Strip",
            qty: 25,
            mrp,
            ptr: Math.round(mrp * 0.72 * 100) / 100,
            ptc: mrp,
            category: cat,
            rx,
            available: true
          });
        });
        store.lastChecked = new Date().toISOString();
        persist();
        toast(`Added ${lines.length} medicine(s)`, "ok");
        ui.adminTab = "stock";
        render();
      });
    }

    // Add tab: CSV upload
    const csvInput = document.getElementById("adminCsvInput");
    if (csvInput) {
      csvInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const rows = MS.parseCsvText(await file.text());
        if (!rows.length) { toast("No valid rows found in CSV", "err"); return; }
        store.medicines = [...rows, ...store.medicines];
        store.lastChecked = new Date().toISOString();
        persist();
        toast(`Imported ${rows.length} medicines from CSV`, "ok");
        ui.adminTab = "stock";
        render();
      });
    }

    const dlSample = document.getElementById("downloadSampleCsv");
    if (dlSample) {
      dlSample.addEventListener("click", () => {
        const sample = [
          "Brand,Salt,Company,Pack,Qty,MRP,PTR,PTC,Category,Rx",
          "Dolo 650,Paracetamol 650mg,Micro Labs,15 Tabs,150,33.75,24.50,30.00,Fever & pain,no",
          "Augmentin 625,Amoxycillin + Clavulanic,GSK,10 Tabs,40,201.00,145.00,185.00,Antibiotics,yes"
        ].join("\n");
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([sample], { type: "text/csv" }));
        a.download = "sample-stock.csv";
        a.click();
      });
    }

    // Orders tab
    document.querySelectorAll("[data-orders-filter]").forEach((b) =>
      b.addEventListener("click", () => { ui.ordersFilter = b.dataset.ordersFilter; render(); })
    );
    const tOrd = document.getElementById("toggleOrdersOn");
    if (tOrd) tOrd.addEventListener("change", () => { store.ordersEnabled = tOrd.checked; persist(); toast("Updated order setting"); });
    const tDel = document.getElementById("toggleDeliveryOn");
    if (tDel) tDel.addEventListener("change", () => { store.deliveryEnabled = tDel.checked; persist(); toast("Updated delivery setting"); });
    const dNote = document.getElementById("deliveryNoteInput");
    if (dNote) dNote.addEventListener("change", () => { store.deliveryNote = dNote.value; persist(); });

    document.querySelectorAll("[data-order-amount]").forEach((inp) =>
      inp.addEventListener("change", () => {
        const o = store.orders.find((x) => x.id === inp.dataset.orderAmount);
        if (o) { o.amount = Number(inp.value || 0); persist(); toast("Updated order amount"); }
      })
    );
    document.querySelectorAll("[data-order-status]").forEach((b) =>
      b.addEventListener("click", () => {
        const [id, status] = b.dataset.orderStatus.split("|");
        const o = store.orders.find((x) => x.id === id);
        if (o) { o.status = status; persist(); toast(`Order marked ${status}`, "ok"); render(); }
      })
    );

    // Details tab
    document.querySelectorAll("[data-pick-design]").forEach((b) =>
      b.addEventListener("click", () => { state.design = b.dataset.pickDesign; persist(); render(); })
    );
    document.querySelectorAll("[data-pick-colour]").forEach((b) =>
      b.addEventListener("click", () => { state.colour = b.dataset.pickColour; persist(); render(); })
    );
    document.querySelectorAll("[data-pick-icon]").forEach((b) =>
      b.addEventListener("click", () => { store.logoIcon = b.dataset.pickIcon; persist(); render(); })
    );

    const heroPhotoInp = document.getElementById("heroPhotoInput");
    if (heroPhotoInp) {
      heroPhotoInp.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        store.heroPhoto = await MS.compressImage(file, 1000);
        persist();
        toast("Hero photo updated", "ok");
      });
    }
    const pharmPhotoInp = document.getElementById("pharmPhotoInput");
    if (pharmPhotoInp) {
      pharmPhotoInp.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        store.pharmacist.photo = await MS.compressImage(file, 360);
        persist();
        toast("Pharmacist photo updated", "ok");
      });
    }

    const detailsForm = document.getElementById("adminDetailsForm");
    if (detailsForm) {
      detailsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(detailsForm);
        store.nameEn = fd.get("nameEn");
        store.nameHi = fd.get("nameHi");
        store.phone = fd.get("phone");
        store.whatsapp = String(fd.get("whatsapp") || "").replace(/\D/g, "");
        store.address = fd.get("address");
        store.landmark = fd.get("landmark");
        store.noticeBanner = fd.get("noticeBanner");
        store.hoursWeekday = fd.get("hoursWeekday");
        store.hoursSunday = fd.get("hoursSunday");
        store.showQty = Boolean(fd.get("showQty"));
        store.showMrp = Boolean(fd.get("showMrp"));
        store.showPtrPtc = Boolean(fd.get("showPtrPtc"));
        store.licence.form20 = fd.get("form20");
        store.licence.form21 = fd.get("form21");
        store.licence.holderName = fd.get("holderName");
        store.licence.validUpto = fd.get("validUpto");
        store.pharmacist.name = fd.get("pharmName");
        store.pharmacist.qualification = fd.get("pharmQual");
        store.pharmacist.regNumber = fd.get("pharmReg");
        persist();
        toast("All store details saved!", "ok");
        render();
      });
    }

    // Website tab
    document.querySelectorAll("[data-msg-done]").forEach((b) =>
      b.addEventListener("click", () => {
        const m = store.messages.find((x) => x.id === b.dataset.msgDone);
        if (m) { m.done = true; persist(); render(); }
      })
    );

    const resetBtn = document.getElementById("resetDemoBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!confirm("Reset all demo changes back to default sample data?")) return;
        const fresh = MS.resetDemo();
        Object.assign(state, fresh);
        ui.basket = [];
        toast("Demo data reset", "ok");
        render();
      });
    }
  }

  render();
})();
