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
 * Validates the provided credentials against the demo user
 *
 * @param {string} email
 * @param {string} password
 * @returns {boolean}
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
 * Saves the user session in localStorage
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
 * Obtains the current user session from localStorage
 *
 * @returns {object|null}
 */
function getSession() {
  const session = localStorage.getItem(STORAGE_KEYS.session);

  return session ? JSON.parse(session) : null;
}

/**
 * Clears the current user session from localStorage
 */
function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
}

/**
 * Verify if the user is authenticated
 *
 * @returns {boolean}
 */
function isAuthenticated() {
  const session = getSession();

  return session !== null && session.isAuthenticated === true;
}

/**
 * Protects a route by checking if the user is authenticated
 *
 * If the user is not authenticated,
 * they will be automatically redirected to the login page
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
 * Logs out the current user by clearing the session and redirecting to the login page
 */
function logout() {
  clearSession();
  navigateTo(ROUTES.login);
}
