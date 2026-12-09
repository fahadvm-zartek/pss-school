const configurations = {
  stories: {
    label: 'Events', singular: 'event', icon: '▤',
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
const editorDialog = byId('editor-dialog');
const editorStatus = byId('editor-status');
const status = byId('status');
const deleteDialog = byId('delete-dialog');
let content;
let collection = 'stories';
let editingId = null;
const bulkUploads = new Map();
let pendingDeletion = null;
let busy = false;
let page = 1;
const pageSize = 10;
const search = byId('record-search');

const columnsBySection = {
  stories: [['image', 'Cover image'], ['title', 'Title'], ['date', 'Date'], ['category', 'Category']],
  notices: [['title', 'Title'], ['date', 'Date'], ['category', 'Category']],
  calendar: [['title', 'Event'], ['date', 'Date']],
  gallery: [['image', 'Photo'], ['title', 'Caption']],
};

const recordIcons = {
  View: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  Edit: '<path d="m14 6 4 4M4 20l4-.8L20 7a2.8 2.8 0 0 0-4-4L4.8 15.8 4 20Z"/>',
  Delete: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"/>',
};

function report(message = '', error = false) {
  (editorDialog.open ? editorStatus : status).textContent = message;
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
  editorDialog.close();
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
  page = 1;
  search.value = '';
  const overview = section === 'overview';
  byId('overview').hidden = !overview;
  byId('workspace').hidden = overview;
  byId('add').hidden = overview;
  editorDialog.close();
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

function recordAction(action, entry, handler) {
  const label = action + ' ' + entry.title;
  const button = actionButton('', handler, label);
  button.className = action === 'Delete' ? 'record-action danger' : 'record-action';
  button.title = label;
  button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
    'aria-hidden="true">' + recordIcons[action] + '</svg>';
  return button;
}

function recordValue(key, value) {
  if (key === 'image' && value) {
    const image = document.createElement('img');
    image.src = value;
    image.alt = '';
    image.loading = 'lazy';
    return image;
  }
  return typeof value === 'boolean' ? (value ? 'Yes' : 'No') : (value || '?');
}

function viewEntry(entry) {
  byId('entry-title').textContent = entry.title;
  byId('entry-details').replaceChildren(...configurations[collection].fields
    .filter(([key]) => key !== 'title' && entry[key] != null && entry[key] !== '')
    .flatMap(([key, label]) => {
      const term = document.createElement('dt');
      const value = document.createElement('dd');
      term.textContent = label;
      value.append(recordValue(key, entry[key]));
      return [term, value];
    }));
  byId('entry-dialog').showModal();
}

function renderList() {
  const config = configurations[collection];
  const columns = columnsBySection[collection];
  byId('add').textContent = '+ Add ' + config.singular;
  const term = search.value.trim().toLowerCase();
  const entries = content[collection].filter((entry) =>
    [entry.title, entry.date, entry.category].some((value) => value?.toLowerCase().includes(term)));
  const pageCount = Math.max(1, Math.ceil(entries.length / pageSize));
  page = Math.min(page, pageCount);

  byId('record-head').replaceChildren(...[...columns.map(([, label]) => label), 'Actions'].map((label) => {
    const heading = document.createElement('th');
    heading.scope = 'col';
    heading.textContent = label;
    return heading;
  }));
  byId('items').replaceChildren(...entries.slice((page - 1) * pageSize, page * pageSize).map((entry) => {
    const row = document.createElement('tr');
    for (const [key] of columns) {
      const cell = row.insertCell();
      cell.className = 'record-' + key;
      cell.append(recordValue(key, entry[key]));
    }
    const actions = row.insertCell();
    actions.className = 'record-actions';
    actions.append(
      recordAction('View', entry, () => viewEntry(entry)),
      recordAction('Edit', entry, () => openEditor(entry)),
      recordAction('Delete', entry, () => {
        pendingDeletion = { id: entry.id, collection };
        byId('delete-name').textContent = entry.title;
        deleteDialog.returnValue = 'cancel';
        deleteDialog.showModal();
      }),
    );
    return row;
  }));
  const empty = byId('empty');
  empty.hidden = entries.length > 0;
  empty.textContent = term ? 'No matching records.' : 'No entries yet.';
  byId('record-count').textContent = entries.length + (entries.length === 1 ? ' record' : ' records');
  byId('record-pages').hidden = entries.length === 0;
  byId('page-number').textContent = 'Page ' + page + ' of ' + pageCount;
  byId('previous-page').setAttribute('aria-disabled', String(page === 1));
  byId('next-page').setAttribute('aria-disabled', String(page === pageCount));
}

search.addEventListener('input', () => { page = 1; renderList(); });
for (const [id, direction] of [['previous-page', -1], ['next-page', 1]]) {
  const button = byId(id);
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    page += direction;
    renderList();
  });
}

function openEditor(entry) {
  const config = configurations[collection];
  editingId = entry?.id ?? null;
  bulkUploads.clear();
  const bulkGallery = collection === 'gallery' && !entry;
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
    input.value = entry?.[name] ?? (choice ? type[0] : '');
    input.required = required && type !== 'image';
    byId('fields').append(caption, input);
    if (type === 'image') {
      caption.textContent = label + ' URL';
      input.placeholder = 'https://…';
      const uploadLabel = document.createElement('label');
      uploadLabel.htmlFor = 'image-file';
      uploadLabel.textContent = bulkGallery ? 'Or upload photos (up to 8 MB each)' : 'Or upload an image (up to 8 MB)';
      const upload = document.createElement('input');
      upload.type = 'file';
      upload.accept = 'image/*';
      upload.multiple = bulkGallery;
      upload.id = 'image-file';
      upload.addEventListener('change', () => {
        input.setCustomValidity('');
        bulkUploads.clear();
        if (bulkGallery) {
          const title = byId('field-title');
          title.required = upload.files.length < 2;
          title.placeholder = title.required ? '' : 'Optional shared caption (defaults to file names)';
        }
      });
      input.addEventListener('input', () => input.setCustomValidity(''));
      byId('fields').append(uploadLabel, upload);
    }
  }
  editorStatus.textContent = '';
  status.textContent = '';
  editorDialog.showModal();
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
  if (collection === 'notices') {
    values.isNew = content.notices.find((notice) => notice.id === editingId)?.isNew ?? false;
  }
  const imageInput = byId('field-image');
  const upload = byId('image-file');
  const files = Array.from(upload?.files ?? []);
  const file = files[0];
  const oversized = files.find((image) => image.size > 8 * 1024 * 1024);
  if (oversized) {
    report(oversized.name + ' exceeds the 8 MB limit.', true);
    return;
  }
  if (imageInput && !values.image.trim() && !file) {
    imageInput.setCustomValidity('Enter an image URL or upload an image.');
    imageInput.reportValidity();
    return;
  }
  perform(async () => {
    if (files.length > 1) {
      for (const photo of files) {
        const saved = bulkUploads.get(photo);
        if (saved?.published) continue;
        try {
          const uploaded = saved ?? await request('/api/admin/images', { method: 'POST', file: photo });
          bulkUploads.set(photo, uploaded);
          const title = values.title.trim() || photo.name.replace(/\.[^.]+$/, '').trim().slice(0, 200) || 'Gallery photo';
          const entry = await request('/api/admin/gallery', { method: 'POST', data: { title, image: uploaded.image } });
          bulkUploads.set(photo, { ...uploaded, published: true });
          content.gallery = [entry, ...content.gallery];
        } catch (error) {
          renderList();
          error.message = photo.name + ': ' + error.message;
          throw error;
        }
      }
      editorDialog.close();
      page = 1;
      renderList();
      report(files.length + ' photos published to the school website.');
      byId('add').focus();
      return;
    }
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
    editorDialog.close();
    renderList();
    report('Published to the school website.');
    requestAnimationFrame(() => byId('add').focus());
  });
});

byId('confirm-delete').addEventListener('click', () => deleteDialog.close('delete'));
deleteDialog.addEventListener('close', () => {
  const entry = pendingDeletion;
  pendingDeletion = null;
  if (!entry || deleteDialog.returnValue !== 'delete') return;
  perform(async () => {
    await request('/api/admin/' + entry.collection + '/' + encodeURIComponent(entry.id), { method: 'DELETE' });
    content[entry.collection] = content[entry.collection].filter(({ id }) => id !== entry.id);
    if (editingId === entry.id) editorDialog.close();
    renderList();
    report('Entry removed.');
    requestAnimationFrame(() => byId('add').focus());
  });
});

byId('add').addEventListener('click', () => openEditor());
byId('cancel').addEventListener('click', () => editorDialog.close());
editorDialog.addEventListener('cancel', (event) => { if (busy) event.preventDefault(); });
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
