import { debounce, getRandomInteger } from './utils.js';

const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const buttons = filters.querySelectorAll('.img-filters__button');

const getRandomPhotos = (photos) => {
  const remaining = photos.slice();
  const result = [];

  while (result.length < RANDOM_PHOTOS_COUNT && remaining.length > 0) {
    const index = getRandomInteger(0, remaining.length - 1);
    result.push(remaining.splice(index, 1)[0]);
  }

  return result;
};

const filterPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((a, b) => b.comments.length - a.comments.length);
    default:
      return photos;
  }
};

export const initFilters = (photos, onFilterChange) => {
  const updatePictures = debounce((filterId) => {
    onFilterChange(filterPhotos(photos, filterId));
  }, RENDER_DELAY);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      filters.querySelector(`.${ACTIVE_CLASS}`).classList.remove(ACTIVE_CLASS);
      button.classList.add(ACTIVE_CLASS);
      updatePictures(button.id);
    });
  });

  filters.classList.remove('img-filters--inactive');
};
