/**
 * ============================================================================
 * Authentication Configuration
 * ============================================================================
 */

const AUTH_CONFIG = {
  demoUser: {
    email: 'admin@alkewallet.com',
    password: '123456',
  },

  storageKey: 'alke-wallet-session',
};

const ROUTES = {
  login: '../pages/login.html',
  menu: '../pages/menu.html',
};

const SELECTORS = {
  form: '#login-form',
  email: '#email',
  password: '#password',

  forgotPasswordLink: '#forgot-password-link',
  forgotPasswordModal: '#forgot-password-modal',
};

/**
 * ============================================================================
 * Utility Functions
 * ============================================================================
 */

/**
 * Obtiene los datos del formulario.
 *
 * @returns {{ email: string, password: string }}
 */
function getFormData() {
  return {
    email: $(SELECTORS.email).val().trim(),
    password: $(SELECTORS.password).val().trim(),
  };
}

/**
 * Valida las credenciales del usuario.
 *
 * @param {string} email
 * @param {string} password
 * @returns {boolean}
 */
function validateCredentials(email, password) {
  return email === AUTH_CONFIG.demoUser.email && password === AUTH_CONFIG.demoUser.password;
}

/**
 * Elimina cualquier alerta existente.
 */
function clearError() {
  $(`${SELECTORS.form} .alert`).remove();
}

/**
 * Muestra un mensaje de error.
 *
 * @param {string} message
 */
function showError(message) {
  clearError();

  const $alert = $('<div>', {
    class: 'alert alert-danger mt-3',
    role: 'alert',
    text: message,
  });

  $(SELECTORS.form).prepend($alert);
}

/**
 * Guarda la sesión del usuario.
 *
 * @param {string} email
 */
function saveSession(email) {
  const session = {
    email,
    isAuthenticated: true,
    loginDate: new Date().toISOString(),
  };

  localStorage.setItem(AUTH_CONFIG.storageKey, JSON.stringify(session));
}

/**
 * Comprueba si existe una sesión activa.
 */
function checkSession() {
  const session = JSON.parse(localStorage.getItem(AUTH_CONFIG.storageKey));

  if (session?.isAuthenticated) {
    redirectToMenu();
  }
}

/**
 * Redirige al usuario al menú principal.
 */
function redirectToMenu() {
  window.location.href = ROUTES.menu;
}

/**
 * ============================================================================
 * Login Flow
 * ============================================================================
 */

/**
 * Muestra el modal con las credenciales de demostración.
 *
 * @param {PointerEvent} event
 */
function handleForgotPassword(event) {
  event.preventDefault();

  const modal = new bootstrap.Modal($(SELECTORS.forgotPasswordModal)[0]);

  modal.show();
}

/**
 * Gestiona el envío del formulario de login.
 *
 * @param {SubmitEvent} event
 */
function handleLogin(event) {
  event.preventDefault();

  clearError();

  const { email, password } = getFormData();

  if (!validateCredentials(email, password)) {
    showError('Correo electrónico o contraseña incorrectos.');
    return;
  }

  saveSession(email);

  $(SELECTORS.form).trigger('reset');

  redirectToMenu();
}

/**
 * ============================================================================
 * Initialization
 * ============================================================================
 */

$(function () {
  checkSession();

  $(SELECTORS.form).on('submit', handleLogin);

  $(SELECTORS.forgotPasswordLink).on('click', handleForgotPassword);
});
