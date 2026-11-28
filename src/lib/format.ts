const lkr = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });

/** Formats a number as Sri Lankan Rupees, e.g. "LKR 1,250" */
export function formatLKR(value: number) {
  return `LKR ${lkr.format(Math.round(value))}`;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
