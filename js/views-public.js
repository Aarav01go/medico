window.MS = window.MS || {};

MS.renderMedCard = function (m, store, t, lang, basket) {
  const st = MS.getMedStatus(m);
  const inBasket = basket.find((b) => b.id === m.id);
  const qtyInBasket = inBasket ? inBasket.qty : 0;
  const pillCls = st === "in" ? "pill-in" : st === "low" ? "pill-low" : "pill-out";
  const pillText =
    st === "in"
      ? t.inStock
      : st === "low"
      ? `${t.lowStock}${store.showQty ? `, ${m.qty} ${t.leftSuffix}` : ""}`
      : t.outOfStock;
  const showPtr = store.showPtrPtc || store.type === "hospital";
  const savePct =
    m.mrp > 0 && m.ptc > 0 && m.ptc < m.mrp
      ? Math.round(((m.mrp - m.ptc) / m.mrp) * 100)
      : 0;

  return `
    <article class="med-card ${m.rx ? "rx-card" : ""} ${st === "out" ? "out-card" : ""}">
      <div>
        <div class="med-top">
          <div>
            <div class="med-brand">${MS.esc(m.brand)}</div>
            <div class="med-salt">${MS.esc(m.generic)}</div>
            <div class="med-meta">${MS.esc(m.mfg)} &middot; ${MS.esc(m.pack)}</div>
          </div>
          <span class="stock-pill ${pillCls}">${MS.esc(pillText)}</span>
        </div>
        ${m.rx ? `<span class="rx-tag">&#9415; ${MS.esc(t.rxNeeded)}</span>` : ""}
      </div>

      ${
        showPtr
          ? `<div class="ptr-box">
               <span><strong>${t.ptrLabel}:</strong> &#8377;${Number(m.ptr || 0).toFixed(2)}</span>
               <span><strong>${t.ptcLabel}:</strong> &#8377;${Number(m.ptc || 0).toFixed(2)}</span>
               ${savePct > 0 ? `<span class="savings-badge">-${savePct}%</span>` : ""}
             </div>`
          : ""
      }

      <div class="med-bottom">
        <div>
          ${
            store.showMrp
              ? `<div class="price-mrp">&#8377;${Number(m.mrp || 0).toFixed(2)}</div>
                 <div class="price-sub">${t.mrpLabel}${store.showQty && st === "in" ? ` &middot; ${m.qty} ${t.leftSuffix}` : ""}</div>`
              : `<div class="price-sub">${MS.esc(m.category)}</div>`
          }
        </div>
        ${
          store.ordersEnabled && st !== "out"
            ? qtyInBasket > 0
              ? `<div class="qty-stepper">
                   <button type="button" data-basket-dec="${MS.esc(m.id)}">&minus;</button>
                   <span>${qtyInBasket}</span>
                   <button type="button" data-basket-inc="${MS.esc(m.id)}">+</button>
                 </div>`
              : `<button type="button" class="btn btn-sm btn-soft" data-basket-add="${MS.esc(m.id)}">+ ${t.add}</button>`
            : ""
        }
      </div>
    </article>
  `;
};

MS.renderSearchBox = function (t, queryValue) {
  return `
    <div class="search-wrap" id="heroSearchWrap">
      <div class="search-bar">
        <input
          type="text"
          id="heroSearchInput"
          value="${MS.esc(queryValue || "")}"
          placeholder="${MS.esc(t.searchPlaceholder)}"
          autocomplete="off"
        />
        <button type="button" class="btn btn-primary btn-sm" id="heroSearchGo">${t.searchBtn}</button>
      </div>
      <div class="search-dropdown" id="heroSearchDropdown" style="display:none;"></div>
    </div>
  `;
};

MS.renderTrustStrip = function (store, t) {
  const avail = store.medicines.filter((m) => MS.getMedStatus(m) !== "out").length;
  return `
    <div class="trust-strip">
      <div class="trust-item">
        <div class="trust-icon">&#128196;</div>
        <div>
          <div class="trust-title">${t.trustLicence}</div>
          <div class="trust-sub">${MS.esc(store.licence.form20)}</div>
        </div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">&#9877;&#65039;</div>
        <div>
          <div class="trust-title">${t.trustPharmacist}</div>
          <div class="trust-sub">${MS.esc(store.pharmacist.name)}</div>
        </div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">&#9989;</div>
        <div>
          <div class="trust-title">${t.trustChecked}</div>
          <div class="trust-sub">${avail}/${store.medicines.length} &middot; ${MS.formatShortDate(store.lastChecked)}</div>
        </div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">&#128241;</div>
        <div>
          <div class="trust-title">${t.trustFsda}</div>
          <div class="trust-sub">${store.type === "hospital" ? "PTR / PTC Listed" : "QR & Weekly List"}</div>
        </div>
      </div>
    </div>
  `;
};

MS.renderHomeView = function (ctx) {
  const { store, state, t, lang, basket } = ctx;
  const storeName = lang === "hi" ? store.nameHi || store.nameEn : store.nameEn;
  const tagline = lang === "hi" ? store.taglineHi || store.taglineEn : store.taglineEn;
  const hrs = MS.getOpenProgress(store);
  const heroBg = store.heroPhoto || "assets/hero-shelf.jpg";
  const pageUrl = window.location.href.split("#")[0];
  const qrUrl = MS.getQrUrl(pageUrl, 260);
  const design = state.design || "modern";

  let heroHtml = "";
  if (design === "modern") {
    heroHtml = `
      <section class="hero-modern" style="background-image:url('${MS.esc(heroBg)}');">
        <div class="hero-modern-inner">
          <div>
            <span class="hero-eyebrow">&#9679; ${lang === "hi" ? hrs.labelHi : hrs.labelEn}</span>
            <h1 class="hero-title">${MS.esc(storeName)}</h1>
            <p class="hero-sub">${MS.esc(tagline)}</p>
            ${MS.renderSearchBox(t, ctx.searchQuery)}
          </div>
          ${
            store.ordersEnabled
              ? `<div class="order-home-card">
                   <h3 style="font-size:1.1rem; font-weight:800; color:var(--primary-dark);">${t.orderFromHome}</h3>
                   <div class="order-steps">
                     <div class="order-step"><span class="step-num">1</span><span>${t.orderStep1}</span></div>
                     <div class="order-step"><span class="step-num">2</span><span>${t.orderStep2}</span></div>
                     <div class="order-step"><span class="step-num">3</span><span>${t.orderStep3}</span></div>
                   </div>
                   <div style="display:flex; gap:0.5rem; margin-top:1rem; flex-wrap:wrap;">
                     <button class="btn btn-primary btn-sm" data-go="stock">${t.viewAllStock}</button>
                     <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/${MS.esc(store.whatsapp)}">${t.whatsapp}</a>
                   </div>
                 </div>`
              : ""
          }
        </div>
      </section>
      ${MS.renderTrustStrip(store, t)}
    `;
  } else if (design === "signboard") {
    heroHtml = `
      <div class="hero-signboard-wrap">
        <div class="signboard-frame">
          <div style="font-size:0.78rem; letter-spacing:0.08em; text-transform:uppercase; opacity:0.85; font-weight:700;">
            ${t.trustFsda} &middot; ${MS.esc(store.licence.form20)}
          </div>
          <h1 class="hero-title" style="margin-top:0.35rem;">${MS.esc(store.nameEn)}</h1>
          <div class="signboard-name-hi">${MS.esc(store.nameHi)}</div>
          <p style="opacity:0.9; font-size:0.9rem; margin-top:0.5rem;">${MS.esc(store.address)}</p>
          <div style="margin-top:0.55rem;">
            <span class="hero-eyebrow" style="margin:0;">&#9679; ${lang === "hi" ? hrs.labelHi : hrs.labelEn}</span>
          </div>
          <div class="signboard-actions">
            <a class="btn btn-ghost-white" href="tel:${MS.esc(store.phone)}">&#128222; ${t.callStore}</a>
            <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/${MS.esc(store.whatsapp)}">${t.whatsapp}</a>
            <button class="btn btn-ghost-white" data-go="location">&#128205; ${t.getDirections}</button>
          </div>
          <div style="max-width:560px; margin:0 auto;">${MS.renderSearchBox(t, ctx.searchQuery)}</div>
        </div>
      </div>
      ${MS.renderTrustStrip(store, t)}
    `;
  } else {
    // Shelf preset: compact, search & categories right on top
    heroHtml = `
      <section class="hero-shelf">
        <div class="hero-shelf-inner">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <h1 style="font-size:1.65rem; font-weight:800; color:var(--primary-dark);">${MS.esc(storeName)}</h1>
              <p style="font-size:0.9rem; color:var(--text-2);">${MS.esc(tagline)}</p>
            </div>
            <span class="stock-pill ${hrs.isOpen ? "pill-in" : "pill-out"}">&#9679; ${lang === "hi" ? hrs.labelHi : hrs.labelEn}</span>
          </div>
          ${MS.renderSearchBox(t, ctx.searchQuery)}
        </div>
      </section>
      ${MS.renderTrustStrip(store, t)}
    `;
  }

  const featuredMeds = store.medicines.filter((m) =>
    ctx.selectedCategory === "All" ? true : m.category === ctx.selectedCategory
  ).slice(0, 8);

  const servicesHtml = (store.services || [])
    .map((key) => MS.SERVICES_CATALOG.find((sv) => sv.key === key))
    .filter(Boolean)
    .map(
      (sv) => `
      <div class="service-card">
        <div class="service-icon">${sv.icon}</div>
        <div>
          <div style="font-weight:700; font-size:0.92rem;">${MS.esc(lang === "hi" ? sv.hi : sv.en)}</div>
          <div style="font-size:0.8rem; color:var(--muted); margin-top:0.15rem;">${MS.esc(lang === "hi" ? sv.descHi : sv.descEn)}</div>
        </div>
      </div>
    `
    )
    .join("");

  return `
    ${store.noticeBanner ? `<div class="notice-bar">${MS.esc(store.noticeBanner)}</div>` : ""}
    ${heroHtml}

    <div class="container">
      <!-- Featured Medicines -->
      <section class="section">
        <div class="section-header-row">
          <div>
            <h2 class="section-heading">${t.browseMedicines}</h2>
            ${
              store.type === "hospital"
                ? `<p style="font-size:0.84rem; color:var(--primary-dark); font-weight:600; margin-top:0.2rem;">${t.hospitalNotice}</p>`
                : ""
            }
          </div>
          <button class="btn btn-secondary btn-sm" data-go="stock">${t.viewAllStock} (${store.medicines.length}) &rarr;</button>
        </div>

        <div class="chips-row" style="margin-bottom:1rem;">
          ${MS.CATEGORIES.map(
            (cat) => `
            <button type="button" class="chip ${ctx.selectedCategory === cat ? "active" : ""}" data-cat="${MS.esc(cat)}">
              ${MS.esc(lang === "hi" ? MS.CAT_HI[cat] || cat : cat)}
            </button>
          `
          ).join("")}
        </div>

        <div class="med-grid">
          ${
            featuredMeds.length
              ? featuredMeds.map((m) => MS.renderMedCard(m, store, t, lang, basket)).join("")
              : `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted);">No medicines in this category.</div>`
          }
        </div>
      </section>
    </div>

    <!-- Tactile Licence & Pharmacist Trust Band -->
    <section class="trust-band" id="licence">
      <div class="trust-band-inner">
        <h2 style="font-size:clamp(1.3rem, 2.5vw, 1.65rem); font-weight:800;">${t.licenceHeading}</h2>
        <p style="opacity:0.85; font-size:0.9rem; margin-top:0.2rem;">
          ${t.checkedOn}: ${MS.formatDate(store.lastChecked)}
        </p>

        <div class="trust-band-grid">
          <!-- Drug Licence Certificate Card -->
          <div class="cert-card">
            <div class="cert-inner-border">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; flex-wrap:wrap; border-bottom:1px solid #e2e8f0; padding-bottom:0.75rem;">
                  <div>
                    <div style="font-size:0.72rem; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; color:var(--primary);">${t.trustFsda}</div>
                    <h3 style="font-size:1.2rem; font-weight:800; margin-top:0.15rem;">${t.licenceDetails}</h3>
                  </div>
                  <button type="button" class="btn btn-sm btn-secondary" id="pressStampBtn">${t.pressStamp}</button>
                </div>

                <div class="cert-grid" style="margin-top:1rem;">
                  <div>
                    <div class="cert-label">${t.form20}</div>
                    <div class="cert-val">${MS.esc(store.licence.form20)}</div>
                  </div>
                  <div>
                    <div class="cert-label">${t.form21}</div>
                    <div class="cert-val">${MS.esc(store.licence.form21 || "—")}</div>
                  </div>
                  <div>
                    <div class="cert-label">${t.holderName}</div>
                    <div class="cert-val">${MS.esc(store.licence.holderName)}</div>
                  </div>
                  <div>
                    <div class="cert-label">${t.validUpto}</div>
                    <div class="cert-val">${MS.esc(store.licence.validUpto)}</div>
                  </div>
                  <div style="grid-column:1/-1;">
                    <div class="cert-label">${t.holderAddress}</div>
                    <div class="cert-val">${MS.esc(store.licence.holderAddress)}</div>
                  </div>
                </div>
              </div>

              <div style="font-size:0.76rem; color:#64748b; padding-right:7rem;">
                ${MS.esc(store.address)}
              </div>
            </div>
            <div class="ink-stamp animate" id="licenceStamp">
              <span>Verified</span>
              <span style="font-size:0.78rem; margin:2px 0;">UP FSDA</span>
              <span>Compliant</span>
            </div>
          </div>

          <!-- Flippable 3D Pharmacist Lanyard ID Card -->
          <div class="id-card-perspective">
            <div class="lanyard-clip"></div>
            <div class="id-card-flipper ${ctx.idCardFlipped ? "flipped" : ""}" id="pharmIdFlipper">
              <div class="id-face">
                <div class="id-header">${t.regPharmacist}</div>
                <div class="id-body">
                  <img class="id-photo" src="${MS.esc(store.pharmacist.photo)}" alt="${MS.esc(store.pharmacist.name)}" />
                  <div style="font-size:1.1rem; font-weight:800;">${MS.esc(store.pharmacist.name)}</div>
                  <div style="font-size:0.84rem; color:var(--primary); font-weight:700;">${MS.esc(store.pharmacist.qualification)}</div>
                  <div class="id-reg-box">${MS.esc(store.pharmacist.regNumber)}</div>
                  <div style="display:flex; gap:0.45rem; flex-wrap:wrap; justify-content:center; margin-top:0.35rem;">
                    <button type="button" class="btn btn-sm btn-secondary" id="copyRegBtn">${t.copyRegNo}</button>
                    <button type="button" class="btn btn-sm btn-soft" data-flip-id>${t.turnCard}</button>
                  </div>
                </div>
              </div>

              <div class="id-face id-face-back">
                <div style="font-weight:800; color:var(--primary-dark);">${MS.esc(storeName)}</div>
                <img src="${qrUrl}" alt="Verification QR" style="width:142px; height:142px; border:1px solid var(--border); border-radius:10px; padding:6px;" />
                <div style="font-size:0.78rem; color:var(--muted);">${t.scanVerify}</div>
                <button type="button" class="btn btn-sm btn-primary" data-flip-id>${t.turnBack}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="container">
      <!-- At Our Counter -->
      ${
        servicesHtml
          ? `<section class="section">
               <h2 class="section-heading" style="margin-bottom:1rem;">${t.atOurCounter}</h2>
               <div class="services-grid">${servicesHtml}</div>
             </section>`
          : ""
      }

      <!-- Visit the Store + QR Save Card -->
      <section class="section-tight grid-2">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <h2 class="section-heading">${t.visitStore}</h2>
            <span class="stock-pill ${hrs.isOpen ? "pill-in" : "pill-out"}">&#9679; ${lang === "hi" ? hrs.labelHi : hrs.labelEn}</span>
          </div>
          <div class="hours-track"><div class="hours-fill ${hrs.isOpen ? "" : "closed"}" style="width:${hrs.pct}%;"></div></div>
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--muted); margin-bottom:1rem;">
            <span>${hrs.startLabel}</span>
            <span>${hrs.endLabel}</span>
          </div>
          <div style="font-size:0.9rem; display:grid; gap:0.45rem; margin-bottom:1.1rem;">
            <div>&#128205; <strong>${MS.esc(store.address)}</strong> ${store.landmark ? `<span style="color:var(--muted);">(${MS.esc(store.landmark)})</span>` : ""}</div>
            <div>&#128338; ${t.monSat}: <strong>${MS.esc(store.hoursWeekday)}</strong> &middot; ${t.sunday}: <strong>${MS.esc(store.hoursSunday)}</strong></div>
            <div>&#128222; ${MS.esc(store.phone)}</div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            <a class="btn btn-primary btn-sm" href="tel:${MS.esc(store.phone)}">${t.callStore}</a>
            <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/${MS.esc(store.whatsapp)}">${t.whatsapp}</a>
            <button type="button" class="btn btn-secondary btn-sm" data-go="location">${t.getDirections}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="saveContactBtn">${t.saveContact} (.vcf)</button>
          </div>
        </div>

        <div class="card qr-card-row">
          <div class="qr-frame"><img src="${qrUrl}" alt="Store QR Code" /></div>
          <div>
            <h3 style="font-size:1.05rem; font-weight:800;">${t.saveWebsite}</h3>
            <p style="font-size:0.82rem; color:var(--muted); margin-top:0.25rem;">${t.saveWebsiteDesc}</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.45rem; justify-content:center;">
            <button type="button" class="btn btn-primary btn-sm" id="downloadQrBtn">${t.downloadQr}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-go="poster">${t.printPoster}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-go="list">${t.printList}</button>
          </div>
        </div>
      </section>

      <!-- Feedback or Complaint -->
      <section class="card" style="margin-bottom:1rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <h2 style="font-size:1.1rem; font-weight:800;">${t.feedbackHeading}</h2>
            <p style="font-size:0.84rem; color:var(--muted);">${t.feedbackDesc}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="toggleFeedbackBtn">${t.writeToUs}</button>
        </div>

        <form id="feedbackForm" style="display:${ctx.feedbackOpen ? "grid" : "none"}; gap:0.85rem; margin-top:1rem; padding-top:1rem; border-top:1px solid var(--border);">
          <div style="display:flex; gap:1rem;">
            <label style="font-size:0.86rem; font-weight:600; display:flex; align-items:center; gap:0.35rem;">
              <input type="radio" name="type" value="feedback" checked /> ${t.feedback}
            </label>
            <label style="font-size:0.86rem; font-weight:600; display:flex; align-items:center; gap:0.35rem;">
              <input type="radio" name="type" value="complaint" /> ${t.complaint}
            </label>
          </div>
          <div class="form-group">
            <label>${t.message} *</label>
            <textarea name="text" class="form-control" rows="3" required placeholder="Write your message..."></textarea>
          </div>
          <div class="form-grid">
            <div class="form-group">
              <label>${t.yourName}</label>
              <input name="name" class="form-control" type="text" />
            </div>
            <div class="form-group">
              <label>${t.yourMobile}</label>
              <input name="phone" class="form-control" type="tel" />
            </div>
          </div>
          <div>
            <button type="submit" class="btn btn-primary btn-sm">${t.sendMessage}</button>
          </div>
        </form>
      </section>
    </div>
  `;
};

MS.renderStockView = function (ctx) {
  const { store, t, lang, basket } = ctx;
  const availCount = store.medicines.filter((m) => MS.getMedStatus(m) !== "out").length;
  const q = (ctx.stockSearch || "").trim().toLowerCase();
  const filtered = store.medicines.filter((m) => {
    const matchCat = ctx.selectedCategory === "All" || m.category === ctx.selectedCategory;
    const matchQ =
      !q ||
      m.brand.toLowerCase().includes(q) ||
      m.generic.toLowerCase().includes(q) ||
      m.mfg.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return `
    <div class="container" style="padding-top:1.5rem;">
      <div class="section-header-row">
        <div>
          <h1 class="section-heading">${t.stock}</h1>
          <p style="font-size:0.88rem; color:var(--muted); margin-top:0.2rem;">
            <strong>${availCount} of ${store.medicines.length}</strong> ${t.availableSummary} &middot; ${t.checkedOn} ${MS.formatDate(store.lastChecked)}
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-go="list">${t.printList}</button>
      </div>

      ${store.type === "hospital" ? `<div class="card" style="background:var(--primary-soft); border-color:var(--primary-light); font-size:0.86rem; font-weight:600; color:var(--primary-dark);">${t.hospitalNotice}</div>` : ""}

      <div style="display:grid; gap:0.85rem;">
        <input
          type="text"
          id="stockPageSearch"
          class="form-control"
          value="${MS.esc(ctx.stockSearch || "")}"
          placeholder="${MS.esc(t.searchPlaceholder)}"
          style="padding:0.75rem 1rem; font-size:0.95rem;"
        />
        <div class="chips-row">
          ${MS.CATEGORIES.map(
            (cat) => `
            <button type="button" class="chip ${ctx.selectedCategory === cat ? "active" : ""}" data-cat="${MS.esc(cat)}">
              ${MS.esc(lang === "hi" ? MS.CAT_HI[cat] || cat : cat)}
            </button>
          `
          ).join("")}
        </div>
      </div>

      <div class="med-grid" style="margin-bottom:2rem;">
        ${
          filtered.length
            ? filtered.map((m) => MS.renderMedCard(m, store, t, lang, basket)).join("")
            : `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted); padding:2rem;">No matching medicines found.</div>`
        }
      </div>
    </div>
  `;
};

MS.renderLocationView = function (ctx) {
  const { store, t, lang } = ctx;
  const hrs = MS.getOpenProgress(store);
  const pageUrl = window.location.href.split("#")[0];
  const qrUrl = MS.getQrUrl(pageUrl, 260);

  return `
    <div class="container" style="padding-top:1.5rem;">
      <h1 class="section-heading">${t.location}</h1>
      <div class="grid-2" style="margin-bottom:2rem;">
        <div class="card" style="display:grid; gap:1rem;">
          <div>
            <span class="stock-pill ${hrs.isOpen ? "pill-in" : "pill-out"}">&#9679; ${lang === "hi" ? hrs.labelHi : hrs.labelEn}</span>
            <h2 style="font-size:1.25rem; font-weight:800; margin-top:0.5rem;">${MS.esc(lang === "hi" ? store.nameHi : store.nameEn)}</h2>
            <p style="font-size:0.92rem; color:var(--text-2); margin-top:0.25rem;">${MS.esc(store.address)}</p>
            ${store.landmark ? `<p style="font-size:0.84rem; color:var(--muted);">${MS.esc(store.landmark)}</p>` : ""}
          </div>

          <div>
            <div class="hours-track"><div class="hours-fill ${hrs.isOpen ? "" : "closed"}" style="width:${hrs.pct}%;"></div></div>
            <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:var(--muted);">
              <span>${hrs.startLabel}</span>
              <span>${hrs.endLabel}</span>
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <tbody>
                <tr><td><strong>${t.monSat}</strong></td><td>${MS.esc(store.hoursWeekday)}</td></tr>
                <tr><td><strong>${t.sunday}</strong></td><td>${MS.esc(store.hoursSunday)}</td></tr>
                <tr><td><strong>Phone</strong></td><td>${MS.esc(store.phone)}</td></tr>
                <tr><td><strong>${t.form20}</strong></td><td>${MS.esc(store.licence.form20)}</td></tr>
              </tbody>
            </table>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="${MS.esc(store.mapUrl)}">Open in Google Maps</a>
            <button type="button" class="btn btn-secondary btn-sm" id="copyAddrBtn">${t.copyAddress}</button>
            <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/${MS.esc(store.whatsapp)}">${t.whatsapp}</a>
            <button type="button" class="btn btn-secondary btn-sm" id="saveContactBtn">${t.saveContact} (.vcf)</button>
          </div>
        </div>

        <div class="card qr-card-row" style="justify-content:center;">
          <div class="qr-frame"><img src="${qrUrl}" alt="QR Code" /></div>
          <h3 style="font-size:1rem; font-weight:800;">${t.saveWebsite}</h3>
          <p style="font-size:0.82rem; color:var(--muted);">${t.saveWebsiteDesc}</p>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center;">
            <button type="button" class="btn btn-primary btn-sm" id="downloadQrBtn">${t.downloadQr}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-go="poster">${t.printPoster}</button>
          </div>
        </div>
      </div>
    </div>
  `;
};

MS.renderOrderView = function (ctx) {
  const { store, t, basket } = ctx;
  const total = basket.reduce((s, b) => s + Number(b.mrp) * b.qty, 0);

  return `
    <div class="container" style="padding-top:1.5rem; max-width:820px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <h1 class="section-heading">${t.yourOrder}</h1>
        <button type="button" class="btn btn-secondary btn-sm" data-go="stock">+ Add more medicines</button>
      </div>

      ${
        basket.length === 0
          ? `<div class="card" style="text-align:center; padding:2.5rem;">
               <p style="color:var(--muted); margin-bottom:1rem;">Your basket is empty.</p>
               <button type="button" class="btn btn-primary" data-go="stock">${t.viewAllStock}</button>
             </div>`
          : `<form id="checkoutForm" class="grid-2" style="align-items:start; margin-bottom:2rem;">
               <div class="card" style="display:grid; gap:0.85rem;">
                 <h3 style="font-size:1rem; font-weight:800;">Selected medicines (${basket.reduce((a, b) => a + b.qty, 0)})</h3>
                 ${basket
                   .map(
                     (item) => `
                   <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding:0.65rem 0; border-bottom:1px solid var(--border);">
                     <div>
                       <strong>${MS.esc(item.brand)}</strong>
                       ${item.rx ? `<span class="rx-tag" style="margin-left:0.3rem;">${t.rxNeeded}</span>` : ""}
                       <div style="font-size:0.78rem; color:var(--muted);">&#8377;${Number(item.mrp).toFixed(2)} &times; ${item.qty} = <strong>&#8377;${(item.mrp * item.qty).toFixed(2)}</strong></div>
                     </div>
                     <div class="qty-stepper">
                       <button type="button" data-basket-dec="${MS.esc(item.id)}">&minus;</button>
                       <span>${item.qty}</span>
                       <button type="button" data-basket-inc="${MS.esc(item.id)}">+</button>
                     </div>
                   </div>
                 `
                   )
                   .join("")}

                 <div style="display:grid; gap:0.5rem; margin-top:0.5rem;">
                   <label style="font-size:0.86rem; font-weight:600; display:flex; align-items:center; gap:0.45rem;">
                     <input type="radio" name="fulfilment" value="pickup" checked /> ${t.collectShop}
                   </label>
                   ${
                     store.deliveryEnabled
                       ? `<label style="font-size:0.86rem; font-weight:600; display:flex; align-items:center; gap:0.45rem;">
                            <input type="radio" name="fulfilment" value="delivery" /> ${t.homeDelivery} <span style="color:var(--muted); font-weight:400;">(${MS.esc(store.deliveryNote)})</span>
                          </label>`
                       : ""
                   }
                 </div>

                 <div class="form-group">
                   <label>Your name *</label>
                   <input class="form-control" name="customerName" required placeholder="Full name" />
                 </div>
                 <div class="form-group">
                   <label>Mobile number *</label>
                   <input class="form-control" name="customerPhone" type="tel" required placeholder="10-digit mobile number" />
                 </div>
                 <div class="form-group">
                   <label>Note for the store (optional)</label>
                   <textarea class="form-control" name="note" rows="2" placeholder="Pickup time, delivery address, or prescription note..."></textarea>
                 </div>
               </div>

               <div class="card" style="display:grid; gap:0.85rem;">
                 <h3 style="font-size:1rem; font-weight:800;">Order summary</h3>
                 <div style="display:flex; justify-content:space-between; font-size:0.95rem;">
                   <span>Estimated total (${t.atMrp})</span>
                   <strong>&#8377;${total.toFixed(2)}</strong>
                 </div>
                 <div style="padding:0.7rem; background:var(--primary-soft); border-radius:9px; font-size:0.8rem; color:var(--primary-dark);">
                   <strong>${t.noOnlinePay}.</strong> ${t.payNote}
                 </div>
                 <button type="submit" class="btn btn-primary" style="width:100%;">${t.placeOrder}</button>
                 <div style="font-size:0.75rem; color:var(--muted); text-align:center;">
                   Sent directly to the Owner Portal &amp; ready to share on WhatsApp.
                 </div>
               </div>
             </form>`
      }
    </div>
  `;
};

MS.renderPosterView = function (ctx) {
  const { store, t } = ctx;
  const pageUrl = window.location.href.split("#")[0];
  const qrUrl = MS.getQrUrl(pageUrl, 420);

  return `
    <div class="container" style="padding-top:1.25rem;">
      <div class="no-print" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
        <button type="button" class="btn btn-secondary btn-sm" data-go="home">&larr; ${t.backToHome}</button>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="downloadQrBtn">${t.downloadQr}</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">Print poster</button>
        </div>
      </div>

      <div class="poster-sheet">
        <div style="font-size:0.8rem; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; opacity:0.88;">
          UP FSDA Compliant &middot; Digital Store Portal
        </div>
        <h1 style="font-size:2rem; font-weight:800; margin-top:0.35rem;">${MS.esc(store.nameHi || store.nameEn)}</h1>
        <div style="font-size:1.25rem; font-weight:700; opacity:0.94;">${MS.esc(store.nameEn)}</div>
        <p style="font-size:0.88rem; opacity:0.85; margin-top:0.4rem;">${MS.esc(store.address)}</p>

        <div class="poster-qr-card">
          <img src="${qrUrl}" alt="Counter QR Poster" />
          <div style="font-size:1rem; font-weight:800; margin-top:0.75rem; color:var(--primary-dark);">
            स्कैन करके दवा देखें और ऑर्डर करें
          </div>
          <div style="font-size:0.82rem; color:var(--muted); margin-top:0.2rem;">
            Medicine list, online order, drug licence &amp; pharmacist
          </div>
        </div>

        <div style="display:grid; gap:0.3rem; font-size:0.88rem; opacity:0.95;">
          <div><strong>Drug Licence:</strong> ${MS.esc(store.licence.form20)} ${store.licence.form21 ? ` / ${MS.esc(store.licence.form21)}` : ""}</div>
          <div><strong>Pharmacist:</strong> ${MS.esc(store.pharmacist.name)} (${MS.esc(store.pharmacist.regNumber)})</div>
          <div><strong>Phone / WhatsApp:</strong> ${MS.esc(store.phone)}</div>
        </div>
      </div>
    </div>
  `;
};

MS.renderPrintListView = function (ctx) {
  const { store, t } = ctx;
  const showPtr = store.showPtrPtc || store.type === "hospital";

  return `
    <div class="container" style="padding-top:1.25rem;">
      <div class="no-print" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
        <button type="button" class="btn btn-secondary btn-sm" data-go="home">&larr; ${t.backToHome}</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">Print list</button>
      </div>

      <div class="print-list-sheet">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; border-bottom:2px solid var(--primary); padding-bottom:0.85rem; margin-bottom:1rem;">
          <div>
            <h1 style="font-size:1.35rem; font-weight:800;">${MS.esc(store.nameEn)}</h1>
            <div style="font-size:0.84rem; color:var(--text-2);">${MS.esc(store.address)}</div>
          </div>
          <div style="text-align:right; font-size:0.82rem;">
            <div><strong>DL:</strong> ${MS.esc(store.licence.form20)}</div>
            <div><strong>RPh:</strong> ${MS.esc(store.pharmacist.name)} (${MS.esc(store.pharmacist.regNumber)})</div>
            <div><strong>Checked:</strong> ${MS.formatDate(store.lastChecked)}</div>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Salt / Generic</th>
                <th>Company</th>
                <th>Availability</th>
                ${showPtr ? `<th>PTR (&#8377;)</th><th>PTC (&#8377;)</th>` : ""}
                <th>MRP (&#8377;)</th>
              </tr>
            </thead>
            <tbody>
              ${store.medicines
                .map((m) => {
                  const st = MS.getMedStatus(m);
                  return `
                    <tr>
                      <td><strong>${MS.esc(m.brand)}</strong>${m.rx ? " <small style='color:#dc2626;'>(Rx)</small>" : ""}</td>
                      <td>${MS.esc(m.generic)}</td>
                      <td>${MS.esc(m.mfg)}</td>
                      <td>${st === "in" ? "In stock" : st === "low" ? `Low (${m.qty})` : "Out of stock"}</td>
                      ${showPtr ? `<td>&#8377;${Number(m.ptr || 0).toFixed(2)}</td><td>&#8377;${Number(m.ptc || 0).toFixed(2)}</td>` : ""}
                      <td>&#8377;${Number(m.mrp || 0).toFixed(2)}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

/* ================================================================
   OFFICIAL PHARMACY PORTAL VIEWS (Exact Reference: P S Pharmacy Reel)
   ================================================================ */
MS.OFF_ICONS = {
  shield: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  user: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
  bldg: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`
};

MS.getPharmacistsList = function (store) {
  if (Array.isArray(store.pharmacists) && store.pharmacists.length) return store.pharmacists;
  return [{
    name: store.pharmacist.name,
    qualification: store.pharmacist.qualification,
    status: "Currently Appointed",
    regNumber: store.pharmacist.regNumber,
    authority: store.pharmacist.authority || "Uttar Pradesh Pharmacy Council",
    updatedOn: store.lastChecked,
    photo: store.pharmacist.photo
  }];
};

MS.renderOfficialLicenseCard = function (store, licNo, licType, titleLabel, lang) {
  const lic = store.licence;
  return `
    <div class="off-license-split">
      <div class="off-lic-left">
        <div>
          <div class="off-lic-shield">${MS.OFF_ICONS.shield}</div>
          <h3>${MS.esc(titleLabel)}</h3>
          <div class="off-lic-no-sm">License No. ${MS.esc(licNo)}</div>
        </div>
        <div class="off-lic-valid-pill">${lang === "hi" ? "वैधता: " : "Valid until "}${MS.esc(lic.validUpto)}</div>
      </div>

      <div class="off-lic-right">
        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.bldg} ${lang === "hi" ? "फार्मेसी का नाम" : "Name of the Pharmacy"}</div>
          <div class="off-meta-val">${MS.esc(store.nameEn)}</div>
        </div>
        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.doc} ${lang === "hi" ? "लाइसेंस नंबर" : "Pharmacy License Number"}</div>
          <div class="off-meta-val">${MS.esc(licNo)}</div>
        </div>

        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.user} ${lang === "hi" ? "लाइसेंस धारक" : "License Holder Name"}</div>
          <div class="off-meta-val">${MS.esc(lic.holderName)}</div>
        </div>
        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.pin} ${lang === "hi" ? "लाइसेंस परिसर का पता" : "Address of Licensed Premises"}</div>
          <div class="off-meta-val">${MS.esc(store.address)}</div>
        </div>

        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.doc} ${lang === "hi" ? "लाइसेंस प्रकार" : "License Type"}</div>
          <div class="off-meta-val">${MS.esc(licType)}</div>
        </div>
        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.bldg} ${lang === "hi" ? "जारी करने वाला प्राधिकरण" : "Issuing Authority"}</div>
          <div class="off-meta-val">${MS.esc(lic.issuingAuthority || "Government of Uttar Pradesh, Food Safety And Drug Administration")}</div>
        </div>

        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.cal} ${lang === "hi" ? "जारी तिथि" : "Issue Date"}</div>
          <div class="off-meta-val">${MS.esc(lic.issueDate || "12 Apr 2024")}</div>
        </div>
        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.cal} ${lang === "hi" ? "वैधता / समाप्ति" : "License Expiry / Validity"}</div>
          <div class="off-meta-val">${MS.esc(lic.validUpto)}</div>
        </div>

        <div class="off-meta-item">
          <div class="off-meta-label">${MS.OFF_ICONS.cal} ${lang === "hi" ? "अंतिम अपडेट" : "Last Updated"}</div>
          <div class="off-meta-val">${MS.formatShortDate(store.lastChecked)}</div>
        </div>
      </div>
    </div>
  `;
};

MS.renderOfficialPharmacistsGrid = function (store, lang) {
  const list = MS.getPharmacistsList(store);
  return `
    <div class="off-pharm-grid">
      ${list.map((ph) => `
        <article class="off-pharm-card">
          <img class="off-pharm-photo" src="${MS.esc(ph.photo)}" alt="${MS.esc(ph.name)}" />
          <div class="off-pharm-info">
            <div class="off-pharm-name">${MS.esc(ph.name)}</div>
            <div class="off-pharm-deg">${MS.esc(ph.qualification)}</div>
            <span class="off-appointed-pill">
              <span class="off-appointed-dot"></span>
              ${lang === "hi" ? "वर्तमान में नियुक्त" : MS.esc(ph.status || "Currently Appointed")}
            </span>
            <div class="off-pharm-meta">
              <div>
                <div class="off-meta-label">${lang === "hi" ? "रजिस्ट्रेशन नंबर" : "Registration No"}</div>
                <div class="off-meta-val" style="font-size:0.82rem;">${MS.esc(ph.regNumber)}</div>
              </div>
              <div>
                <div class="off-meta-label">${lang === "hi" ? "पंजीकरण प्राधिकरण" : "Registration Authority"}</div>
                <div class="off-meta-val" style="font-size:0.82rem;">${MS.esc(ph.authority || "Uttar Pradesh Pharmacy Council")}</div>
              </div>
              <div>
                <div class="off-meta-label">${lang === "hi" ? "जानकारी अपडेट" : "Information Updated"}</div>
                <div class="off-meta-val" style="font-size:0.8rem;">${MS.formatShortDate(ph.updatedOn || store.lastChecked)}</div>
              </div>
            </div>
          </div>
        </article>
      `).join("")}
    </div>
  `;
};

MS.renderOfficialContactSection = function (store, lang, includeBreadcrumb) {
  return `
    <section class="off-section-cream">
      <div class="off-container">
        ${includeBreadcrumb ? `<div class="off-breadcrumb"><button type="button" data-go="home">${lang === "hi" ? "होम" : "Home"}</button> / ${lang === "hi" ? "संपर्क" : "Contact"}</div>` : ""}
        <h2 class="off-sec-title">${lang === "hi" ? "संपर्क जानकारी" : "Contact Information"}</h2>
        <p class="off-sec-sub">${lang === "hi" ? "किसी भी जानकारी या सत्यापन के लिए फार्मेसी से सीधे संपर्क करें" : "Reach the pharmacy for enquiries or to verify any information shown on this website"}</p>

        <div class="off-contact-grid">
          <div class="off-contact-item">
            <div class="off-contact-ico">${MS.OFF_ICONS.bldg}</div>
            <div>
              <div class="off-meta-label">${lang === "hi" ? "फार्मेसी" : "Pharmacy"}</div>
              <div class="off-meta-val">${MS.esc(store.nameEn)}</div>
            </div>
          </div>
          <div class="off-contact-item">
            <div class="off-contact-ico">${MS.OFF_ICONS.phone}</div>
            <div>
              <div class="off-meta-label">${lang === "hi" ? "संपर्क नंबर" : "Contact Number"}</div>
              <div class="off-meta-val"><a href="tel:${MS.esc(store.phone)}" style="color:var(--text);">${MS.esc(store.phone)}</a></div>
            </div>
          </div>
          <div class="off-contact-item">
            <div class="off-contact-ico">${MS.OFF_ICONS.pin}</div>
            <div>
              <div class="off-meta-label">${lang === "hi" ? "लाइसेंस परिसर का पता" : "Licensed Premises Address"}</div>
              <div class="off-meta-val">${MS.esc(store.address)}</div>
            </div>
          </div>
          <div class="off-contact-item">
            <div class="off-contact-ico">${MS.OFF_ICONS.mail}</div>
            <div>
              <div class="off-meta-label">${lang === "hi" ? "ईमेल पता" : "Email Address"}</div>
              <div class="off-meta-val">${MS.esc(store.email || "contact@pharmacy-demo.in")}</div>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-top:1.75rem;">
          <a class="off-blue-btn" href="tel:${MS.esc(store.phone)}">${lang === "hi" ? "कॉल करें" : "Call Store"}</a>
          <a class="btn btn-whatsapp btn-sm" style="border-radius:8px; padding:0.6rem 1.15rem;" target="_blank" rel="noopener" href="https://wa.me/${MS.esc(store.whatsapp)}">${lang === "hi" ? "व्हाट्सएप" : "WhatsApp"}</a>
          <a class="off-ghost-pill" style="border-radius:8px;" target="_blank" rel="noopener" href="${MS.esc(store.mapUrl)}">${lang === "hi" ? "गूगल मैप" : "Open in Maps"}</a>
          <button type="button" class="off-ghost-pill" style="border-radius:8px;" id="saveContactBtn">${lang === "hi" ? "संपर्क सेव करें" : "Save Contact (.vcf)"}</button>
          <button type="button" class="off-ghost-pill" style="border-radius:8px;" data-go="poster">${lang === "hi" ? "QR पोस्टर प्रिंट करें" : "Print QR Poster"}</button>
        </div>
      </div>
    </section>
  `;
};

MS.renderOfficialHome = function (ctx) {
  const { store, t, lang } = ctx;
  const storeName = lang === "hi" ? store.nameHi || store.nameEn : store.nameEn;
  const subtitle = lang === "hi" ? store.taglineHi || store.taglineEn : store.taglineEn;
  const phCount = MS.getPharmacistsList(store).length;
  const plusSvg = (MS.ICONS.plus || MS.ICONS.capsule).svg;
  const licCount = store.licence.form21 ? 2 : 1;

  return `
    ${store.noticeBanner ? `<div class="notice-bar">${MS.esc(store.noticeBanner)}</div>` : ""}

    <!-- 2-Column Hero matching reference reel -->
    <section class="off-hero">
      <div class="off-hero-inner">
        <div>
          <h1 class="off-hero-title">
            ${lang === "hi"
              ? "फार्मेसी लाइसेंस और पंजीकृत फार्मासिस्ट जानकारी"
              : "Pharmacy License &amp; Registered Pharmacist Information"}
          </h1>
          <p class="off-hero-sub">${MS.esc(subtitle)}</p>

          <div class="off-search-label">${lang === "hi" ? "जांचें कि आपकी दवा स्टॉक में है या नहीं" : "Check if your medicine is in stock"}</div>
          <div class="off-pill-search" id="heroSearchWrap">
            <div class="off-pill-bar">
              <input
                type="text"
                id="heroSearchInput"
                value="${MS.esc(ctx.searchQuery || "")}"
                placeholder="${lang === "hi" ? "दवा का नाम लिखें..." : "Type a medicine name..."}"
                autocomplete="off"
              />
              <button type="button" class="off-green-btn" id="heroSearchGo">
                ${MS.OFF_ICONS.search} ${t.searchBtn}
              </button>
            </div>
            <div class="search-dropdown" id="heroSearchDropdown" style="display:none;"></div>
          </div>

          <div class="off-quick-pills">
            <button type="button" class="off-ghost-pill" data-go="licence">${MS.OFF_ICONS.doc} ${lang === "hi" ? "लाइसेंस विवरण देखें" : "View License Details"}</button>
            <button type="button" class="off-ghost-pill" data-go="pharmacists">${MS.OFF_ICONS.user} ${lang === "hi" ? "फार्मासिस्ट विवरण देखें" : "View Pharmacist Details"}</button>
          </div>
          <div class="off-updated-note">${lang === "hi" ? "जानकारी अंतिम बार अपडेट:" : "Information last updated on"} ${MS.formatShortDate(store.lastChecked)}</div>
        </div>

        <!-- Signature Blue-Bordered Store License Card -->
        <div class="off-id-badge">
          <div class="off-id-badge-top">
            <div class="off-id-badge-logo">${plusSvg}</div>
            <div class="off-id-badge-name">${MS.esc(storeName)}</div>
          </div>
          <div class="off-id-badge-body">
            <div class="off-id-row">
              <div class="off-id-ico">${MS.OFF_ICONS.shield}</div>
              <div>
                <div class="off-id-label">${lang === "hi" ? "लाइसेंस नंबर" : "License No."}</div>
                <div class="off-id-val">${MS.esc(store.licence.form20)}</div>
              </div>
            </div>
            <div class="off-id-row">
              <div class="off-id-ico">${MS.OFF_ICONS.cal}</div>
              <div>
                <div class="off-id-label">${lang === "hi" ? "वैधता" : "Validity"}</div>
                <div class="off-id-val">${lang === "hi" ? "वैध: " : "Valid until "}${MS.esc(store.licence.validUpto)}</div>
              </div>
            </div>
            <div class="off-id-row">
              <div class="off-id-ico">${MS.OFF_ICONS.user}</div>
              <div>
                <div class="off-id-label">${lang === "hi" ? "ड्यूटी पर पंजीकृत फार्मासिस्ट" : "Registered pharmacists on duty"}</div>
                <div class="off-id-val">${phCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Curved Blue Wave Divider -->
    <div class="off-wave-wrap">
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,12 Q420,86 920,42 T1440,32 L1440,70 L0,70 Z" fill="#fbf8f1"/>
        <path d="M0,12 Q420,86 920,42 T1440,32" fill="none" stroke="var(--primary)" stroke-width="5"/>
      </svg>
    </div>

    <!-- Pharmacy License Details Section -->
    <section class="off-section-cream">
      <div class="off-container">
        <h2 class="off-sec-title">${lang === "hi" ? "फार्मेसी लाइसेंस विवरण" : "Pharmacy License Details"}</h2>
        <p class="off-sec-sub">${lang === "hi" ? "हमारे लाइसेंस प्राप्त परिसर की आधिकारिक लाइसेंस जानकारी" : "Official license information for our licensed premises"}</p>
        ${MS.renderOfficialLicenseCard(
          store,
          store.licence.form20,
          store.licence.licenceType || "Drugs & Cosmetic License (Form 20)",
          lang === "hi" ? "प्राथमिक फार्मेसी लाइसेंस" : "Primary Pharmacy License",
          lang
        )}
        <button type="button" class="off-text-link" data-go="licence">
          ${lang === "hi" ? `सभी ${licCount} लाइसेंस रिकॉर्ड देखें` : `View all ${licCount} license records`} &rarr;
        </button>
      </div>
    </section>

    <!-- Registered Pharmacists Section -->
    <section class="off-section-cool">
      <div class="off-container">
        <h2 class="off-sec-title">${lang === "hi" ? "हमारी फार्मेसी में नियुक्त पंजीकृत फार्मासिस्ट" : "Registered Pharmacists Appointed at Our Pharmacy"}</h2>
        <p class="off-sec-sub">${lang === "hi" ? "लाइसेंस प्राप्त परिसर में वर्तमान में नियुक्त फार्मासिस्ट" : "Pharmacists currently appointed at the licensed premises"}</p>
        ${MS.renderOfficialPharmacistsGrid(store, lang)}
      </div>
    </section>

    <!-- Contact Information Section -->
    ${MS.renderOfficialContactSection(store, lang, false)}
  `;
};

MS.renderOfficialLicenseView = function (ctx) {
  const { store, lang } = ctx;
  return `
    <section class="off-section-cream" style="min-height:60vh;">
      <div class="off-container">
        <div class="off-breadcrumb"><button type="button" data-go="home">${lang === "hi" ? "होम" : "Home"}</button> / ${lang === "hi" ? "लाइसेंस विवरण" : "License Details"}</div>
        <h1 class="off-sec-title">${lang === "hi" ? "फार्मेसी लाइसेंस विवरण" : "Pharmacy License Details"}</h1>
        <p class="off-sec-sub">${lang === "hi" ? "यूपी एफएसडीए के तहत पंजीकृत सभी सक्रिय ड्रग लाइसेंस रिकॉर्ड" : "All active drug license records registered under UP FSDA"}</p>
        ${MS.renderOfficialLicenseCard(store, store.licence.form20, store.licence.licenceType || "Drugs & Cosmetic License (Form 20)", lang === "hi" ? "प्राथमिक फार्मेसी लाइसेंस (फॉर्म 20)" : "Primary Pharmacy License", lang)}
        ${store.licence.form21 ? MS.renderOfficialLicenseCard(store, store.licence.form21, store.licence.licenceType2 || "Drugs & Cosmetic License (Form 21)", lang === "hi" ? "द्वितीयक फार्मेसी लाइसेंस (फॉर्म 21)" : "Secondary Pharmacy License", lang) : ""}
        <div style="margin-top:1.5rem; display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button type="button" class="off-blue-btn" data-go="stock">${lang === "hi" ? "दवा स्टॉक देखें" : "View Medicines Stock"}</button>
          <button type="button" class="off-ghost-pill" style="border-radius:8px;" data-go="poster">${lang === "hi" ? "QR पोस्टर प्रिंट करें" : "Print Counter QR Poster"}</button>
        </div>
      </div>
    </section>
  `;
};

MS.renderOfficialPharmacistsView = function (ctx) {
  const { store, lang } = ctx;
  return `
    <section class="off-section-cool" style="min-height:60vh;">
      <div class="off-container">
        <div class="off-breadcrumb"><button type="button" data-go="home">${lang === "hi" ? "होम" : "Home"}</button> / ${lang === "hi" ? "पंजीकृत फार्मासिस्ट" : "Registered Pharmacists"}</div>
        <h1 class="off-sec-title">${lang === "hi" ? "हमारी फार्मेसी में नियुक्त पंजीकृत फार्मासिस्ट" : "Registered Pharmacists Appointed at Our Pharmacy"}</h1>
        <p class="off-sec-sub">${lang === "hi" ? "उत्तर प्रदेश फार्मेसी काउंसिल द्वारा सत्यापित" : "Verified under Uttar Pradesh Pharmacy Council"}</p>
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:1rem 2rem 2rem; margin-top:1.5rem;">
          ${MS.renderOfficialPharmacistsGrid(store, lang)}
        </div>
      </div>
    </section>
  `;
};

MS.renderOfficialStockView = function (ctx) {
  const { store, t, lang, basket } = ctx;
  const q = (ctx.stockSearch || "").trim().toLowerCase();
  const availFilter = ctx.stockAvail || "all";
  const sortBy = ctx.stockSort || "name";
  const showPtr = store.showPtrPtc || store.type === "hospital";

  let rows = store.medicines.filter((m) => {
    const st = MS.getMedStatus(m);
    const okAvail = availFilter === "all" || st === availFilter;
    const okQ = !q || m.brand.toLowerCase().includes(q) || m.generic.toLowerCase().includes(q) || m.mfg.toLowerCase().includes(q);
    return okAvail && okQ;
  });

  if (sortBy === "name") rows.sort((a, b) => a.brand.localeCompare(b.brand));
  else if (sortBy === "mrp_asc") rows.sort((a, b) => Number(a.mrp) - Number(b.mrp));
  else if (sortBy === "mrp_desc") rows.sort((a, b) => Number(b.mrp) - Number(a.mrp));
  else if (sortBy === "qty_desc") rows.sort((a, b) => Number(b.qty) - Number(a.qty));

  return `
    <section class="off-section-white" style="min-height:65vh;">
      <div class="off-container">
        <div class="off-breadcrumb"><button type="button" data-go="home">${lang === "hi" ? "होम" : "Home"}</button> / ${lang === "hi" ? "दवाइयां" : "Medicines"}</div>

        <div class="off-med-toolbar">
          <div>
            <label class="off-field-label">${lang === "hi" ? "दवा खोजें" : "Search medicine"}</label>
            <input type="text" id="stockPageSearch" class="off-input" value="${MS.esc(ctx.stockSearch || "")}" placeholder="${lang === "hi" ? "जैसे: Dolo, syrup, injection" : "e.g. Calpol, syrup, injection"}" />
          </div>
          <div>
            <label class="off-field-label">${lang === "hi" ? "उपलब्धता" : "Availability"}</label>
            <select id="stockAvailFilter" class="off-select">
              <option value="all" ${availFilter === "all" ? "selected" : ""}>All</option>
              <option value="in" ${availFilter === "in" ? "selected" : ""}>In stock</option>
              <option value="low" ${availFilter === "low" ? "selected" : ""}>Limited stock</option>
              <option value="out" ${availFilter === "out" ? "selected" : ""}>Out of stock</option>
            </select>
          </div>
          <div>
            <label class="off-field-label">${lang === "hi" ? "क्रमबद्ध करें" : "Sort by"}</label>
            <select id="stockSortSelect" class="off-select">
              <option value="name" ${sortBy === "name" ? "selected" : ""}>Name (A–Z)</option>
              <option value="qty_desc" ${sortBy === "qty_desc" ? "selected" : ""}>Quantity (High–Low)</option>
              <option value="mrp_asc" ${sortBy === "mrp_asc" ? "selected" : ""}>MRP (Low–High)</option>
              <option value="mrp_desc" ${sortBy === "mrp_desc" ? "selected" : ""}>MRP (High–Low)</option>
            </select>
          </div>
          <button type="button" class="off-blue-btn" id="stockSearchApplyBtn">${t.searchBtn}</button>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin:0.65rem 0 0.85rem;">
          <div style="font-size:0.78rem; color:#64748b; font-weight:600;">
            ${rows.length} of ${store.medicines.length} medicines &middot; Last updated ${MS.formatShortDate(store.lastChecked)}
          </div>
          <button type="button" class="off-ghost-pill" style="padding:0.3rem 0.7rem; font-size:0.76rem; border-radius:7px;" data-go="list">${t.printList}</button>
        </div>

        <div class="off-med-table-wrap">
          <table class="off-med-table">
            <thead>
              <tr>
                <th>${lang === "hi" ? "दवा" : "Medicine"}</th>
                <th>${lang === "hi" ? "उपलब्धता" : "Availability"}</th>
                <th class="off-num">${lang === "hi" ? "मात्रा" : "Quantity"}</th>
                <th class="off-num">MRP</th>
                ${showPtr ? `<th class="off-num">${lang === "hi" ? "खरीद दर (PTR)" : "Purchase rate"}</th><th class="off-num">${lang === "hi" ? "रोगी दर (PTC)" : "PTC"}</th>` : ""}
                ${store.ordersEnabled ? `<th class="off-num">${lang === "hi" ? "ऑर्डर" : "Order"}</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${rows.length
                ? rows.map((m) => {
                    const st = MS.getMedStatus(m);
                    const lbl = st === "in" ? "In stock" : st === "low" ? "Limited stock" : "Out of stock";
                    const inB = basket.find((b) => b.id === m.id);
                    return `
                      <tr>
                        <td>
                          <div class="off-med-name-cell">${MS.esc(m.brand)} ${m.rx ? `<span style="color:#dc2626; font-size:0.7rem; font-weight:700;">(Rx)</span>` : ""}</div>
                          <div class="off-med-salt-cell">${MS.esc(m.generic)} &middot; ${MS.esc(m.pack)}</div>
                        </td>
                        <td><span class="off-avail"><span class="off-dot ${st}"></span>${lbl}</span></td>
                        <td class="off-num">${Number(m.qty || 0)}</td>
                        <td class="off-num">&#8377;${Number(m.mrp || 0).toFixed(2)}</td>
                        ${showPtr ? `<td class="off-num">&#8377;${Number(m.ptr || 0).toFixed(2)}</td><td class="off-num">&#8377;${Number(m.ptc || 0).toFixed(2)}</td>` : ""}
                        ${store.ordersEnabled
                          ? `<td class="off-num">
                               ${st === "out"
                                 ? `<span style="color:#94a3b8; font-size:0.76rem;">—</span>`
                                 : inB
                                   ? `<div class="qty-stepper" style="display:inline-flex;">
                                        <button type="button" data-basket-dec="${MS.esc(m.id)}">&minus;</button>
                                        <span>${inB.qty}</span>
                                        <button type="button" data-basket-inc="${MS.esc(m.id)}">+</button>
                                      </div>`
                                   : `<button type="button" class="btn btn-sm btn-soft" data-basket-add="${MS.esc(m.id)}">+ ${t.add}</button>`}
                             </td>`
                          : ""}
                      </tr>
                    `;
                  }).join("")
                : `<tr><td colspan="7" style="text-align:center; padding:2rem; color:#64748b;">No matching medicines found.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
};
