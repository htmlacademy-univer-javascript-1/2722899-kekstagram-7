import { renderPictures } from './render.js';
import { openBigPicture } from './big-picture.js';
import { getData } from './api.js';
import { showErrorMessage } from './messages.js';
import './form.js';

getData()
  .then((photos) => {
    renderPictures(photos, openBigPicture);
    document.querySelector('.img-filters').classList.remove('img-filters--inactive');
  })
  .catch(() => {
    showErrorMessage();
  });
