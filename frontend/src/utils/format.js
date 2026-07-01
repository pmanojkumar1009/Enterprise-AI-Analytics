export function formatCompact(value, isCurrency = false) {
  const num = Number(value || 0);
  const prefix = isCurrency ? "$" : "";
  
  if (num >= 10000000) {
    return `${prefix}${(num / 10000000).toFixed(2)} Cr`;
  }
  if (num >= 1000000) {
    return `${prefix}${(num / 1000000).toFixed(2)} M`;
  }
  if (num >= 1000) {
    return `${prefix}${(num / 1000).toFixed(1)} K`;
  }
  
  return isCurrency 
    ? `${prefix}${num.toFixed(2)}`
    : num.toLocaleString();
}
