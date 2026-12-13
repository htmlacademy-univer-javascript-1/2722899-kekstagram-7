const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

export const getData = () =>
  fetch(`${BASE_URL}/data`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось загрузить данные');
      }
      return response.json();
    });

export const sendData = (body) =>
  fetch(BASE_URL, {
    method: 'POST',
    body
  }).then((response) => {
    if (!response.ok) {
      throw new Error('Не удалось отправить данные');
    }
    return response.json();
  });
