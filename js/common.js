/**
 * ============================================================================
 * Application Configuration
 * ============================================================================
 */

/**
 * App routes
 */
const ROUTES = {
  login: '../pages/login.html',
  menu: '../pages/menu.html',
  deposit: '../pages/deposit.html',
  sendMoney: '../pages/sendmoney.html',
  transactions: '../pages/transactions.html',
};

/**
 * Storage keys
 */
const STORAGE_KEYS = {
  session: 'alke-wallet-session',
};

/**
 * ============================================================================
 * Navigation
 * ============================================================================
 */

/**
 * Go to a specific route
 *
 * @param {string} route
 */
function navigateTo(route) {
  window.location.href = route;
}

/**
 * ============================================================================
 * Formatters
 * ============================================================================
 */

/**
 * Format a number as Chilean currency (CLP) without decimal places
 *
 * @param {number} amount
 * @returns {string}
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * ============================================================================
 * Alerts
 * ============================================================================
 */

/**
 * Removes any existing alert from the specified container
 *
 * @param {string} containerSelector
 */
function clearAlert(containerSelector) {
  $(`${containerSelector} .alert`).remove();
}

/**
 * Displays an alert message in the specified container with a given type (success, danger, warning, info)
 *
 * @param {string} containerSelector
 * @param {string} message
 * @param {"success"|"danger"|"warning"|"info"} [type="danger"]
 */
function showAlert(containerSelector, message, type = 'danger') {
  clearAlert(containerSelector);

  const $alert = $('<div>', {
    class: `alert alert-${type} mt-3`,
    role: 'alert',
    text: message,
  });

  $(containerSelector).prepend($alert);
}
