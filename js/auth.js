/**
 * ============================================================================
 * Authentication Configuration
 * ============================================================================
 */

/**
 * Demo user
 */
const DEMO_USER = {
  name: 'Mauricio Cabrera',
  email: 'admin@alkewallet.com',
  password: '123456',
  balance: 350000,
};

/**
 * ============================================================================
 * Authentication
 * ============================================================================
 */

/**
 * Validates the provided credentials against the demo user.
 *
 * @param {string} email
 * @param {string} password
 * @returns {object|null}
 */
function validateCredentials(email, password) {
  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    return DEMO_USER;
  }

  return null;
}

/**
 * ============================================================================
 * Session Management
 * ============================================================================
 */

/**
 * Saves the authenticated user session.
 *
 * @param {object} user
 */
function saveSession(user) {
  const session = {
    name: user.name,
    email: user.email,
    balance: user.balance,
    isAuthenticated: true,
    loginDate: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
}

/**
 * Updates the current user session.
 *
 * @param {object} session
 */
function updateSession(session) {
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
}

/**
 * Changes the authenticated user's balance.
 *
 * Positive amount = deposit.
 * Negative amount = transfer.
 *
 * @param {number} amount
 */
function changeBalance(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return;
  }

  const session = getSession();

  if (!session) {
    return;
  }

  session.balance += amount;

  updateSession(session);
}

/**
 * Obtains the current user session from localStorage.
 *
 * @returns {object|null}
 */
function getSession() {
  const session = localStorage.getItem(STORAGE_KEYS.session);

  return session ? JSON.parse(session) : null;
}

/**
 * Clears the current user session.
 */
function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
}

/**
 * Checks whether the user is authenticated.
 *
 * @returns {boolean}
 */
function isAuthenticated() {
  const session = getSession();

  return session !== null && session.isAuthenticated === true;
}

/**
 * Protects private routes.
 */
function requireAuth() {
  if (!isAuthenticated()) {
    navigateTo(ROUTES.login);
  }
}

/**
 * ============================================================================
 * Logout
 * ============================================================================
 */

/**
 * Logs out the current user.
 */
function logout() {
  clearSession();

  navigateTo(ROUTES.login);
}
