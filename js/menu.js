/**
 * ============================================================================
 * Selectors
 * ============================================================================
 */

const SELECTORS = {
  userName: '#user-name',
  accountBalance: '#account-balance',

  logoutButton: '#logout-button',

  depositButton: '#deposit-button',
  sendMoneyButton: '#send-money-button',
  transactionsButton: '#transactions-button',
};

/**
 * ============================================================================
 * Dashboard
 * ============================================================================
 */

/**
 * Show user information on the dashboard
 */
function loadUserData() {
  const session = getSession();

  if (!session) {
    return;
  }

  $(SELECTORS.userName).text(session.name);

  $(SELECTORS.accountBalance).text(formatCurrency(session.balance));
}

/**
 * ============================================================================
 * Navigation
 * ============================================================================
 */

/**
 * Go to the deposit page
 */
function goToDeposit() {
  navigateTo(ROUTES.deposit);
}

/**
 * Go to the send money page
 */
function goToSendMoney() {
  navigateTo(ROUTES.sendMoney);
}

/**
 * Go to the transactions page
 */
function goToTransactions() {
  navigateTo(ROUTES.transactions);
}

/**
 * ============================================================================
 * Initialization
 * ============================================================================
 */

$(function () {
  requireAuth();

  loadUserData();

  $(SELECTORS.logoutButton).on('click', logout);

  $(SELECTORS.depositButton).on('click', goToDeposit);

  $(SELECTORS.sendMoneyButton).on('click', goToSendMoney);

  $(SELECTORS.transactionsButton).on('click', goToTransactions);
});
