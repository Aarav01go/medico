window.MS = window.MS || {};

const STORAGE_KEY = "ms_up_demo_v2";

MS.loadState = function () {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = MS.createSeedState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return MS.createSeedState();
  }
};

MS.saveState = function (st) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
  } catch (err) {
    console.warn("Could not save to localStorage:", err);
  }
};

MS.resetDemo = function () {
  localStorage.removeItem(STORAGE_KEY);
  return MS.loadState();
};

MS.esc = function (str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

MS.formatDate = function (iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
};

MS.formatShortDate = function (iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

MS.getMedStatus = function (m) {
  if (m.available === false || Number(m.qty) <= 0) return "out";
  if (Number(m.qty) <= 10) return "low";
  return "in";
};

MS.getOpenProgress = function (store) {
  if (store.openHour === 0 && store.closeHour === 24) {
    return { isOpen: true, labelEn: "Open 24 hours", labelHi: "24 घंटे खुला", pct: 50, startLabel: "12 AM", endLabel: "12 AM" };
  }
  const now = new Date();
  const isSun = now.getDay() === 0;
  const openH = isSun ? 9 : store.openHour || 8;
  const closeH = isSun ? 14 : store.closeHour || 22.5;
  const curH = now.getHours() + now.getMinutes() / 60;

  const fmtHour = (h) => {
    const whole = Math.floor(h);
    const mins = Math.round((h - whole) * 60);
    const suffix = whole >= 12 ? "PM" : "AM";
    const h12 = whole % 12 === 0 ? 12 : whole % 12;
    return mins ? `${h12}:${String(mins).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
  };

  if (curH >= openH && curH < closeH) {
    const rem = closeH - curH;
    const hrs = Math.floor(rem);
    const mins = Math.round((rem - hrs) * 60);
    const pct = Math.max(4, Math.min(96, ((curH - openH) / (closeH - openH)) * 100));
    const remText = hrs > 0 ? `${hrs} hr ${mins} min` : `${mins} min`;
    return {
      isOpen: true,
      labelEn: `Open now · Closes in ${remText}`,
      labelHi: `अभी खुला है · ${remText} में बंद होगा`,
      pct,
      startLabel: fmtHour(openH),
      endLabel: fmtHour(closeH)
    };
  }
  return {
    isOpen: false,
    labelEn: `Closed now · Opens at ${fmtHour(openH)}`,
    labelHi: `अभी बंद है · ${fmtHour(openH)} बजे खुलेगा`,
    pct: curH < openH ? 0 : 100,
    startLabel: fmtHour(openH),
    endLabel: fmtHour(closeH)
  };
};

MS.downloadVCard = function (store) {
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${store.nameEn}`,
    `ORG:${store.nameEn}`,
    `TEL;TYPE=CELL:${store.phone}`,
    `ADR;TYPE=WORK:;;${store.address}`,
    `NOTE:Drug Licence: ${store.licence.form20} | Pharmacist: ${store.pharmacist.name} (${store.pharmacist.regNumber})`,
    "END:VCARD"
  ].join("\n");
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${store.type === "hospital" ? "hospital-pharmacy" : "medical-store"}.vcf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
};

MS.compressImage = function (file, maxWidth = 640) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Read error"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
};

MS.parseCsvText = function (text) {
  const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").filter((l) => l.trim());
  if (lines.length < 2) return [];
  const split = (line) => {
    const res = [];
    let cur = "", q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q;
      } else if (ch === "," && !q) {
        res.push(cur.trim()); cur = "";
      } else cur += ch;
    }
    res.push(cur.trim());
    return res;
  };
  const headers = split(lines[0]).map((h) => h.toLowerCase());
  const col = (keys) => headers.findIndex((h) => keys.some((k) => h.includes(k)));
  const iBrand = col(["brand", "medicine", "item", "name"]);
  const iSalt = col(["salt", "generic", "comp"]);
  const iMfg = col(["mfg", "company", "manuf"]);
  const iPack = col(["pack", "unit"]);
  const iQty = col(["qty", "stock", "quant"]);
  const iMrp = col(["mrp", "price"]);
  const iPtr = col(["ptr", "purchase"]);
  const iPtc = col(["ptc", "patient"]);
  const iCat = col(["cat", "type"]);
  const iRx = col(["rx", "presc", "sched"]);

  return lines.slice(1).map((line, idx) => {
    const c = split(line);
    const brand = iBrand >= 0 ? c[iBrand] : c[0];
    if (!brand) return null;
    const qty = iQty >= 0 ? Number(c[iQty] || 0) : 25;
    const mrp = iMrp >= 0 ? Number(c[iMrp] || 0) : 0;
    const rxVal = iRx >= 0 ? String(c[iRx] || "").toLowerCase() : "";
    return {
      id: "csv_" + Date.now() + "_" + idx,
      brand,
      generic: iSalt >= 0 ? c[iSalt] : brand,
      mfg: iMfg >= 0 ? c[iMfg] : "Standard",
      pack: iPack >= 0 ? c[iPack] : "1 Strip",
      qty: Number.isFinite(qty) ? qty : 0,
      mrp: Number.isFinite(mrp) ? mrp : 0,
      ptr: iPtr >= 0 ? Number(c[iPtr] || 0) : Math.round(mrp * 0.72 * 100) / 100,
      ptc: iPtc >= 0 ? Number(c[iPtc] || 0) : mrp,
      category: iCat >= 0 && c[iCat] ? c[iCat] : "Fever & pain",
      rx: rxVal === "yes" || rxVal === "true" || rxVal === "h" || rxVal === "1",
      available: qty > 0
    };
  }).filter(Boolean);
};
