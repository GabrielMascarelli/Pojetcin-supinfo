const NO_POSTER = '/no-poster.svg';

/** Renvoie l'URL de l'affiche, ou une image de remplacement si absente. */
export function getPosterUrl(poster) {
  return poster && poster !== 'N/A' ? poster : NO_POSTER;
}

/** Crée un élément HTML avec une classe et un texte optionnels. */
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

/**
 * Crée la carte d'un film (poster, titre, année, résumé, lien).
 * Le résumé n'est affiché que s'il est disponible.
 */
export function createMovieCard(movie) {
  const card = createElement('li', 'movie-card');

  const poster = createElement('img', 'movie-card__poster');
  poster.src = getPosterUrl(movie.Poster);
  poster.alt = `Affiche du film ${movie.Title}`;
  poster.loading = 'lazy';
  poster.width = 300;
  poster.height = 450;
  poster.addEventListener('error', () => { poster.src = NO_POSTER; }, { once: true });

  const body = createElement('div', 'movie-card__body');
  body.append(
    createElement('h2', 'movie-card__title', movie.Title),
    createElement('p', 'movie-card__year', movie.Year),
  );

  if (movie.Plot && movie.Plot !== 'N/A') {
    body.append(createElement('p', 'movie-card__plot', movie.Plot));
  }

  const link = createElement('a', 'movie-card__link', 'En savoir plus');
  link.href = `/movie.html?id=${encodeURIComponent(movie.imdbID)}`;
  link.append(createElement('span', 'visually-hidden', ` sur ${movie.Title}`));
  body.append(link);

  card.append(poster, body);
  return card;
}
