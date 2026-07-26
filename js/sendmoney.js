/**
 * ============================================================================
 * Selectors
 * ============================================================================
 */

const SELECTORS = {
  form: '#sendmoney-form',
  amount: '#sendmoney-amount',

  button: '#sendmoney-button',
  backButton: '#back-button',
};

/**
 * ============================================================================
 * Utility Functions
 * ============================================================================
 */

/**
 * Obtains the entered transfer amount.
 *
 * @returns {number}
 */
function getTransferAmount() {
  return Number($(SELECTORS.amount).val());
}

/**
 * Validates the transfer amount.
 *
 * @param {number} amount
 * @returns {boolean}
 */
function validateAmount(amount) {
  return Number.isFinite(amount) && amount > 0;
}

/**
 * Checks whether the user has sufficient balance.
 *
 * @param {number} amount
 * @returns {boolean}
 */
function hasEnoughBalance(amount) {
  const session = getSession();

  return session.balance >= amount;
}

/**
 * Returns to the dashboard.
 */
function goBack() {
  navigateTo(ROUTES.menu);
}

/**
 * ============================================================================
 * Transfer Flow
 * ============================================================================
 */

/**
 * Handles the transfer form submission.
 *
 * @param {SubmitEvent} event
 */
function handleTransfer(event) {
  event.preventDefault();

  clearAlert(SELECTORS.form);

  const amount = getTransferAmount();

  if (!validateAmount(amount)) {
    showAlert(SELECTORS.form, 'Ingresa un monto válido.', 'danger');

    return;
  }

  if (!hasEnoughBalance(amount)) {
    showAlert(SELECTORS.form, 'Saldo insuficiente para realizar la transferencia.', 'warning');

    return;
  }

  const contact = getSelectedContact();

  if (!contact) {
    showAlert(SELECTORS.form, 'Selecciona un contacto de destino.', 'warning');

    return;
  }

  changeBalance(-amount);

  saveTransaction('transfer', amount, contact);

  showAlert(SELECTORS.form, 'Transferencia realizada correctamente.', 'success', 1000);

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

  $(SELECTORS.form).on('submit', handleTransfer);

  $(SELECTORS.backButton).on('click', goBack);
});
