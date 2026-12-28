import { isEscapeKey } from './utils.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { setPreview } from './upload.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const SUBMIT_TEXT = 'Опубликовать';
const SENDING_TEXT = 'Отправка...';

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtagInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  successClass: 'img-upload__field-wrapper--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-wrapper--error'
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsFormat = (value) =>
  getHashtags(value).every((hashtag) => HASHTAG_REGEXP.test(hashtag));

const validateHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS;

const validateHashtagUniqueness = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
};

const validateDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagInput, validateHashtagsFormat, 'Хэш-тег начинается с #, состоит из букв и цифр и не длиннее 20 символов', 3, true);
pristine.addValidator(hashtagInput, validateHashtagsCount, `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`, 2, true);
pristine.addValidator(hashtagInput, validateHashtagUniqueness, 'Хэш-теги не должны повторяться', 1, true);
pristine.addValidator(descriptionInput, validateDescription, `Комментарий не длиннее ${MAX_COMMENT_LENGTH} символов`);

const blockSubmitButton = () => {
  submitButton.disabled = true;
  submitButton.textContent = SENDING_TEXT;
};

const unblockSubmitButton = () => {
  submitButton.disabled = false;
  submitButton.textContent = SUBMIT_TEXT;
};

const resetFormState = () => {
  form.reset();
  setPreview();
  pristine.reset();
  resetScale();
  resetEffects();
};

const closeForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  resetFormState();
};

const openForm = () => {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeForm();
  }
}

const onTextFieldKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
};

const onFileInputChange = () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }

  setPreview(file);
  openForm();
};

const onCancelButtonClick = (evt) => {
  evt.preventDefault();
  closeForm();
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  blockSubmitButton();

  const formData = new FormData(form);

  sendData(formData)
    .then(() => {
      closeForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      unblockSubmitButton();
    });
};

fileInput.addEventListener('change', onFileInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
hashtagInput.addEventListener('keydown', onTextFieldKeydown);
descriptionInput.addEventListener('keydown', onTextFieldKeydown);
form.addEventListener('submit', onFormSubmit);
