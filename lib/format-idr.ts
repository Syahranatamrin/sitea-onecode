const thousands = /\B(?=(\d{3})+(?!\d))/g;

/** Format an integer rupiah amount as `Rp18.000`. */
export function formatIdr(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const digits = Math.abs(rounded).toString().replace(thousands, ".");
  return `Rp${sign}${digits}`;
}
