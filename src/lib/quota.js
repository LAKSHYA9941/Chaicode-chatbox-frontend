export function formatQuotaLabel(quota) {
  if (!quota?.limit) return null;
  const limit = quota.limit;
  const remainingRaw = typeof quota.remaining === "number" ? quota.remaining : limit;
  const remaining = Math.max(0, Math.min(limit, remainingRaw));
  return `${remaining}/${limit} left today`;
}

export function formatQuotaUsed(quota) {
  if (!quota?.limit) return null;
  const remaining = Math.max(0, Math.min(quota.limit, quota.remaining ?? 0));
  return `${quota.limit - remaining}/${quota.limit}`;
}
