(() => {
  'use strict';
  const params = new URLSearchParams(window.location.search);
  const fieldId = params.get('id') || '';
  const title = document.getElementById('fieldTitle');
  const description = document.getElementById('fieldDescription');
  const profileRoot = document.getElementById('fieldProfileContent');
  const list = document.getElementById('fieldModels');

  const savedTheme = (() => {
    try { return localStorage.getItem('sciaverse-theme') || 'dark'; } catch { return 'dark'; }
  })();
  document.documentElement.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';

  function node(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  }

  function showError(message) {
    title.textContent = 'Không tìm thấy lĩnh vực';
    description.textContent = message;
    profileRoot.replaceChildren();
    list.replaceChildren();
  }

  function renderList(parent, values) {
    const ul = node('ul', 'field-profile-list');
    values.forEach(value => ul.append(node('li', '', value)));
    parent.append(ul);
  }

  function renderProfile(profile) {
    profileRoot.replaceChildren();
    const blocks = [
      ['Phạm vi nghiên cứu', profile.scope, null],
      ['Cơ sở khoa học', null, profile.foundations],
      ['Đối tượng nghiên cứu', null, profile.objects],
      ['Phương pháp nghiên cứu', null, profile.methods],
      ['Hệ công cụ', null, profile.tools],
      ['Định hướng LAB', profile.labScope, null],
      ['Trạng thái LAB', profile.labStatus, null]
    ];
    blocks.forEach(([heading, paragraph, items]) => {
      const section = node('section', 'field-profile-block');
      section.append(node('h3', '', heading));
      if (paragraph) section.append(node('p', '', paragraph));
      if (items) renderList(section, items);
      profileRoot.append(section);
    });
  }

  function renderModels(models, labs) {
    const availableModels = models.filter(model =>
      model.fieldId === fieldId &&
      model.scientificStatus === 'validated' &&
      model.implementationStatus === 'verified-in-build' &&
      Boolean(model.implementationPath)
    );
    const availableLabs = labs
      .filter(lab => lab.fieldId === fieldId && Boolean(lab.implementationPath))
      .map(lab => ({ title: lab.title, implementationPath: lab.implementationPath }));
    list.replaceChildren();
    [...availableModels, ...availableLabs].forEach(model => {
      const item = node('a', 'standalone-item');
      item.href = model.implementationPath;
      item.append(node('h3', '', model.title));
      list.append(item);
    });
    list.dataset.modelCount = String(availableModels.length);
    list.dataset.labCount = String(availableLabs.length);
  }

  Promise.all([
    fetch('data/fields.json').then(response => {
      if (!response.ok) throw new Error('Không tải được danh mục lĩnh vực.');
      return response.json();
    }),
    fetch('data/model-registry.json').then(response => {
      if (!response.ok) throw new Error('Không tải được danh mục mô hình.');
      return response.json();
    }),
    fetch('data/virtual-labs.json').then(response => {
      if (!response.ok) throw new Error('Không tải được danh mục thí nghiệm.');
      return response.json();
    }),
    fetch('data/history-labs.json').then(response => {
      if (!response.ok) throw new Error('Không tải được danh mục LAB lịch sử.');
      return response.json();
    })
  ]).then(([fields, models, labs, historyLabs]) => {
    const field = fields.find(item => item.id === fieldId);
    if (!field) {
      showError('Liên kết lĩnh vực không hợp lệ hoặc lĩnh vực chưa được đăng ký.');
      return;
    }
    if (!field.profile) throw new Error('Hồ sơ khoa học của lĩnh vực chưa được khai báo.');
    title.textContent = field.name;
    description.textContent = field.description;
    document.title = 'SCIAVERSE — ' + field.name;
    renderProfile(field.profile);
    renderModels(models, [...labs, ...historyLabs]);
  }).catch(error => showError(error.message || 'Không thể tải nội dung lĩnh vực.'));
})();
