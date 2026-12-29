function blocks(text) {
  if (typeof text !== "string" || text.length > 16000)
    throw new RangeError("Use up to 16,000 characters.");
  return text
    .replace(/\r\n?/g, "\n")
    .trim()
    .split(/\n[ \t]*\n+/)
    .filter(Boolean)
    .map((block) =>
      block
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
    );
}
function calculate(text, valid = false) {
  const cards = blocks(text);
  const invalid = [],
    items = [],
    counts = new Map();
  cards.forEach((card, i) => {
    const [name, code = "", price = ""] = card;
    const skuMatch = code.match(/^SKU\s+([A-Z0-9-]{1,32})$/i);
    if (!skuMatch || card.length > 3) {
      invalid.push(i + 1);
      return;
    }
    const sku = skuMatch[1].toUpperCase();
    const cents = /^\$\d{1,7}(?:\.\d{2})?$/.test(price)
      ? Math.round(Number(price.slice(1)) * 100)
      : null;
    counts.set(sku, (counts.get(sku) || 0) + 1);
    items.push({ name, sku, cents });
  });
  const rows = items.map((item) => {
    const reasons = [];
    if (item.cents === null) reasons.push("Price missing or invalid");
    if (counts.get(item.sku) > 1) reasons.push("Repeated SKU");
    return { ...item, reasons };
  });
  const clean = rows.filter((row) => !row.reasons.length);
  return { rows: valid ? clean : rows, invalid, ready: clean.length, total: cards.length };
}
if (typeof module !== "undefined") module.exports = { calculate };
