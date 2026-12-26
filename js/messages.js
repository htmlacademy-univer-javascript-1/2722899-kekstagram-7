const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;

const showMessage = (template, title, buttonText) => {
  const message = template.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');

  if (title) {
    message.querySelector('h2').textContent = title;
    button.textContent = buttonText;
  }

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onEscKeydown, true);
  };

  function onEscKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onEscKeydown, true);
  document.body.append(message);
  button.focus();
};

export const showSuccessMessage = () => showMessage(successTemplate);

export const showErrorMessage = () => showMessage(errorTemplate);

export const showLoadErrorMessage = () => showMessage(errorTemplate, 'Не удалось загрузить фотографии. Обновите страницу.', 'Закрыть');
