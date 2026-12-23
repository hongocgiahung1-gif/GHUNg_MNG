const icons = {
  leaf: '<path d="M20 4c-8 0-14 4-14 10a5 5 0 0 0 5 5c6 0 10-6 9-15Z"/><path d="M4 21 15 10"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
  'arrow-up': '<path d="M6 18 18 6M8 6h10v10"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  sort: '<path d="M4 6h16M4 12h11M4 18h6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 10v7m4-7v7"/>'
};

const statuses = {
  all: { label: 'Tổng số dự án', icon: 'folder' },
  active: { label: 'Đang thực hiện', icon: 'clock' },
  done: { label: 'Hoàn thành', icon: 'check' }
};
const pages = { 'tong-quan': 'Tổng quan', 'du-an': 'Dự án', 'ho-so': 'Hồ sơ' };
const initialProjects = [
  {
    id: 'da1', code: 'DA1', name: 'Iris-SVM', status: 'active', updated: 4,
    description: 'Phân loại ba loài hoa Iris từ các số đo của đài và cánh hoa.',
    url: ''
  },
  {
    id: 'da2', code: 'DA2', name: 'BreastCare SVM', status: 'active', updated: 3,
    description: 'Ứng dụng học tập so sánh các mô hình SVM trên bộ dữ liệu WDBC.',
    url: ''
  },
  {
    id: 'da3', code: 'DA3', name: 'Dự báo PM2.5', status: 'active', updated: 2,
    description: 'Theo dõi chất lượng không khí và dự báo PM2.5 tại 12 trạm Bắc Kinh.',
    url: ''
  },
  {
    id: 'da4', code: 'DA4', name: 'MovieMatch', status: 'done', updated: 1,
    description: 'Gợi ý phim từ dữ liệu MovieLens bằng phương pháp lọc cộng tác.',
    url: 'https://da4-mm-hgh.onrender.com'
  }
].map(project => ({ ...project, due: '' }));

const projectDetails = {
  da1: {
    image: 'assets/iris-dew.jpg',
    fields: [
      ['Dữ liệu đầu vào', 'Bộ dữ liệu Iris gồm ba loài Setosa, Versicolor và Virginica. Mỗi mẫu có bốn số đo gồm chiều dài và chiều rộng của đài hoa và cánh hoa.'],
      ['Phương pháp', 'Sử dụng máy vectơ hỗ trợ (SVM) để phân loại. So sánh các kernel Linear, RBF, Polynomial và Sigmoid bằng các chỉ số đánh giá và ma trận nhầm lẫn.'],
      ['Kết quả hiển thị', 'Tên loài dự đoán từ thông số nhập vào, kèm phần đối chiếu kết quả giữa các cấu hình mô hình.']
    ]
  },
  da2: {
    image: 'assets/cell-micrograph.jpg',
    fields: [
      ['Dữ liệu đầu vào', 'Bộ Wisconsin Diagnostic Breast Cancer (WDBC) gồm các đặc trưng định lượng của mẫu và nhãn lành tính hoặc ác tính.'],
      ['Phương pháp', 'Huấn luyện và so sánh các biến thể SVM để tìm hiểu ảnh hưởng của kernel đến kết quả phân loại.'],
      ['Kết quả hiển thị', 'Nhãn dự đoán cho từng mẫu và kết quả đối chiếu với nhãn gốc khi dữ liệu có nhãn. Đây là đồ án học tập về phân loại dữ liệu.']
    ]
  },
  da3: {
    image: 'assets/beijing-avenue.jpg',
    fields: [
      ['Dữ liệu đầu vào', 'Dữ liệu quan trắc chất lượng không khí theo giờ từ 12 trạm ở Bắc Kinh.'],
      ['Phương pháp', 'Dùng các số đo gần nhất tại mỗi trạm để tạo đặc trưng và dự báo nồng độ PM2.5 trước một giờ. Khi có số đo thực, ghép theo cùng trạm và giờ để đối chiếu.'],
      ['Kết quả hiển thị', 'Biểu đồ theo dõi nồng độ PM2.5 và so sánh dự báo với số liệu quan trắc tại từng trạm.']
    ]
  },
  da4: {
    image: 'assets/cinema-projector.jpg',
    fields: [
      ['Dữ liệu đầu vào', 'Bộ MovieLens chứa lượt chấm điểm phim của người dùng. Các mẫu đánh giá chung được dùng để tính độ tương đồng giữa các phim.'],
      ['Phương pháp', 'Lọc cộng tác theo phim. Hệ thống so sánh các mẫu chấm điểm và giảm trọng số cho những cặp phim có ít người đánh giá chung.'],
      ['Kết quả hiển thị', 'Danh sách phim tương tự với phim được chọn, kèm thông tin giải thích vì sao mỗi phim được gợi ý.']
    ]
  }
};

const $ = selector => document.querySelector(selector);
const editor = $('#editor');
const details = $('#details');
const confirmDelete = $('#confirm-delete');
const projectForm = $('#project-form');
const query = $('#query');
const storageKey = 'hungh-workspace-projects-v3';
const previousWorkspaceKey = 'hungh-workspace-projects-v2';
const legacyStorageKey = 'giahung-projects-v1';
const dateFormat = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium' });
let projects = initialProjects;
let storageUnavailable = false;
try {
  const stored = localStorage.getItem(storageKey);
  const previousWorkspace = stored === null ? JSON.parse(localStorage.getItem(previousWorkspaceKey) ?? 'null') : null;
  if (Array.isArray(previousWorkspace)) {
    projects = previousWorkspace.map(project => {
      const initial = initialProjects.find(item => item.id === project.id);
      return { ...project, status: initial?.status ?? (project.status === 'done' ? 'done' : 'active') };
    });
    localStorage.setItem(storageKey, JSON.stringify(projects));
  } else if (stored === null) {
    const previous = JSON.parse(localStorage.getItem(legacyStorageKey) ?? 'null');
    if (Array.isArray(previous)) {
      projects = initialProjects.map(initial => {
        const saved = previous.find(project => project?.id === initial.id);
        if (!saved) return initial;
        const placeholder = 'Đồ án ' + initial.code.slice(2);
        return {
          ...initial,
          name: saved.name && saved.name !== placeholder ? saved.name : initial.name,
          description: saved.description || initial.description
        };
      });
      projects.push(...previous.filter(project => project?.name && !initialProjects.some(initial => initial.id === project.id))
        .map((project, index) => ({ ...project, status: 'active', updated: -index, due: '' })));
      localStorage.setItem(storageKey, JSON.stringify(projects));
    }
  } else {
    const saved = JSON.parse(stored);
    if (Array.isArray(saved) && saved.every(project => project && typeof project.name === 'string')) projects = saved;
  }
} catch {
  storageUnavailable = true;
}
let page = 'tong-quan';
let filter = 'all';
let selectedId;
let editingId;
let returningToDetails = false;
let toastTimer;

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    return '';
  }
  return '';
}

function dateText(value) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? 'Chưa đặt hạn' : dateFormat.format(date);
}

function statusBadge(status) {
  return `<span class="badge tone-${status}">${statuses[status].label}</span>`;
}

function projectImage(project) {
  return projectDetails[project.id]?.image || project.image;
}

function projectUrl(project) {
  return safeUrl(project.url || initialProjects.find(item => item.id === project.id)?.url);
}

function renderStats() {
  $('#stats').innerHTML = Object.entries(statuses).map(([key, info]) => {
    const count = key === 'all' ? projects.length : projects.filter(project => project.status === key).length;
    return `<button type="button" class="stat" data-stat="${key}">
      <span class="stat-icon tone-${key}" data-icon>${icon(info.icon)}</span>
      <span><strong>${count}</strong><small>${info.label}</small></span></button>`;
  }).join('');
}

function renderProjects() {
  const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/đ/g, 'd');
  const term = normalize(query.value.trim());
  const sort = $('#sort').value;
  const visible = projects.filter(project =>
    (filter === 'all' || project.status === filter) &&
    normalize(`${project.name} ${project.code || ''} ${project.description}`).includes(term)
  );
  visible.sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name, 'vi');
    if (sort === 'due') return (a.due || '9999').localeCompare(b.due || '9999') || b.updated - a.updated;
    return b.updated - a.updated;
  });
  document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  $('#results').textContent = `${visible.length} dự án được hiển thị.`;
  $('#projects').innerHTML = visible.map(project => {
    const image = projectImage(project);
    const url = projectUrl(project);
    return `<article class="card">
      <div class="cover">${image ? `<img src="${escapeHtml(image)}" alt="">` : icon('folder')}</div>
      <div class="card-body">
        <div class="card-meta">${project.code ? `<span class="tag">${project.code}</span>` : ''}${statusBadge(project.status)}</div>
        <h3><button type="button" class="card-open" data-project="${escapeHtml(project.id)}">${escapeHtml(project.name)}</button></h3>
        ${project.description ? `<p class="summary">${escapeHtml(project.description)}</p>` : ''}
        <div class="card-footer">
          <span>${icon('calendar')} ${dateText(project.due)}</span>
          ${url ? `<a class="quick-open" href="${escapeHtml(url)}" target="_blank" rel="noopener" aria-label="Mở nhanh ${escapeHtml(project.name)} (tab mới)">Mở nhanh ${icon('arrow-up')}</a>` : ''}
        </div>
      </div>
    </article>`;
  }).join('') || '<p class="empty">Không tìm thấy dự án phù hợp.</p>';
}

function renderDetails(project) {
  const url = projectUrl(project);
  const image = projectImage(project);
  const fields = projectDetails[project.id]?.fields;
  $('#detail-content').innerHTML = `
    <div class="dialog-heading"><h2 id="detail-title">${escapeHtml(project.name)}</h2><button type="button" class="icon-button" data-close aria-label="Đóng">${icon('close')}</button></div>
    ${image ? `<img class="detail-cover" src="${escapeHtml(image)}" alt="">` : ''}
    <div class="detail-meta">${project.code ? `<span class="tag">${escapeHtml(project.code)}</span>` : ''}${statusBadge(project.status)}<span class="detail-date">${icon('calendar')} ${dateText(project.due)}</span></div>
    ${project.description ? `<p class="detail-description">${escapeHtml(project.description)}</p>` : ''}
    ${fields ? `<dl class="detail-fields">${fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>` : ''}
    ${url ? `<div class="detail-link"><span>URL dự án</span><a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(url)} ${icon('arrow-up')}</a></div>` : ''}
    <div class="dialog-actions"><button class="button secondary text-danger" type="button" id="ask-delete">${icon('trash')} Xóa dự án</button><button class="button secondary" type="button" id="edit-project">Sửa dự án</button></div>`;
}

function openDetails(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  selectedId = id;
  renderDetails(project);
  details.showModal();
}

function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 4200);
}

function save(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(projects));
    if (message) notify(message);
  } catch {
    notify('Không lưu được vào trình duyệt. Thay đổi chỉ có hiệu lực trong phiên này.');
  }
  renderStats();
  renderProjects();
}

function showPage() {
  const hash = location.hash.slice(1);
  const requested = hash === "lien-he" ? "ho-so" : hash;
  page = Object.hasOwn(pages, requested) ? requested : 'tong-quan';
  $('#hero').hidden = $('#stats').hidden = page !== 'tong-quan';
  $('#project-section').hidden = !['tong-quan', 'du-an'].includes(page);
  $('#profile-section').hidden = page !== 'ho-so';
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    if (link.hash === `#${page}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  renderProjects();
}

function editProject(project) {
  editingId = project?.id;
  returningToDetails = details.open;
  if (returningToDetails) details.close();
  projectForm.reset();
  $('#editor-heading').textContent = project ? 'Sửa dự án' : 'Tạo dự án';
  for (const field of ['name', 'description', 'status', 'due', 'url']) {
    projectForm.elements[field].setCustomValidity('');
    if (project) projectForm.elements[field].value = project[field] || '';
  }
  editor.showModal();
}

document.querySelectorAll('[data-icon]').forEach(element => { element.innerHTML = icon(element.dataset.icon); });
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-new')) editProject();
  if (button.hasAttribute('data-close')) button.closest('dialog').close();
  if (button.dataset.filter) {
    filter = button.dataset.filter;
    renderProjects();
  }
  if (button.dataset.stat) {
    filter = button.dataset.stat;
    query.value = '';
    location.hash = 'du-an';
  }
  if (button.dataset.project) openDetails(button.dataset.project);
  if (button.id === 'edit-project') editProject(projects.find(project => project.id === selectedId));
  if (button.id === 'ask-delete') {
    const project = projects.find(item => item.id === selectedId);
    $('#delete-message').textContent = `Dự án “${project.name}” sẽ bị xóa.`;
    confirmDelete.showModal();
  }
  if (button.id === 'delete-project') {
    confirmDelete.close();
    details.close();
    projects = projects.filter(project => project.id !== selectedId);
    save('Đã xóa dự án.');
    $('#project-section [data-new]').focus();
  }
});

editor.addEventListener('close', () => {
  if (returningToDetails) {
    returningToDetails = false;
    openDetails(editingId);
  }
});
projectForm.addEventListener('input', event => event.target.setCustomValidity?.(''));
projectForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(projectForm));
  const name = data.name.trim();
  const url = safeUrl(data.url);
  if (!name) {
    projectForm.elements.name.setCustomValidity('Hãy nhập tên dự án.');
    projectForm.reportValidity();
    return;
  }
  if (data.url && !url) {
    projectForm.elements.url.setCustomValidity('Hãy nhập liên kết bắt đầu bằng http:// hoặc https://.');
    projectForm.reportValidity();
    return;
  }
  const changes = { ...data, name, description: data.description.trim(), url, updated: Date.now() };
  if (editingId) Object.assign(projects.find(project => project.id === editingId), changes);
  else {
    projects.push({ ...changes, id: crypto.randomUUID() });
    filter = 'all';
    query.value = '';
  }
  editor.close();
  save(editingId ? 'Đã cập nhật dự án.' : 'Đã tạo dự án.');
  if (!editingId) $('#projects .card-open')?.focus();
});

query.addEventListener('input', () => {
  filter = 'all';
  if (!['tong-quan', 'du-an'].includes(page)) location.hash = 'du-an';
  renderProjects();
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
    event.preventDefault();
    query.focus();
  }
});
$('#sort').addEventListener('change', renderProjects);
window.addEventListener('hashchange', () => { showPage(); window.scrollTo(0, 0); });
renderStats();
showPage();
if (storageUnavailable) notify('Chưa thể đọc dữ liệu đã lưu trong trình duyệt.');
