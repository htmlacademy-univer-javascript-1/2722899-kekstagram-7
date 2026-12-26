import { isEscapeKey } from './utils.js';

const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;

const showMessage = (template, isLoadError = false) => {
  const message = template.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');

  if (isLoadError) {
    message.classList.add('data-error');
    message.querySelector('h2').textContent = 'Не удалось загрузить фотографии. Обновите страницу.';
    button.textContent = 'Закрыть';
  }

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  };

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown, true);
  document.body.append(message);
  button.focus();
};

export const showSuccessMessage = () => showMessage(successTemplate);

export const showErrorMessage = () => showMessage(errorTemplate);

export const showLoadErrorMessage = () => showMessage(errorTemplate, true);
