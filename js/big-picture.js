import { isEscapeKey } from './utils.js';

const COMMENTS_STEP = 5;
const AVATAR_SIZE = 35;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsList = bigPicture.querySelector('.social__comments');
const caption = bigPicture.querySelector('.social__caption');
const commentCounter = bigPicture.querySelector('.social__comment-count');
const shownCommentsCount = commentCounter.querySelector('.social__comment-shown-count');
const totalCommentsCount = commentCounter.querySelector('.social__comment-total-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCount = 0;

const createComment = ({ avatar, name, message }) => {
  const comment = document.createElement('li');
  comment.classList.add('social__comment');

  const picture = document.createElement('img');
  picture.classList.add('social__picture');
  picture.src = avatar;
  picture.alt = name;
  picture.width = AVATAR_SIZE;
  picture.height = AVATAR_SIZE;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = message;

  comment.append(picture, text);
  return comment;
};

const updateCounter = () => {
  shownCommentsCount.textContent = shownCount;
  totalCommentsCount.textContent = currentComments.length;
  commentsLoader.classList.toggle('hidden', shownCount >= currentComments.length);
};

const renderNextComments = () => {
  const nextComments = currentComments.slice(shownCount, shownCount + COMMENTS_STEP);
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => fragment.appendChild(createComment(comment)));
  commentsList.appendChild(fragment);

  shownCount += nextComments.length;
  updateCounter();
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

export const openBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImage.src = url;
  bigPictureImage.alt = description;
  likesCount.textContent = likes;
  caption.textContent = description;

  currentComments = comments;
  shownCount = 0;
  commentsList.textContent = '';
  commentCounter.classList.remove('hidden');
  renderNextComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onCloseButtonClick = () => closeBigPicture();
const onCommentsLoaderClick = () => renderNextComments();

closeButton.addEventListener('click', onCloseButtonClick);
commentsLoader.addEventListener('click', onCommentsLoaderClick);
