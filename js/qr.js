window.MS = window.MS || {};

/**
 * Reliable QR helper using qrcodejs when available, with an instant PNG API fallback.
 */
MS.getQrUrl = function (text, size = 260) {
  return (
    "https://api.qrserver.com/v1/create-qr-code/?size=" +
    size +
    "x" +
    size +
    "&margin=1&data=" +
    encodeURIComponent(text)
  );
};

MS.downloadQrPng = async function (text, filename) {
  const url = MS.getQrUrl(text, 512);
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename || "store-qr.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    return true;
  } catch {
    window.open(url, "_blank", "noopener");
    return false;
  }
};
