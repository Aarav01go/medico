window.MS = window.MS || {};

MS.renderAdminLogin = function (store) {
  return `
    <div class="auth-wrap">
      <div class="auth-card">
        <div style="text-align:center; margin-bottom:1.25rem;">
          <div class="logo-box" style="margin:0 auto 0.75rem; width:46px; height:46px;">
            ${(MS.ICONS[store.logoIcon] || MS.ICONS.capsule).svg}
          </div>
          <h1 style="font-size:1.35rem; font-weight:800;">Owner Admin Portal</h1>
          <p style="font-size:0.86rem; color:var(--muted); margin-top:0.2rem;">
            ${MS.esc(store.nameEn)} &middot; Temporary browser-saved demo
          </p>
        </div>

        <form id="adminLoginForm" style="display:grid; gap:0.85rem;">
          <div class="form-group">
            <label>Mobile number or username</label>
            <input class="form-control" value="owner" required />
          </div>
          <div class="form-group">
            <label>Password / PIN</label>
            <input class="form-control" type="password" value="1234" required />
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Log in</button>
          <button type="button" class="btn btn-secondary" style="width:100%;" data-go="home">Back to store website</button>
        </form>

        <div style="margin-top:1rem; padding:0.75rem; border-radius:10px; background:var(--primary-soft); border:1px dashed var(--primary-light); font-size:0.82rem; color:var(--primary-dark); text-align:center;">
          Demo login is pre-filled. Just tap <strong>Log in</strong>. Changes save temporarily in your browser.
        </div>
      </div>
    </div>
  `;
};

MS.renderAdminShell = function (ctx) {
  const { store, state, adminTab } = ctx;
  const openOrdersCount = (store.orders || []).filter((o) => o.status === "open").length;
  const unreadMsgsCount = (store.messages || []).filter((m) => !m.done).length;

  let bodyHtml = "";
  if (adminTab === "stock") bodyHtml = MS.renderAdminStock(store, ctx);
  else if (adminTab === "add") bodyHtml = MS.renderAdminAdd(store);
  else if (adminTab === "orders") bodyHtml = MS.renderAdminOrders(store, ctx);
  else if (adminTab === "details") bodyHtml = MS.renderAdminDetails(store, state);
  else if (adminTab === "website") bodyHtml = MS.renderAdminWebsite(store, unreadMsgsCount);

  return `
    <div class="admin-shell">
      <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; padding:1rem 1.25rem;">
        <div>
          <div style="font-size:0.72rem; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:0.06em;">
            Owner Portal (Demo &middot; Saved in Browser)
          </div>
          <h1 style="font-size:1.25rem; font-weight:800;">${MS.esc(store.nameEn)}</h1>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" data-go="home">Open website</button>
          <button type="button" class="btn btn-danger btn-sm" id="adminLogoutBtn">Log out</button>
        </div>
      </div>

      ${bodyHtml}
    </div>

    <nav class="admin-bottom-nav no-print" aria-label="Owner portal tabs">
      <button type="button" class="admin-nav-btn ${adminTab === "stock" ? "active" : ""}" data-admin-tab="stock">
        <span style="font-size:1.1rem;">&#128230;</span><span>Stock</span>
      </button>
      <button type="button" class="admin-nav-btn ${adminTab === "add" ? "active" : ""}" data-admin-tab="add">
        <span style="font-size:1.1rem;">&#10133;</span><span>Add</span>
      </button>
      <button type="button" class="admin-nav-btn ${adminTab === "orders" ? "active" : ""}" data-admin-tab="orders">
        <span style="font-size:1.1rem;">&#128722;</span><span>Orders</span>
        ${openOrdersCount ? `<span class="nav-badge">${openOrdersCount}</span>` : ""}
      </button>
      <button type="button" class="admin-nav-btn ${adminTab === "details" ? "active" : ""}" data-admin-tab="details">
        <span style="font-size:1.1rem;">&#127978;</span><span>Details</span>
      </button>
      <button type="button" class="admin-nav-btn ${adminTab === "website" ? "active" : ""}" data-admin-tab="website">
        <span style="font-size:1.1rem;">&#127760;</span><span>Website</span>
        ${unreadMsgsCount ? `<span class="nav-badge">${unreadMsgsCount}</span>` : ""}
      </button>
    </nav>
  `;
};

MS.renderAdminStock = function (store, ctx) {
  const total = store.medicines.length;
  const avail = store.medicines.filter((m) => MS.getMedStatus(m) !== "out").length;
  const pct = total ? Math.round((avail / total) * 100) : 0;
  const q = (ctx.adminSearch || "").trim().toLowerCase();
  const filtered = store.medicines.filter(
    (m) => !q || m.brand.toLowerCase().includes(q) || m.generic.toLowerCase().includes(q)
  );

  return `
    <div class="card" style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
      <div style="display:flex; align-items:center; gap:1rem;">
        <div class="ring-gauge" style="background:conic-gradient(var(--ok) ${pct}%, #e2e8f0 0);">
          <div class="ring-inner">
            <span>${avail}</span>
            <small style="font-size:0.66rem; color:var(--muted); font-weight:600;">of ${total}</small>
          </div>
        </div>
        <div>
          <h2 style="font-size:1.1rem; font-weight:800;">${avail} of ${total} medicines available</h2>
          <p style="font-size:0.84rem; color:var(--muted);">Last checked: <strong>${MS.formatDate(store.lastChecked)}</strong></p>
        </div>
      </div>
      <button type="button" class="btn btn-primary" id="verifyListBtn">&#10004; The list is correct</button>
    </div>

    <div class="card" style="display:grid; gap:0.85rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <input type="text" id="adminStockSearch" class="form-control" style="max-width:340px;" value="${MS.esc(ctx.adminSearch || "")}" placeholder="Search medicines..." />
        <button type="button" class="btn btn-soft btn-sm" data-admin-tab="add">+ Add medicines</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Available</th>
              <th>Medicine &amp; Salt</th>
              <th>Qty</th>
              <th>MRP (&#8377;)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (m) => `
              <tr>
                <td>
                  <label class="toggle-switch">
                    <input type="checkbox" data-toggle-avail="${MS.esc(m.id)}" ${m.available !== false && Number(m.qty) > 0 ? "checked" : ""} />
                    <span class="toggle-slider"></span>
                  </label>
                </td>
                <td>
                  <strong>${MS.esc(m.brand)}</strong> ${m.rx ? `<span class="rx-tag" style="margin:0;">Rx</span>` : ""}
                  <div style="font-size:0.78rem; color:var(--muted);">${MS.esc(m.generic)} &middot; ${MS.esc(m.category)}</div>
                </td>
                <td style="white-space:nowrap;">
                  <div class="qty-stepper">
                    <button type="button" data-qty-dec="${MS.esc(m.id)}">&minus;</button>
                    <span>${m.qty}</span>
                    <button type="button" data-qty-inc="${MS.esc(m.id)}">+</button>
                  </div>
                </td>
                <td><strong>&#8377;${Number(m.mrp || 0).toFixed(2)}</strong></td>
                <td>
                  <button type="button" class="btn btn-sm btn-danger" data-del-med="${MS.esc(m.id)}">Remove</button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
};

MS.renderAdminAdd = function (store) {
  const existingBrands = new Set(store.medicines.map((m) => m.brand.toLowerCase()));

  return `
    <div class="card" style="display:grid; gap:0.85rem;">
      <h2 style="font-size:1.1rem; font-weight:800;">Tap what you sell</h2>
      <p style="font-size:0.84rem; color:var(--muted);">Tap any common Indian medicine below to add it to your stock instantly.</p>
      <div class="tap-grid">
        ${MS.TAP_TO_ADD_CATALOG.map((item, idx) => {
          const added = existingBrands.has(item.brand.toLowerCase());
          return `
            <button type="button" class="tap-chip ${added ? "added" : ""}" data-tap-add="${idx}">
              <div style="display:flex; justify-content:space-between; gap:0.35rem;">
                <strong style="font-size:0.86rem;">${MS.esc(item.brand)}</strong>
                <span style="font-size:0.75rem; font-weight:700; color:${added ? "var(--ok)" : "var(--primary)"};">${added ? "&#10004; Added" : "+ Add"}</span>
              </div>
              <div style="font-size:0.75rem; color:var(--muted); margin-top:0.1rem;">${MS.esc(item.generic)} &middot; &#8377;${item.mrp}</div>
            </button>
          `;
        }).join("")}
      </div>
    </div>

    <div class="grid-2">
      <form id="quickBulkForm" class="card" style="display:grid; gap:0.85rem;">
        <h2 style="font-size:1.05rem; font-weight:800;">Quick manual add</h2>
        <p style="font-size:0.82rem; color:var(--muted);">Enter one medicine per line (e.g. <code>Cetirizine 10mg, 18</code> or just the name).</p>
        <div class="form-group">
          <textarea name="lines" class="form-control" rows="5" placeholder="Paracetamol 650, 32&#10;Omez Capsule, 110&#10;Zincovit Tablet, 105" required></textarea>
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label>Category</label>
            <select name="category" class="form-control">
              ${MS.CATEGORIES.filter((c) => c !== "All").map((c) => `<option value="${MS.esc(c)}">${MS.esc(c)}</option>`).join("")}
            </select>
          </div>
          <label style="display:flex; align-items:center; gap:0.45rem; font-size:0.86rem; font-weight:600; margin-top:1.2rem;">
            <input type="checkbox" name="rx" /> Prescription needed (Red line)
          </label>
        </div>
        <button type="submit" class="btn btn-primary btn-sm">Add lines to stock</button>
      </form>

      <div class="card" style="display:grid; gap:0.85rem; align-content:start;">
        <h2 style="font-size:1.05rem; font-weight:800;">Upload CSV stock list</h2>
        <p style="font-size:0.82rem; color:var(--muted);">Upload a <strong>.csv</strong> exported from Marg, Vyapar, Tally or Excel. Auto-detects Brand, Salt, Qty, MRP, PTR &amp; PTC.</p>
        <input type="file" id="adminCsvInput" accept=".csv,text/csv" class="form-control" />
        <button type="button" class="btn btn-secondary btn-sm" id="downloadSampleCsv">Download sample CSV</button>
      </div>
    </div>
  `;
};

MS.renderAdminOrders = function (store, ctx) {
  const filter = ctx.ordersFilter || "open";
  const list = (store.orders || []).filter((o) =>
    filter === "open" ? o.status === "open" || o.status === "confirmed" || o.status === "ready" : o.status === "done" || o.status === "cancelled"
  );

  return `
    <div class="card" style="display:grid; gap:0.85rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
        <div>
          <h2 style="font-size:1.08rem; font-weight:800;">Online orders &amp; delivery</h2>
          <p style="font-size:0.82rem; color:var(--muted);">No online payment gateway — confirm final bill and collect at shop or delivery.</p>
        </div>
        <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.86rem; font-weight:700;">
          <input type="checkbox" id="toggleOrdersOn" ${store.ordersEnabled ? "checked" : ""} /> Online orders on
        </label>
      </div>
      <div class="form-grid">
        <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.86rem; font-weight:600;">
          <input type="checkbox" id="toggleDeliveryOn" ${store.deliveryEnabled ? "checked" : ""} /> Offer home delivery
        </label>
        <input type="text" id="deliveryNoteInput" class="form-control" value="${MS.esc(store.deliveryNote || "")}" placeholder="Delivery area & fee" />
      </div>
    </div>

    <div style="display:flex; gap:0.5rem;">
      <button type="button" class="chip ${filter === "open" ? "active" : ""}" data-orders-filter="open">Open orders</button>
      <button type="button" class="chip ${filter === "done" ? "active" : ""}" data-orders-filter="done">Finished</button>
    </div>

    <div style="display:grid; gap:0.9rem;">
      ${
        list.length === 0
          ? `<div class="card" style="text-align:center; color:var(--muted); padding:2rem;">No orders in this list yet. Place a sample order from the storefront to test!</div>`
          : list
              .map(
                (o) => `
            <div class="card" style="display:grid; gap:0.75rem;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
                <div>
                  <strong style="font-size:1rem;">${MS.esc(o.id)} &middot; ${MS.esc(o.customerName)}</strong>
                  <div style="font-size:0.8rem; color:var(--muted);">${MS.esc(o.customerPhone)} &middot; ${o.fulfilment === "delivery" ? "Home delivery" : "Collect from shop"} &middot; ${MS.formatShortDate(o.createdAt)}</div>
                </div>
                <span class="stock-pill ${o.status === "open" ? "pill-low" : o.status === "cancelled" ? "pill-out" : "pill-in"}" style="text-transform:uppercase;">${MS.esc(o.status)}</span>
              </div>

              <div style="background:var(--bg); border-radius:10px; padding:0.7rem 0.85rem; font-size:0.85rem;">
                ${o.items.map((it) => `<div><strong>${it.qty}&times;</strong> ${MS.esc(it.brand)} ${it.rx ? `<span class="rx-tag" style="margin:0;">Rx</span>` : ""} — &#8377;${(it.mrp * it.qty).toFixed(2)}</div>`).join("")}
                ${o.note ? `<div style="margin-top:0.4rem; color:var(--text-2);"><em>Note:</em> ${MS.esc(o.note)}</div>` : ""}
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
                <div style="display:flex; align-items:center; gap:0.5rem; font-size:0.86rem;">
                  <span>Amount to pay (&#8377;):</span>
                  <input type="number" step="0.01" class="form-control" style="width:110px; padding:0.35rem 0.55rem;" value="${Number(o.amount || 0).toFixed(2)}" data-order-amount="${MS.esc(o.id)}" />
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                  ${o.status === "open" ? `<button type="button" class="btn btn-sm btn-primary" data-order-status="${MS.esc(o.id)}|confirmed">Confirm</button>` : ""}
                  ${o.status === "confirmed" ? `<button type="button" class="btn btn-sm btn-primary" data-order-status="${MS.esc(o.id)}|ready">Mark ready</button>` : ""}
                  ${o.status !== "done" && o.status !== "cancelled" ? `<button type="button" class="btn btn-sm btn-soft" data-order-status="${MS.esc(o.id)}|done">Done</button>` : ""}
                  <a class="btn btn-sm btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/91${MS.esc(String(o.customerPhone).replace(/\D/g, "").slice(-10))}?text=${encodeURIComponent(`Your order ${o.id} at ${store.nameEn} is ${o.status}. Amount: ₹${Number(o.amount || 0).toFixed(2)}`)}">WhatsApp</a>
                  <a class="btn btn-sm btn-secondary" href="tel:${MS.esc(o.customerPhone)}">Call</a>
                  ${o.status !== "cancelled" && o.status !== "done" ? `<button type="button" class="btn btn-sm btn-danger" data-order-status="${MS.esc(o.id)}|cancelled">Cancel</button>` : ""}
                </div>
              </div>
            </div>
          `
              )
              .join("")
      }
    </div>
  `;
};

MS.renderAdminDetails = function (store, state) {
  return `
    <form id="adminDetailsForm" style="display:grid; gap:1.25rem;">
      <!-- Look & Theme -->
      <div class="card" style="display:grid; gap:0.95rem;">
        <h2 style="font-size:1.08rem; font-weight:800;">Design, Colour &amp; Logo</h2>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          ${["modern", "signboard", "shelf"]
            .map(
              (d) => `<button type="button" class="btn btn-sm ${state.design === d ? "btn-primary" : "btn-secondary"}" data-pick-design="${d}" style="text-transform:capitalize;">${d}</button>`
            )
            .join("")}
        </div>
        <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
          <span style="font-size:0.82rem; font-weight:600; color:var(--text-2);">Colour:</span>
          ${Object.entries(MS.THEMES)
            .map(
              ([key, val]) => `<button type="button" class="swatch-btn ${state.colour === key ? "active" : ""}" style="width:24px;height:24px;background:${val.primary};" title="${val.label}" data-pick-colour="${key}"></button>`
            )
            .join("")}
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span style="font-size:0.82rem; font-weight:600; color:var(--text-2);">Logo icon:</span>
          ${Object.entries(MS.ICONS)
            .map(
              ([key, ic]) => `<button type="button" class="btn btn-sm ${store.logoIcon === key ? "btn-primary" : "btn-secondary"}" data-pick-icon="${key}" title="${ic.label}" style="padding:0.4rem;">
                <span style="width:18px;height:18px;display:inline-flex;">${ic.svg}</span>
              </button>`
            )
            .join("")}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:1rem; font-size:0.86rem; font-weight:600;">
          <label><input type="checkbox" name="showQty" ${store.showQty ? "checked" : ""} /> Show quantities</label>
          <label><input type="checkbox" name="showMrp" ${store.showMrp ? "checked" : ""} /> Show MRP</label>
          <label><input type="checkbox" name="showPtrPtc" ${store.showPtrPtc ? "checked" : ""} /> Show PTR &amp; PTC (Hospital mode)</label>
        </div>
      </div>

      <!-- Store Info -->
      <div class="card" style="display:grid; gap:0.95rem;">
        <h2 style="font-size:1.08rem; font-weight:800;">Store details</h2>
        <div class="form-grid">
          <div class="form-group">
            <label>Store name (English)</label>
            <input class="form-control" name="nameEn" value="${MS.esc(store.nameEn)}" required />
          </div>
          <div class="form-group">
            <label>Store name (Hindi)</label>
            <input class="form-control" name="nameHi" value="${MS.esc(store.nameHi)}" />
          </div>
          <div class="form-group">
            <label>Phone number</label>
            <input class="form-control" name="phone" value="${MS.esc(store.phone)}" />
          </div>
          <div class="form-group">
            <label>WhatsApp (with 91)</label>
            <input class="form-control" name="whatsapp" value="${MS.esc(store.whatsapp)}" />
          </div>
          <div class="form-group" style="grid-column:1/-1;">
            <label>Full address</label>
            <input class="form-control" name="address" value="${MS.esc(store.address)}" required />
          </div>
          <div class="form-group">
            <label>Landmark</label>
            <input class="form-control" name="landmark" value="${MS.esc(store.landmark || "")}" />
          </div>
          <div class="form-group">
            <label>Notice banner (optional)</label>
            <input class="form-control" name="noticeBanner" value="${MS.esc(store.noticeBanner || "")}" placeholder="e.g. Open till 11 PM today" />
          </div>
          <div class="form-group">
            <label>Mon – Sat hours</label>
            <input class="form-control" name="hoursWeekday" value="${MS.esc(store.hoursWeekday)}" />
          </div>
          <div class="form-group">
            <label>Sunday hours</label>
            <input class="form-control" name="hoursSunday" value="${MS.esc(store.hoursSunday)}" />
          </div>
        </div>
        <div class="form-group">
          <label>Upload custom hero / shop photo (optional)</label>
          <input type="file" id="heroPhotoInput" accept="image/*" class="form-control" />
        </div>
      </div>

      <!-- Licence & Pharmacist -->
      <div class="card" style="display:grid; gap:0.95rem;">
        <h2 style="font-size:1.08rem; font-weight:800;">Drug Licence &amp; Pharmacist</h2>
        <div class="form-grid">
          <div class="form-group">
            <label>Form 20 / 20B Licence No.</label>
            <input class="form-control" name="form20" value="${MS.esc(store.licence.form20)}" required />
          </div>
          <div class="form-group">
            <label>Form 21 / 21B Licence No.</label>
            <input class="form-control" name="form21" value="${MS.esc(store.licence.form21)}" />
          </div>
          <div class="form-group">
            <label>Licence Holder Name</label>
            <input class="form-control" name="holderName" value="${MS.esc(store.licence.holderName)}" required />
          </div>
          <div class="form-group">
            <label>Valid Upto</label>
            <input class="form-control" name="validUpto" value="${MS.esc(store.licence.validUpto)}" />
          </div>
          <div class="form-group">
            <label>Pharmacist Name</label>
            <input class="form-control" name="pharmName" value="${MS.esc(store.pharmacist.name)}" required />
          </div>
          <div class="form-group">
            <label>Qualification</label>
            <input class="form-control" name="pharmQual" value="${MS.esc(store.pharmacist.qualification)}" />
          </div>
          <div class="form-group">
            <label>Registration No.</label>
            <input class="form-control" name="pharmReg" value="${MS.esc(store.pharmacist.regNumber)}" required />
          </div>
          <div class="form-group">
            <label>Upload Pharmacist Photo</label>
            <input type="file" id="pharmPhotoInput" accept="image/*" class="form-control" />
          </div>
        </div>
        <button type="submit" class="btn btn-primary" style="justify-self:start;">Save all changes</button>
      </div>
    </form>
  `;
};

MS.renderAdminWebsite = function (store) {
  const pageUrl = window.location.href.split("#")[0];
  const qrUrl = MS.getQrUrl(pageUrl, 260);
  const msgs = store.messages || [];

  return `
    <div class="grid-2">
      <div class="card qr-card-row" style="justify-content:center;">
        <div class="qr-frame"><img src="${qrUrl}" alt="QR Code" /></div>
        <div style="font-size:0.8rem; color:var(--muted); word-break:break-all;">${MS.esc(pageUrl)}</div>
        <div style="display:flex; flex-wrap:wrap; gap:0.45rem; justify-content:center;">
          <button type="button" class="btn btn-primary btn-sm" id="downloadQrBtn">Download QR PNG</button>
          <button type="button" class="btn btn-secondary btn-sm" data-go="poster">Print poster</button>
          <button type="button" class="btn btn-secondary btn-sm" data-go="list">Print stock list</button>
        </div>
      </div>

      <div class="card" style="display:grid; gap:0.9rem; align-content:start;">
        <h2 style="font-size:1.08rem; font-weight:800;">Last 30 days (Sample stats)</h2>
        <div class="stat-grid">
          <div class="stat-tile"><strong>${store.stats.visits}</strong><span>Visits</span></div>
          <div class="stat-tile"><strong>${store.stats.searches}</strong><span>Searches</span></div>
          <div class="stat-tile"><strong>${store.stats.calls}</strong><span>Call taps</span></div>
          <div class="stat-tile"><strong>${store.stats.whatsapp}</strong><span>WhatsApp taps</span></div>
          <div class="stat-tile"><strong>${store.stats.directions}</strong><span>Directions</span></div>
        </div>
        <div style="padding-top:0.5rem; border-top:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <span style="font-size:0.82rem; color:var(--muted);">Reset all demo edits back to default sample data:</span>
          <button type="button" class="btn btn-sm btn-danger" id="resetDemoBtn">Reset Demo Data</button>
        </div>
      </div>
    </div>

    <div class="card" style="display:grid; gap:0.8rem;">
      <h2 style="font-size:1.08rem; font-weight:800;">Customer messages (${msgs.length})</h2>
      ${
        msgs.length === 0
          ? `<p style="color:var(--muted); font-size:0.88rem;">No messages yet. Submit one from the "Feedback or complaint" form on the Home page.</p>`
          : msgs
              .map(
                (msg) => `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; flex-wrap:wrap; padding:0.75rem; border-radius:10px; background:${msg.done ? "#f8fafc" : "var(--primary-soft)"}; border:1px solid var(--border);">
              <div>
                <span class="stock-pill ${msg.type === "complaint" ? "pill-low" : "pill-in"}" style="text-transform:uppercase;">${MS.esc(msg.type)}</span>
                <strong style="margin-left:0.35rem;">${MS.esc(msg.name || "Anonymous")}</strong>
                ${msg.phone ? `<span style="font-size:0.8rem; color:var(--muted);">(${MS.esc(msg.phone)})</span>` : ""}
                <p style="font-size:0.88rem; margin-top:0.3rem;">${MS.esc(msg.text)}</p>
                <div style="font-size:0.74rem; color:var(--muted); margin-top:0.2rem;">${MS.formatShortDate(msg.createdAt)}</div>
              </div>
              ${
                !msg.done
                  ? `<button type="button" class="btn btn-sm btn-secondary" data-msg-done="${MS.esc(msg.id)}">Mark done</button>`
                  : `<span style="font-size:0.76rem; color:var(--ok); font-weight:700;">&#10004; Done</span>`
              }
            </div>
          `
              )
              .join("")
      }
    </div>
  `;
};
