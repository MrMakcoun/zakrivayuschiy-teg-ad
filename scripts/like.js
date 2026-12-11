const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const iconButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  const buttonText = likeButton.querySelector('.button__text');
  let textTimer;

  function toggleLike() {
    const liked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(liked));
    iconButton.setAttribute('aria-label', liked ? 'Убрать отметку «Нравится»' : 'Поставить отметку «Нравится»');
    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      buttonText.textContent = liked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
