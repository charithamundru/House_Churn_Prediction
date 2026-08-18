/**
 * Formatting Utilities for Currency, Numbers, and Dates
 */

export function formatCurrency(amount, currency = 'INR') {
  if (amount === null || amount === undefined || isNaN(amount)) return '₹0';
  
  const num = Number(amount);
  
  if (currency === 'USD') {
    // Approx conversion rate: 1 USD = 86.5 INR
    const usd = num / 86.5;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(usd);
  }

  // Indian numbering system formatting
  if (num >= 10000000) {
    const crores = num / 10000000;
    return `₹${crores.toFixed(2)} Cr`;
  } else if (num >= 100000) {
    const lakhs = num / 100000;
    return `₹${lakhs.toFixed(2)} Lakhs`;
  } else {
    return `₹${new Intl.NumberFormat('en-IN').format(Math.round(num))}`;
  }
}

export function formatNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return '0';
  return new Intl.NumberFormat('en-IN').format(num);
}

export function formatDate(dateString) {
  if (!dateString) return '';
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}

export function formatPercent(val) {
  if (val === null || val === undefined || isNaN(val)) return '0%';
  return `${Number(val).toFixed(1)}%`;
}
