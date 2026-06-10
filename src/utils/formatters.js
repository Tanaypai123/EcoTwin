/**
 * Formats a numeric value as kilograms of carbon dioxide.
 * @param {number} value
 * @returns {string}
 */
export function formatKgCo2(value) {
  return `${value.toFixed(1)} kg CO₂`;
}

/**
 * Formats a numeric value as metric tons of carbon dioxide.
 * @param {number} value
 * @returns {string}
 */
export function formatTonsCo2(value) {
  return `${value.toFixed(2)} t CO₂`;
}

/**
 * Formats a currency amount in USD.
 * @param {number} value
 * @returns {string}
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

/**
 * Formats a plain number for display.
 * @param {number} value
 * @returns {string}
 */
export function formatNumber(value) {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
}
