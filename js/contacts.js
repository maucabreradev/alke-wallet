/**
 * ============================================================================
 * Contacts Configuration
 * ============================================================================
 */

const CONTACTS_CONFIG = {
  storageKey: 'alke-wallet-contacts',

  defaultContacts: [
    {
      id: 1,
      name: 'Juan Pérez',
      email: 'juan@email.cl',
    },
    {
      id: 2,
      name: 'María Soto',
      email: 'maria@email.cl',
    },
    {
      id: 3,
      name: 'Carlos Díaz',
      email: 'carlos@email.cl',
    },
  ],
};

const CONTACTS_SELECTORS = {
  list: '#contacts-list',
  count: '#contacts-count',
  form: '#new-contact-form',
  name: '#contact-name',
  email: '#contact-email',
  radio: 'input[name="selected-contact"]:checked',
};

/**
 * ============================================================================
 * Utility Functions
 * ============================================================================
 */

/**
 * Obtiene todos los contactos.
 *
 * @returns {Array}
 */
function getContacts() {
  return JSON.parse(localStorage.getItem(CONTACTS_CONFIG.storageKey)) ?? [];
}

/**
 * Guarda la lista de contactos.
 *
 * @param {Array} contacts
 */
function saveContacts(contacts) {
  localStorage.setItem(CONTACTS_CONFIG.storageKey, JSON.stringify(contacts));
}

/**
 * Inicializa los contactos por defecto.
 */
function initializeContacts() {
  if (localStorage.getItem(CONTACTS_CONFIG.storageKey)) {
    return;
  }

  saveContacts(CONTACTS_CONFIG.defaultContacts);
}

/**
 * Genera un identificador incremental.
 *
 * @returns {number}
 */
function generateId() {
  const contacts = getContacts();

  if (contacts.length === 0) {
    return 1;
  }

  return Math.max(...contacts.map((contact) => contact.id)) + 1;
}

/**
 * ============================================================================
 * CRUD
 * ============================================================================
 */

/**
 * Agrega un nuevo contacto.
 *
 * @param {string} name
 * @param {string} email
 */
function addContact(name, email) {
  const contacts = getContacts();

  const exists = contacts.some((contact) => contact.email.toLowerCase() === email.toLowerCase());

  if (exists) {
    throw new Error('Ya existe un contacto con ese correo electrónico.');
  }

  contacts.push({
    id: generateId(),
    name,
    email,
  });

  saveContacts(contacts);

  renderContacts();
}

/**
 * Elimina un contacto.
 *
 * @param {number} id
 */
function removeContact(id) {
  const contacts = getContacts().filter((contact) => contact.id !== id);

  saveContacts(contacts);

  renderContacts();
}

/**
 * Obtiene el contacto seleccionado.
 *
 * @returns {Object|null}
 */
function getSelectedContact() {
  const selectedId = Number($(CONTACTS_SELECTORS.radio).val());

  if (!selectedId) {
    return null;
  }

  return getContacts().find((contact) => contact.id === selectedId) ?? null;
}

/**
 * ============================================================================
 * UI
 * ============================================================================
 */

/**
 * Actualiza el contador de contactos.
 */
function updateContactsCount() {
  $(CONTACTS_SELECTORS.count).text(getContacts().length);
}

/**
 * Renderiza la lista de contactos.
 */
function renderContacts() {
  const contacts = getContacts();

  const $list = $(CONTACTS_SELECTORS.list);

  $list.empty();

  contacts.forEach((contact, index) => {
    const checked = index === 0 ? 'checked' : '';

    const $item = $(`
      <label class="list-group-item list-group-item-action d-flex gap-3 py-3">
        <input
          class="form-check-input flex-shrink-0 mt-1"
          type="radio"
          name="selected-contact"
          value="${contact.id}"
          ${checked}
        />

        <span class="d-block flex-grow-1">
          <strong>${contact.name}</strong>

          <small class="d-block text-body-secondary">
            ${contact.email}
          </small>
        </span>
      </label>
    `);

    $list.append($item);
  });

  updateContactsCount();
}

/**
 * ============================================================================
 * Events
 * ============================================================================
 */

/**
 * Gestiona la creación de un nuevo contacto.
 *
 * @param {SubmitEvent} event
 */
function handleAddContact(event) {
  event.preventDefault();

  clearAlert(CONTACTS_SELECTORS.form);

  const name = $(CONTACTS_SELECTORS.name).val().trim();
  const email = $(CONTACTS_SELECTORS.email).val().trim();

  try {
    addContact(name, email);

    showAlert(CONTACTS_SELECTORS.form, 'Contacto agregado correctamente.', 'success');

    $(CONTACTS_SELECTORS.form).trigger('reset');
  } catch (error) {
    showAlert(CONTACTS_SELECTORS.form, error.message, 'danger');
  }
}

/**
 * ============================================================================
 * Initialization
 * ============================================================================
 */

$(function () {
  initializeContacts();

  renderContacts();

  $(CONTACTS_SELECTORS.form).on('submit', handleAddContact);
});
