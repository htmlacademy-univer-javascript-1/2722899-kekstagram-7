import { renderPictures } from './render.js';
import { openBigPicture } from './big-picture.js';
import { getData } from './api.js';
import { initFilters } from './filters.js';
import { showLoadErrorMessage } from './messages.js';
import './form.js';

getData()
  .then((photos) => {
    const showPictures = (pictures) => renderPictures(pictures, openBigPicture);
    showPictures(photos);
    initFilters(photos, showPictures);
  })
  .catch(showLoadErrorMessage);
