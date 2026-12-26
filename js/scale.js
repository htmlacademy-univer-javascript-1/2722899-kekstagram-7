import { previewImage } from './upload.js';

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = SCALE_MAX;
const PERCENT_BASE = 100;

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleInput = document.querySelector('.scale__control--value');

const setScale = (value) => {
  scaleInput.value = `${value}%`;
  previewImage.style.transform = `scale(${value / PERCENT_BASE})`;
};

const getScale = () => parseInt(scaleInput.value, 10);

const onSmallerButtonClick = () => {
  setScale(Math.max(getScale() - SCALE_STEP, SCALE_MIN));
};

const onBiggerButtonClick = () => {
  setScale(Math.min(getScale() + SCALE_STEP, SCALE_MAX));
};

export const resetScale = () => setScale(SCALE_DEFAULT);

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);
resetScale();
