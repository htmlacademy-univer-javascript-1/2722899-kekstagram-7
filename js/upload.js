export const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const defaultImage = previewImage.getAttribute('src');

let previewUrl = null;

export const setPreview = (file) => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = file ? URL.createObjectURL(file) : null;
  previewImage.src = previewUrl || defaultImage;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = previewUrl ? `url("${previewUrl}")` : '';
  });
};
