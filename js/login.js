/**
 * ============================================================================
 * Selectors
 * ============================================================================
 */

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
 * Gets the form data from the login form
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
 * ============================================================================
 * Login Flow
 * ============================================================================
 */

/**
 * Display the forgot password modal
 *
 * @param {PointerEvent} event
 */
function handleForgotPassword(event) {
  event.preventDefault();

  const modal = new bootstrap.Modal($(SELECTORS.forgotPasswordModal)[0]);

  modal.show();
}

/**
 * Handles the login form submission
 *
 * @param {SubmitEvent} event
 */
function handleLogin(event) {
  event.preventDefault();

  const { email, password } = getFormData();

  const user = validateCredentials(email, password);

  if (!user) {
    showAlert(SELECTORS.form, 'Correo electrónico o contraseña incorrectos.');

    return;
  }

  saveSession(user);

  $(SELECTORS.form).trigger('reset');

  navigateTo(ROUTES.menu);
}

/**
 * ============================================================================
 * Initialization
 * ============================================================================
 */

$(function () {
  if (isAuthenticated()) {
    navigateTo(ROUTES.menu);
  }

  $(SELECTORS.form).on('submit', handleLogin);

  $(SELECTORS.forgotPasswordLink).on('click', handleForgotPassword);
});
