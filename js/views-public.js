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
