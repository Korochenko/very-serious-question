import './style.css';

function noButton() {
  document.querySelector('.js-text').innerHTML = `?????????????????`;
  document.querySelector('.image').src = `/surprised-cat.webp`;

  const top = Math.floor(Math.random() * 100);
  const left = Math.floor(Math.random() * 100);

  document.querySelector('.button--no').style.position = 'absolute';
  document.querySelector('.button--no').style.top = `${top}%`;
  document.querySelector('.button--no').style.left = `${left}%`;
}

function yesButton() {
  document.querySelector(
    '.js-text'
  ).innerHTML = `і я тебе люблю моя хороша!!!!)))`;
  document.querySelector('.image').src = `/happy-cat.jpg`;
  document.querySelector('.buttons').style.display = 'none';
}

document.querySelector('.button--no').addEventListener('click', noButton);
document.querySelector('.button--yes').addEventListener('click', yesButton);
