/**
 * ============================================================================
 * Selectors
 * ============================================================================
 */

const SELECTORS = {
  form: '#deposit-form',
  amount: '#deposit-amount',

  button: '#deposit-button',
  backButton: '#back-button',
};

/**
 * ============================================================================
 * Utility Functions
 * ============================================================================
 */

/**
 * Obtains the entered deposit amount.
 *
 * @returns {number}
 */
function getDepositAmount() {
  return Number($(SELECTORS.amount).val());
}

/**
 * Validates the deposit amount.
 *
 * @param {number} amount
 * @returns {boolean}
 */
function validateAmount(amount) {
  return Number.isFinite(amount) && amount > 0;
}

/**
 * Returns to the dashboard.
 */
function goBack() {
  navigateTo(ROUTES.menu);
}

/**
 * ============================================================================
 * Deposit Flow
 * ============================================================================
 */

/**
 * Handles the deposit form submission.
 *
 * @param {SubmitEvent} event
 */
function handleDeposit(event) {
  event.preventDefault();

  clearAlert(SELECTORS.form);

  const amount = getDepositAmount();

  if (!validateAmount(amount)) {
    showAlert(SELECTORS.form, 'Ingresa un monto válido.', 'danger');

    return;
  }

  changeBalance(amount);

  saveTransaction('deposit', amount);

  showAlert(SELECTORS.form, 'Depósito realizado correctamente.', 'success', 1000);

  $(SELECTORS.form).trigger('reset');

  setTimeout(() => {
    navigateTo(ROUTES.menu);
  }, 1000);
}

/**
 * ============================================================================
 * Initialization
 * ============================================================================
 */

$(function () {
  requireAuth();

  $(SELECTORS.form).on('submit', handleDeposit);

  $(SELECTORS.backButton).on('click', goBack);
});
