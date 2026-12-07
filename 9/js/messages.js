const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;
const body = document.querySelector('body');

let currentMessageElement = null;
let currentOnCloseCallback = null;

const closeMessage = () => {
  if (currentMessageElement) {
    currentMessageElement.remove();
    currentMessageElement = null;
    document.removeEventListener('keydown', onEscKeydown);
    document.removeEventListener('click', onDocumentClick);

    if (currentOnCloseCallback) {
      currentOnCloseCallback();
      currentOnCloseCallback = null;
    }
  }
};

function onEscKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeMessage();
  }
}

function onDocumentClick(evt) {
  if (currentMessageElement && !currentMessageElement.contains(evt.target)) {
    closeMessage();
  }
}

export const showSuccessMessage = () => {
  const message = successTemplate.cloneNode(true);
  const successBlock = message.querySelector('.success');
  const successButton = message.querySelector('.success__button');

  currentMessageElement = successBlock;
  currentOnCloseCallback = null;

  body.appendChild(successBlock);

  successButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onEscKeydown);
  document.addEventListener('click', onDocumentClick);
};

export const showErrorMessage = (onClose) => {
  const message = errorTemplate.cloneNode(true);
  const errorBlock = message.querySelector('.error');
  const errorButton = message.querySelector('.error__button');

  currentMessageElement = errorBlock;
  currentOnCloseCallback = onClose;

  body.appendChild(errorBlock);

  errorButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onEscKeydown);
  document.addEventListener('click', onDocumentClick);
};
