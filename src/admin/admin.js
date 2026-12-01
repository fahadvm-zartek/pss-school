const configurations = {
  stories: {
    label: 'Journal stories', singular: 'story', icon: '▤',
    fields: [
      ['title', 'Title', 'text', 200],
      ['date', 'Display date', 'text', 30],
      ['category', 'Category', 'text', 60],
      ['description', 'Card summary', 'textarea', 600],
      ['body', 'Full story (optional)', 'textarea', 12000, false],
      ['image', 'Cover image', 'image', 2048],
    ],
  },
  notices: {
    label: 'Notices', singular: 'notice', icon: '◇',
    fields: [
      ['title', 'Title', 'text', 200],
      ['date', 'Display date', 'text', 30],
      ['category', 'Category', ['Academic', 'Admission', 'Event', 'General']],
      ['body', 'Notice details (optional)', 'textarea', 12000, false],
      ['isNew', 'Show New label', 'checkbox'],
    ],
  },
  calendar: {
    label: 'School calendar', singular: 'calendar entry', icon: '▦',
    fields: [['title', 'Event title', 'text', 200], ['date', 'Date', 'date']],
  },
  gallery: {
    label: 'Gallery photos', singular: 'photo', icon: '▧',
    fields: [['title', 'Photo caption', 'text', 200], ['image', 'Photo', 'image', 2048]],
  },
};

const byId = (id) => document.getElementById(id);
const login = byId('login');
const dashboard = byId('dashboard');
const editor = byId('editor');
const status = byId('status');
const deleteDialog = byId('delete-dialog');
let content;
let collection = 'stories';
let editingId = null;
let pendingDeletion = null;
let busy = false;

function report(message = '', error = false) {
  status.textContent = message;
  status.dataset.error = String(error);
}

async function request(path, { method = 'GET', data, file } = {}) {
  const response = await fetch(path, {
    method,
    headers: data ? { 'Content-Type': 'application/json' } : file ? { 'Content-Type': file.type } : undefined,
    body: data ? JSON.stringify(data) : file,
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const unavailable = local
      ? 'Cannot reach the backend. Run npm run backend in a second terminal and try again.'
      : 'The admin service is temporarily unavailable. Please try again.';
    const fallback = [502, 503, 504].includes(response.status) ? unavailable : 'The request failed. Please try again.';
    const error = new Error(result.error ?? fallback);
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

function showLogin() {
  editor.hidden = true;
  dashboard.hidden = true;
  login.hidden = false;
  byId('password').value = '';
  login.querySelector('h1').after(status);
  byId('email').focus();
}

async function perform(action, { handlingLogin = false } = {}) {
  if (busy) return;
  busy = true;
  for (const button of document.querySelectorAll('button')) button.disabled = true;
  try {
    report();
    await action();
  } catch (error) {
    if (error.status === 401 && !handlingLogin) showLogin();
    report(error.message, true);
  } finally {
    busy = false;
    for (const button of document.querySelectorAll('button')) button.disabled = false;
  }
}

function actionButton(label, handler, accessibleLabel) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  if (accessibleLabel) button.setAttribute('aria-label', accessibleLabel);
  button.addEventListener('click', handler);
  return button;
}

function addIcon(button, symbol) {
  const icon = document.createElement('span');
  icon.className = 'section-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = symbol;
  button.prepend(icon);
}

function navigate(section, moveFocus = true) {
  collection = section;
  const overview = section === 'overview';
  byId('overview').hidden = !overview;
  byId('workspace').hidden = overview;
  editor.hidden = true;
  byId('page-title').textContent = overview ? 'Dashboard' : configurations[section].label;
  byId('page-description').textContent = overview ? 'Manage content published on the school website.' : 'Manage published entries.';
  for (const button of byId('collections').children) {
    button.setAttribute('aria-pressed', String(button.dataset.collection === section));
  }
  report();
  if (overview) renderOverview();
  else renderList();
  if (moveFocus) byId('page-title').focus();
}

function renderOverview() {
  const sections = Object.entries(configurations);
  const maximum = Math.max(1, ...sections.map(([key]) => content[key].length));
  byId('metrics').replaceChildren(...sections.map(([key, config]) => {
    const card = actionButton(config.label, () => navigate(key), config.label + ', ' + content[key].length + ' published');
    card.className = 'metric';
    card.dataset.section = key;
    const label = document.createElement('span');
    label.textContent = config.label;
    card.replaceChildren(label);
    addIcon(card, config.icon);
    const total = document.createElement('strong');
    total.textContent = content[key].length;
    card.append(total);
    return card;
  }));
  byId('distribution').replaceChildren(...sections.map(([key, config]) => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = config.label;
    const bar = document.createElement('meter');
    bar.max = maximum;
    bar.value = content[key].length;
    bar.setAttribute('aria-hidden', 'true');
    const total = document.createElement('strong');
    total.textContent = bar.value;
    row.append(label, bar, total);
    return row;
  }));
  const notices = content.notices.slice(0, 4);
  byId('no-notices').hidden = notices.length > 0;
  byId('notice-preview').replaceChildren(...notices.map((notice) => {
    const row = document.createElement('li');
    const button = actionButton(notice.title, () => {
      navigate('notices', false);
      openEditor(notice);
    });
    const metadata = document.createElement('small');
    metadata.textContent = [notice.category, notice.date].filter(Boolean).join(' · ');
    row.append(button, metadata);
    return row;
  }));
}

function renderList() {
  const config = configurations[collection];
  byId('collection-title').textContent = config.label;
  byId('add').textContent = 'Add ' + config.singular;
  const entries = content[collection];
  byId('items').replaceChildren(...entries.map((entry) => {
    const item = document.createElement('li');
    if (entry.image) {
      const image = document.createElement('img');
      image.src = entry.image;
      image.alt = '';
      image.loading = 'lazy';
      item.append(image);
    }
    const details = document.createElement('div');
    const title = document.createElement('strong');
    const metadata = document.createElement('small');
    title.textContent = entry.title;
    metadata.textContent = [entry.date, entry.category].filter(Boolean).join(' / ');
    details.append(title, metadata);
    item.append(details,
      actionButton('Edit', () => openEditor(entry), 'Edit ' + entry.title),
      actionButton('Remove', () => {
        pendingDeletion = { id: entry.id, collection };
        byId('delete-name').textContent = entry.title;
        deleteDialog.returnValue = 'cancel';
        deleteDialog.showModal();
      }, 'Remove ' + entry.title),
    );
    return item;
  }));
  byId('empty').hidden = entries.length > 0;
}

function openEditor(entry) {
  const config = configurations[collection];
  editingId = entry?.id ?? null;
  byId('editor-title').textContent = (entry ? 'Edit ' : 'Add ') + config.singular;
  byId('fields').replaceChildren();
  for (const [name, label, type, max, required = true] of config.fields) {
    const caption = document.createElement('label');
    const choice = Array.isArray(type);
    const input = document.createElement(choice ? 'select' : type === 'textarea' ? 'textarea' : 'input');
    input.id = 'field-' + name;
    input.name = name;
    caption.htmlFor = input.id;
    caption.textContent = label;
    if (choice) {
      for (const value of type) input.append(new Option(value, value));
    } else if (type !== 'textarea') {
      input.type = type === 'image' ? 'text' : type;
    }
    if (max) input.maxLength = max;
    if (type === 'checkbox') input.checked = Boolean(entry?.[name]);
    else {
      input.value = entry?.[name] ?? (choice ? type[0] : '');
      input.required = required && type !== 'image';
    }
    byId('fields').append(caption, input);
    if (type === 'image') {
      caption.textContent = label + ' URL';
      input.placeholder = 'https://…';
      const uploadLabel = document.createElement('label');
      uploadLabel.htmlFor = 'image-file';
      uploadLabel.textContent = 'Or upload an image (up to 8 MB)';
      const upload = document.createElement('input');
      upload.type = 'file';
      upload.accept = 'image/jpeg,image/png,image/webp';
      upload.id = 'image-file';
      upload.addEventListener('change', () => input.setCustomValidity(''));
      input.addEventListener('input', () => input.setCustomValidity(''));
      byId('fields').append(uploadLabel, upload);
    }
  }
  editor.hidden = false;
  byId('field-title').focus();
}

async function openDashboard() {
  content = await request('/api/content');
  login.reset();
  login.hidden = true;
  dashboard.hidden = false;
  byId('dashboard-status').append(status);
  navigate('overview', false);
}

const navigation = { overview: { label: 'Dashboard', icon: '▥' }, ...configurations };
for (const [key, config] of Object.entries(navigation)) {
  const button = actionButton(config.label, () => navigate(key));
  addIcon(button, config.icon);
  button.dataset.collection = key;
  byId('collections').append(button);
}

login.addEventListener('submit', (event) => {
  event.preventDefault();
  perform(async () => {
    await request('/api/admin/login', {
      method: 'POST',
      data: { email: byId('email').value, password: byId('password').value },
    });
    await openDashboard();
    requestAnimationFrame(() => byId('page-title').focus());
  }, { handlingLogin: true });
});

editor.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(editor));
  if (byId('field-isNew')) values.isNew = byId('field-isNew').checked;
  const imageInput = byId('field-image');
  const upload = byId('image-file');
  const file = upload?.files[0];
  if (imageInput && !values.image.trim() && !file) {
    imageInput.setCustomValidity('Enter an image URL or upload an image.');
    imageInput.reportValidity();
    return;
  }
  perform(async () => {
    if (file) {
      const uploaded = await request('/api/admin/images', { method: 'POST', file });
      values.image = uploaded.image;
      imageInput.value = uploaded.image;
      upload.value = '';
    }
    const path = '/api/admin/' + collection + (editingId ? '/' + encodeURIComponent(editingId) : '');
    const entry = await request(path, { method: editingId ? 'PUT' : 'POST', data: values });
    content[collection] = editingId
      ? content[collection].map((item) => item.id === editingId ? entry : item)
      : [entry, ...content[collection]];
    editor.hidden = true;
    renderList();
    report('Published to the school website.');
    requestAnimationFrame(() => byId('add').focus());
  });
});

deleteDialog.addEventListener('close', () => {
  const entry = pendingDeletion;
  pendingDeletion = null;
  if (!entry || deleteDialog.returnValue !== 'delete') return;
  perform(async () => {
    await request('/api/admin/' + entry.collection + '/' + encodeURIComponent(entry.id), { method: 'DELETE' });
    content[entry.collection] = content[entry.collection].filter(({ id }) => id !== entry.id);
    if (editingId === entry.id) editor.hidden = true;
    renderList();
    report('Entry removed.');
    requestAnimationFrame(() => byId('add').focus());
  });
});

byId('add').addEventListener('click', () => openEditor());
byId('cancel').addEventListener('click', () => { editor.hidden = true; byId('add').focus(); });
byId('logout').addEventListener('click', () => perform(async () => {
  await request('/api/admin/logout', { method: 'POST' });
  showLogin();
}));
perform(async () => {
  try {
    await request('/api/admin/session');
    await openDashboard();
  } catch (error) {
    showLogin();
    if (error.status !== 401) throw error;
  }
});
