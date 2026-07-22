/**
 * ============================================================================
 * Application Configuration
 * ============================================================================
 */

/**
 * App Routes
 */
const ROUTES = {
  login: '../pages/login.html',
  menu: '../pages/menu.html',
  deposit: '../pages/deposit.html',
  sendMoney: '../pages/sendmoney.html',
  transactions: '../pages/transactions.html',
};

/**
 * Storage Keys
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
 * Navigates to a specific route.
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
 * Formats a number as Chilean Peso (CLP).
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
 * Removes any existing alert from the specified container.
 *
 * @param {string} containerSelector
 */
function clearAlert(containerSelector) {
  $(`${containerSelector} .alert`).remove();
}

/**
 * Displays a Bootstrap alert inside the specified container.
 *
 * If a duration (in milliseconds) is provided, the alert
 * will be removed automatically after that time.
 *
 * @param {string} containerSelector
 * @param {string} message
 * @param {"success"|"danger"|"warning"|"info"} [type="danger"]
 * @param {number|null} [duration=null]
 */
function showAlert(containerSelector, message, type = 'danger', duration = null) {
  clearAlert(containerSelector);

  const $alert = $('<div>', {
    class: `alert alert-${type} mt-3`,
    role: 'alert',
    text: message,
  });

  $(containerSelector).prepend($alert);

  if (duration !== null) {
    setTimeout(() => {
      $alert.fadeOut(300, function () {
        $(this).remove();
      });
    }, duration);
  }
}
