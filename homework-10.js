// Импорт массива товаров
import { products } from './products.js';


// 3. Отображение карточек через template

function renderCards(productsToRender) {
  const cardsContainer = document.querySelector('.products__list');
  const cardTemplate = document.querySelector('#card-template');

  cardsContainer.innerHTML = '';

  productsToRender.forEach(function (product) {
    const card = cardTemplate.content.cloneNode(true);

    const image = card.querySelector('.product-card__image');
    image.src = product.image;
    image.alt = product.name;

    card.querySelector('.product-card__tag').textContent = product.skinType;
    card.querySelector('.product-card__title').textContent = product.name;
    card.querySelector('.product-card__text').textContent = product.description;

    const ingredientsList = card.querySelector('.product-card__ingredients');

    product.ingredients.forEach(function (ingredient) {
      const ingredientItem = document.createElement('li');
      ingredientItem.textContent = ingredient;
      ingredientsList.append(ingredientItem);
    });

    card.querySelector('.product-card__price-value').textContent =
      product.price.toLocaleString('ru-RU') + ' ₽';

    cardsContainer.append(card);
  });
}


// 4. Получение массива объектов с названиями и описаниями

const productDescriptions = products.reduce(function (result, product) {
  result.push({
    [product.name]: product.description
  });

  return result;
}, []);

console.log(productDescriptions);


// 5. Получение количества карточек через prompt

function getCardsCount() {
  const answer = prompt('Сколько карточек отобразить? От 1 до 5');

  if (answer === null) {
    return 5;
  }

  const count = Number(answer);

  if (!Number.isInteger(count) || count < 1 || count > 5) {
    alert('Введите число от 1 до 5');
    return getCardsCount();
  }

  return count;
}


// Запуск отображения карточек

const cardsCount = getCardsCount();

renderCards(products.slice(0, cardsCount));
