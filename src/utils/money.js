export function roundMoney(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.round((number + Number.EPSILON) * 100) / 100;
}

export function calculateInvoiceTotals(subtotalValue, includeGst = true, gstRate = 0.09) {
  const subtotalCents = Math.round((Number(subtotalValue) || 0) * 100);
  const gstCents = includeGst ? Math.round((subtotalCents * gstRate)) : 0;
  const totalCents = subtotalCents + gstCents;

  return {
    subtotal: subtotalCents / 100,
    gst: gstCents / 100,
    total: totalCents / 100,
  };
}

export function calculateInvoiceTotalsFromItems(items, includeGst = true, gstRate = 0.09) {
  const safeItems = Array.isArray(items) ? items.filter(Boolean) : [];
  const subtotalCents = safeItems.reduce((sum, item) => {
    const qty = Number(item?.qty ?? item?.quantity ?? 0) || 0;
    const unitPrice = Number(item?.unitPrice ?? item?.price ?? 0) || 0;
    return sum + Math.round((qty * unitPrice + Number.EPSILON) * 100);
  }, 0);

  const gstCents = includeGst ? Math.round(subtotalCents * gstRate) : 0;
  const totalCents = subtotalCents + gstCents;

  return {
    subtotal: subtotalCents / 100,
    gst: gstCents / 100,
    total: totalCents / 100,
  };
}

export function getStoredOrCalculatedInvoiceTotals(invoice, items, includeGst = true) {
  const hasStoredSubtotal = Number.isFinite(Number(invoice?.subtotal_ex_gst));
  const hasStoredGst = Number.isFinite(Number(invoice?.gst_amount));
  const hasStoredTotal = Number.isFinite(Number(invoice?.total));

  if (hasStoredSubtotal && hasStoredGst && hasStoredTotal) {
    const subtotal = roundMoney(invoice.subtotal_ex_gst);
    const gst = roundMoney(invoice.gst_amount);
    return {
      subtotal,
      gst,
      total: roundMoney(subtotal + gst),
    };
  }

  return calculateInvoiceTotalsFromItems(items, includeGst);
}
