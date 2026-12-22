const STORAGE_KEY = 'lagjja-informon-njoftime-v1';
const today = new Date();
today.setHours(0, 0, 0, 0);
const dateOffset = (days) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};
const starterNotices = [
  { id: 'n1', service: 'Ujë', neighborhood: 'Bregu i Diellit', start: dateOffset(-1), end: dateOffset(1), description: 'Ndërprerje e përkohshme për punime në rrjetin e ujësjellësit.' },
  { id: 'n2', service: 'Rrymë', neighborhood: 'Ulpiana', start: dateOffset(1), end: dateOffset(1), startTime: '09:00', endTime: '13:00', description: 'Mirëmbajtje e planifikuar e trafostacionit në zonë.' },
  { id: 'n3', service: 'Ujë', neighborhood: 'Dardania', start: dateOffset(-3), end: dateOffset(-2), description: 'Furnizimi është rikthyer pas riparimit të gypit kryesor.' },
  { id: 'n4', service: 'Rrymë', neighborhood: 'Arbëria', start: dateOffset(0), end: dateOffset(0), startTime: '10:00', endTime: '14:00', description: 'Kontroll teknik i linjës shpërndarëse gjatë ditës.' }
];
const $ = (selector) => document.querySelector(selector);
const list = $('#notice-list');
const dialog = $('#notice-dialog');
let notices = loadNotices();
let activeFilter = 'all';
let toastTimer;

function loadNotices() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return starterNotices;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : starterNotices;
  } catch {
    return starterNotices;
  }
}
function saveNotices() { localStorage.setItem(STORAGE_KEY, JSON.stringify(notices)); }
function dateLabel(value) {
  return new Intl.DateTimeFormat('sq-AL', { day: 'numeric', month: 'short' }).format(new Date(`${value}T12:00:00`));
}
function timeRange(item) {
  return item.service === 'Rrymë' && item.startTime && item.endTime
    ? ` · ${item.startTime}–${item.endTime}` : '';
}
function statusFor(item) {
  const now = dateOffset(0);
  if (item.end < now) return { label: 'Përfunduar', className: 'past' };
  if (item.start > now) return { label: 'E planifikuar', className: 'upcoming' };
  return { label: 'Aktive', className: 'active' };
}
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
function render() {
  list.replaceChildren();
  const query = $('#search').value.trim().toLocaleLowerCase('sq');
  const filtered = notices.filter((item) => {
    const matchesFilter = activeFilter === 'all' || item.service === activeFilter;
    const matchesSearch = `${item.neighborhood} ${item.description} ${item.service}`.toLocaleLowerCase('sq').includes(query);
    return matchesFilter && matchesSearch;
  }).sort((a, b) => a.start.localeCompare(b.start));

  filtered.forEach((item) => {
    const status = statusFor(item);
    const card = makeElement('article', 'notice-card');
    const icon = makeElement('span', `notice-service-icon ${item.service === 'Ujë' ? 'water' : 'power'}`, item.service === 'Ujë' ? '≈' : 'ϟ');
    icon.setAttribute('aria-hidden', 'true');
    const main = makeElement('div', 'notice-main');
    const titleRow = makeElement('div', 'notice-title-row');
    titleRow.append(makeElement('span', 'notice-title', `${item.service} · ${item.neighborhood}`));
    titleRow.append(makeElement('span', `status ${status.className}`, status.label));
    main.append(titleRow, makeElement('p', 'notice-desc', item.description));
    const meta = makeElement('div', 'notice-meta');
    meta.append(makeElement('span', '', `◷ ${dateLabel(item.start)} – ${dateLabel(item.end)}${timeRange(item)}`));
    meta.append(makeElement('span', '', `⌖ ${item.neighborhood}`));
    main.append(meta);
    const actions = makeElement('div', 'notice-actions');
    const edit = makeElement('button', 'icon-button', '✎');
    edit.type = 'button'; edit.setAttribute('aria-label', `Ndrysho njoftimin për ${item.neighborhood}`);
    edit.addEventListener('click', () => openEditor(item.id));
    const remove = makeElement('button', 'icon-button delete', '×');
    remove.type = 'button'; remove.setAttribute('aria-label', `Fshi njoftimin për ${item.neighborhood}`);
    remove.addEventListener('click', () => deleteNotice(item.id));
    actions.append(edit, remove);
    card.append(icon, main, actions);
    list.append(card);
  });
  $('#empty-state').hidden = filtered.length !== 0;
  $('#total-count').textContent = String(notices.length);
  $('#active-count').textContent = String(notices.filter((item) => statusFor(item).className === 'active').length);
  $('#area-count').textContent = String(new Set(notices.filter((item) => statusFor(item).className !== 'past').map((item) => item.neighborhood.toLocaleLowerCase('sq'))).size);
}
function openEditor(id) {
  const item = notices.find((notice) => notice.id === id);
  $('#notice-form').reset();
  $('#form-error').textContent = '';
  $('#notice-id').value = item?.id || '';
  $('#dialog-title').textContent = item ? 'Ndrysho njoftimin' : 'Shto ndërprerje';
  $('#time-fields').hidden = item?.service !== 'Rrymë';
  $('#start-time').required = item?.service === 'Rrymë';
  $('#end-time').required = item?.service === 'Rrymë';
  if (item) {
    $('#service').value = item.service;
    $('#neighborhood').value = item.neighborhood;
    $('#start-date').value = item.start;
    $('#end-date').value = item.end;
    $('#start-time').value = item.startTime || '';
    $('#end-time').value = item.endTime || '';
    $('#description').value = item.description;
  }
  dialog.showModal();
}
function deleteNotice(id) {
  notices = notices.filter((item) => item.id !== id);
  saveNotices(); render(); showToast('Njoftimi u fshi.');
}
function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

$('#open-form').addEventListener('click', () => openEditor());
$('#close-form').addEventListener('click', () => dialog.close());
$('#cancel-form').addEventListener('click', () => dialog.close());
$('#search').addEventListener('input', render);
$('#service').addEventListener('change', () => {
  const isPower = $('#service').value === 'Rrymë';
  $('#time-fields').hidden = !isPower;
  $('#start-time').required = isPower;
  $('#end-time').required = isPower;
  if (!isPower) { $('#start-time').value = ''; $('#end-time').value = ''; }
});
document.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach((item) => item.classList.toggle('active', item === button));
  render();
}));
$('#notice-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const service = $('#service').value;
  const neighborhood = $('#neighborhood').value.trim();
  const start = $('#start-date').value;
  const end = $('#end-date').value;
  const startTime = $('#start-time').value;
  const endTime = $('#end-time').value;
  const description = $('#description').value.trim();
  const error = $('#form-error');
  if (!service || !neighborhood || !start || !end || !description) { error.textContent = 'Plotëso të gjitha fushat e kërkuara.'; return; }
  if (end < start) { error.textContent = 'Data e përfundimit duhet të jetë pas ose e njëjtë me datën e fillimit.'; return; }
  if (service === 'Rrymë' && (!startTime || !endTime)) { error.textContent = 'Për ndërprerjen e rrymës plotëso orën e fillimit dhe të mbarimit.'; return; }
  if (service === 'Rrymë' && start === end && endTime <= startTime) { error.textContent = 'Ora e mbarimit duhet të jetë pas orës së fillimit.'; return; }
  const id = $('#notice-id').value;
  const notice = { id: id || (globalThis.crypto?.randomUUID?.() ?? `n${Date.now()}`), service, neighborhood, start, end, ...(service === 'Rrymë' ? { startTime, endTime } : {}), description };
  if (id) notices = notices.map((item) => item.id === id ? notice : item);
  else notices.push(notice);
  saveNotices(); render(); dialog.close(); showToast(id ? 'Njoftimi u ndryshua.' : 'Njoftimi u shtua.');
});
render();
