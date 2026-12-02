import { createElement } from '../utils/dom.js';

const NO_POSTER = '/no-poster.svg';

/**
 * Crée l'image d'affiche d'un film.
 * Affiche une image de remplacement si l'affiche est absente ou ne charge pas.
 */
export function createPoster(movie, className) {
  const poster = createElement('img', className);
  poster.src = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : NO_POSTER;
  poster.alt = `Affiche du film ${movie.Title}`;
  poster.width = 300;
  poster.height = 450;
  poster.addEventListener('error', () => { poster.src = NO_POSTER; }, { once: true });
  return poster;
}

/**
 * Crée la carte d'un film (poster, titre, année, résumé, lien).
 * Le résumé n'est affiché que s'il est disponible.
 */
export function createMovieCard(movie) {
  const card = createElement('li', 'movie-card');

  const poster = createPoster(movie, 'movie-card__poster');
  poster.loading = 'lazy';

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
