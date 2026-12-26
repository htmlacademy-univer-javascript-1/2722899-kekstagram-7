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

export const initFilters = (render) => {
  let photos;
  let discussedPhotos;
  let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);
  let filterId = activeButton.id;

  const getFilteredPhotos = () => {
    switch (filterId) {
      case 'filter-random':
        return getRandomPhotos(photos);
      case 'filter-discussed':
        if (!discussedPhotos) {
          discussedPhotos = photos.slice().sort((first, second) => second.comments.length - first.comments.length);
        }
        return discussedPhotos;
      default:
        return photos;
    }
  };

  const updatePictures = debounce(() => {
    filterId = activeButton.id;
    if (photos) {
      render(getFilteredPhotos());
    }
  }, RENDER_DELAY);

  const onFilterButtonClick = (evt) => {
    activeButton.classList.remove(ACTIVE_CLASS);
    activeButton = evt.currentTarget;
    activeButton.classList.add(ACTIVE_CLASS);
    updatePictures();
  };

  buttons.forEach((button) => button.addEventListener('click', onFilterButtonClick));

  return (data) => {
    photos = data;
    discussedPhotos = null;
    render(getFilteredPhotos());
    filters.classList.remove('img-filters--inactive');
  };
};
