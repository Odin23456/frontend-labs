const rateBox = document.getElementById('rateBox');
const rateValue = document.getElementById('rateValue');
const rateText = document.getElementById('rateText');
const rateNote = document.getElementById('rateNote');
const refreshRate = document.getElementById('refreshRate');

const RATE_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/rub.json';
const DEMO_EUR_PER_RUB = 0.011;

const moneyFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
const rateFormatter = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function updatePrices(eurPerRub) {
  document.querySelectorAll('.product__bottom strong').forEach(function (priceEl) {
    let wrap = priceEl.parentElement;
    if (!wrap.classList.contains('product__price')) {
      wrap = document.createElement('div');
      wrap.className = 'product__price';
      priceEl.before(wrap);
      wrap.appendChild(priceEl);
    }

    let euroEl = wrap.querySelector('.product__eur');
    if (!euroEl) {
      euroEl = document.createElement('span');
      euroEl.className = 'product__eur';
      wrap.appendChild(euroEl);
    }

    const rub = Number(priceEl.textContent.replace(/\D/g, ''));
    euroEl.textContent = '≈ ' + moneyFormatter.format(rub * eurPerRub) + ' €';
  });
}

function renderRate(data, isDemo) {
  const eurPerRub = data.rates.eur;
  const rubPerEur = 1 / eurPerRub;

  rateValue.textContent = '1 € ≈ ' + rateFormatter.format(rubPerEur) + ' ₽';
  rateText.textContent = isDemo
    ? 'Курс для пересчёта цен (демо-данные).'
    : 'Курс на ' + data.date.split('-').reverse().join('.') + ' · цены в рублях, пересчёт в евро.';
  rateNote.textContent = isDemo ? 'API недоступен' : 'Данные получены через fetch';
  rateBox.dataset.state = isDemo ? 'warning' : 'success';
  updatePrices(eurPerRub);
}

function loadRate() {
  rateBox.dataset.state = 'loading';
  rateValue.textContent = '—';
  rateText.textContent = 'Узнаём актуальный курс…';
  rateNote.textContent = '';
  refreshRate.disabled = true;

  fetch(RATE_URL)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Ошибка запроса: ' + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      renderRate({ rates: data.rub, date: data.date }, false);
    })
    .catch(function (error) {
      console.warn('API курсов недоступен, показаны демо-данные:', error);
      const date = new Date().toISOString().slice(0, 10);
      renderRate({ rates: { eur: DEMO_EUR_PER_RUB }, date: date }, true);
    })
    .finally(function () {
      refreshRate.disabled = false;
    });
}

refreshRate.addEventListener('click', loadRate);
loadRate();

/* ---------- Корзина ---------- */
const cartCountEl = document.getElementById('cartCount');
const toastEl = document.getElementById('toast');
let cartCount = 0;
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.remove('is-visible');
  }, 2500);
}

document.querySelectorAll('.button--small').forEach(function (button) {
  button.addEventListener('click', function () {
    cartCount += 1;
    cartCountEl.textContent = String(cartCount);
    showToast('«' + button.dataset.name + '» добавлен в корзину');
  });
});

/* ---------- Форма заявки ---------- */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

document.getElementById('submitRequest').addEventListener('click', function () {
  const name = contactForm.elements.name.value.trim();
  const phone = contactForm.elements.phone.value.trim();

  if (!name || !phone) {
    formStatus.textContent = 'Заполните имя и телефон.';
    return;
  }

  formStatus.textContent = 'Спасибо, ' + name + '! Мы перезвоним в течение 15 минут.';
  contactForm.reset();
});
