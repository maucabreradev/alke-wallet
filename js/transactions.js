/**
 * ============================================================================
 * Selectors
 * ============================================================================
 */

const SELECTORS = {
  tbody: '#transactions-tbody',
  empty: '#transactions-empty',
  table: '#transactions-table',

  backButton: '#back-button',
};

/**
 * ============================================================================
 * Rendering
 * ============================================================================
 */

/**
 * Formats an ISO date string to a human-readable format.
 *
 * @param {string} isoDate
 * @returns {string}
 */
function formatDate(isoDate) {
  const date = new Date(isoDate);

  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Renders the transactions table.
 */
function renderTransactions() {
  const transactions = getTransactions();

  const $tbody = $(SELECTORS.tbody);
  const $empty = $(SELECTORS.empty);
  const $table = $(SELECTORS.table);

  $tbody.empty();

  if (transactions.length === 0) {
    $table.addClass('d-none');
    $empty.removeClass('d-none');

    return;
  }

  $table.removeClass('d-none');
  $empty.addClass('d-none');

  transactions
    .slice()
    .reverse()
    .forEach(function (transaction) {
      var $row = $('<tr>');

      var typeLabel = transaction.type === 'deposit' ? 'Depósito' : 'Transferencia';
      var typeBadgeClass =
        transaction.type === 'deposit' ? 'transaction-type-deposit' : 'transaction-type-transfer';

      $row.append(
        $('<td>').append(
          $('<span>', {
            class: 'badge rounded-pill ' + typeBadgeClass,
            text: typeLabel,
          })
        )
      );

      var amountClass =
        transaction.type === 'deposit'
          ? 'transaction-amount-deposit'
          : 'transaction-amount-transfer';
      var amountPrefix = transaction.type === 'deposit' ? '+' : '−';

      $row.append(
        $('<td>', {
          class: amountClass,
          text: amountPrefix + formatCurrency(transaction.amount),
        })
      );

      var contactCell = '—';

      if (transaction.contact && transaction.contact.name) {
        contactCell = transaction.contact.name;
      }

      $row.append(
        $('<td>', {
          class: 'text-body-secondary',
          text: contactCell,
        })
      );

      $row.append(
        $('<td>', {
          class: 'text-body-secondary',
          text: formatDate(transaction.date),
        })
      );

      $tbody.append($row);
    });
}

/**
 * ============================================================================
 * Navigation
 * ============================================================================
 */

/**
 * Returns to the dashboard.
 */
function goBack() {
  navigateTo(ROUTES.menu);
}

/**
 * ============================================================================
 * Initialization
 * ============================================================================
 */

$(function () {
  requireAuth();

  renderTransactions();

  $(SELECTORS.backButton).on('click', goBack);
});
