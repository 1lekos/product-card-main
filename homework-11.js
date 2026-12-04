// 4. Валидация и отправка формы подписки

const subscribeForm = document.querySelector('.subscribe-form');

subscribeForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const email = document.querySelector('#subscribe-email').value;

  console.log({
    email: email
  });

  subscribeForm.reset();
});

// 5. Открытие и закрытие модального окна

const registrationButton = document.querySelector('.registration-button');
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const modalClose = document.querySelector('.modal-close');

const backgroundElements = document.querySelectorAll(
  '.registration-button, .cards, .site-footer'
);

function openModal() {
  modal.classList.add('modal-showed');
  overlay.classList.add('overlay-showed');
  document.body.classList.add('modal-open');

  backgroundElements.forEach(function (element) {
    element.inert = true;
  });

  document.querySelector('#first-name').focus();
}

function closeModal() {
  modal.classList.remove('modal-showed');
  overlay.classList.remove('overlay-showed');
  document.body.classList.remove('modal-open');

  backgroundElements.forEach(function (element) {
    element.inert = false;
  });

  registrationButton.focus();
}

registrationButton.addEventListener('click', openModal);

modalClose.addEventListener('click', closeModal);

overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && modal.classList.contains('modal-showed')) {
    closeModal();
  }
});

// 6. Валидация и отправка формы регистрации

const registrationForm = document.querySelector('.registration-form');
const birthDateInput = document.querySelector('#birth-date');

const today = new Date();

birthDateInput.max = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0')
].join('-');

let user;

registrationForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const firstName = document.querySelector('#first-name').value.trim();
  const lastName = document.querySelector('#last-name').value.trim();
  const birthDate = birthDateInput.value;
  const login = document.querySelector('#login').value;
  const password = document.querySelector('#password').value;
  const repeatPassword = document.querySelector('#repeat-password').value;

  if (!registrationForm.checkValidity() ||
      firstName.length < 2 ||
      lastName.length < 2) {
    alert('Регистрация отклонена. Проверьте правильность заполнения полей.');
    registrationForm.reportValidity();
    return;
  }

  if (password !== repeatPassword) {
    alert('Регистрация отклонена. Пароли не совпадают.');
    return;
  }

  user = {
    firstName: firstName,
    lastName: lastName,
    birthDate: birthDate,
    login: login,
    password: password,
    repeatPassword: repeatPassword,
    createdOn: new Date()
  };

  console.log(user);

  registrationForm.reset();

  closeModal();
});