import { renderPictures } from './render.js';
import { openBigPicture } from './big-picture.js';
import { getData } from './api.js';
import { initFilters } from './filters.js';
import { showLoadErrorMessage } from './messages.js';
import './form.js';

const showPhotos = initFilters((photos) => renderPictures(photos, openBigPicture));

getData()
  .then(showPhotos)
  .catch(showLoadErrorMessage);
