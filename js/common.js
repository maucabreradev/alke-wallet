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
  transactions: 'alke-wallet-transactions',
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
 * Transactions
 * ============================================================================
 */

/**
 * Gets all transactions from localStorage.
 *
 * @returns {Array}
 */
function getTransactions() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.transactions)) ?? [];
}

/**
 * Saves a transaction to the localStorage history.
 *
 * @param {'deposit'|'transfer'} type
 * @param {number} amount
 * @param {object|null} [contact=null]
 */
function saveTransaction(type, amount, contact = null) {
  const transactions = getTransactions();

  transactions.push({
    id: Date.now(),
    type,
    amount,
    contact,
    date: new Date().toISOString(),
  });

  localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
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
