// ===== Задание 1: форма, валидация, таблица, localStorage =====
const STORAGE_KEY = 'lab3_rows';

const initialRows = [
  { name: 'Иван Петров', email: 'ivan@example.ru', phone: '+7 999 123-45-67' },
  { name: 'Мария Смирнова', email: 'maria.smirnova@example.com', phone: '+7 916 555-22-11' },
  { name: 'Алексей Кузнецов', email: 'alex@mail.ru', phone: '+7 903 444-33-22' }
];

const form = document.getElementById('userForm');
const tableBody = document.getElementById('tableBody');
const rowCount = document.getElementById('rowCount');
const formStatus = document.getElementById('formStatus');
const resetBtn = document.getElementById('resetBtn');

const fields = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone')
};
const errors = {
  name: document.getElementById('nameError'),
  email: document.getElementById('emailError'),
  phone: document.getElementById('phoneError')
};

function loadRows() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Не удалось прочитать localStorage:', e);
  }
  return initialRows.slice();
}

let rows = loadRows();

function saveRows() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
}

function clearErrors() {
  Object.keys(fields).forEach((key) => {
    fields[key].classList.remove('is-invalid');
    errors[key].textContent = '';
  });
  formStatus.textContent = '';
  formStatus.className = 'form__status';
}

function validate() {
  let ok = true;
  clearErrors();

  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const phone = fields.phone.value.trim();

  if (!name) {
    errors.name.textContent = 'Введите имя';
    fields.name.classList.add('is-invalid');
    ok = false;
  }

  if (!email) {
    errors.email.textContent = 'Введите email';
    fields.email.classList.add('is-invalid');
    ok = false;
  } else if (!/^[^\s@]+@[^\s@]+\.(com|ru|org|net|mail\.ru)$/i.test(email)) {
    errors.email.textContent = 'Некорректный email (нужны @ и домен, например .com или .ru)';
    fields.email.classList.add('is-invalid');
    ok = false;
  }

  if (!phone) {
    errors.phone.textContent = 'Введите телефон';
    fields.phone.classList.add('is-invalid');
    ok = false;
  }

  return ok ? { name, email, phone } : null;
}

function renderTable() {
  tableBody.innerHTML = '';

  rows.forEach((row, index) => {
    const tr = document.createElement('tr');

    [row.name, row.email, row.phone].forEach((value) => {
      const td = document.createElement('td');
      td.textContent = value;
      tr.appendChild(td);
    });

    const tdAction = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-del';
    delBtn.textContent = 'Удалить';
    delBtn.addEventListener('click', () => {
      rows.splice(index, 1);
      saveRows();
      renderTable();
    });
    tdAction.appendChild(delBtn);
    tr.appendChild(tdAction);

    tableBody.appendChild(tr);
  });

  rowCount.textContent = '(' + rows.length + ')';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = validate();
  if (!data) {
    formStatus.textContent = 'Проверьте выделенные поля';
    formStatus.className = 'form__status fail';
    return;
  }

  rows.push(data);
  saveRows();
  renderTable();
  form.reset();
  formStatus.textContent = 'Запись добавлена';
  formStatus.className = 'form__status ok';
});

resetBtn.addEventListener('click', () => {
  rows = initialRows.slice();
  saveRows();
  renderTable();
  clearErrors();
});

renderTable();

// ===== Задание 2: слайдер без библиотек =====
const track = document.getElementById('sliderTrack');
const slides = track.querySelectorAll('.slide');
const counter = document.getElementById('slideCounter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const INTERVAL = 5000;

let current = 0;
let timerId = null;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  track.style.transform = 'translateX(-' + current * 100 + '%)';
  counter.textContent = (current + 1) + ' / ' + slides.length;
}

function startAuto() {
  stopAuto();
  timerId = setInterval(() => showSlide(current + 1), INTERVAL);
}

function stopAuto() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function step(delta) {
  showSlide(current + delta);
  startAuto();
}

prevBtn.addEventListener('click', () => step(-1));
nextBtn.addEventListener('click', () => step(1));

showSlide(0);
startAuto();
