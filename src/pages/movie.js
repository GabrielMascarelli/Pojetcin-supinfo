import { getMovieById } from '../api/omdb.js';
import { createPoster } from '../components/movieCard.js';
import { createElement } from '../utils/dom.js';
import { formatDateFr } from '../utils/format.js';

const NOT_AVAILABLE = 'Non communiqué';

const title = document.querySelector('#movie-title');
const status = document.querySelector('#status');
const details = document.querySelector('#movie-details');

/** Ajoute une ligne « libellé : valeur » à une liste de définitions. */
function addFact(list, label, value) {
  const text = value && value !== 'N/A' ? value : NOT_AVAILABLE;
  list.append(createElement('dt', null, label), createElement('dd', null, text));
}

/** Crée la liste des notes obtenues par le film (IMDb, Rotten Tomatoes…). */
function createRatings(ratings) {
  const list = createElement('ul', 'movie-details__ratings');
  ratings.forEach(({ Source, Value }) => {
    list.append(createElement('li', null, `${Source} : ${Value}`));
  });
  return list;
}

/** Affiche toutes les informations du film dans la page. */
function renderMovie(movie) {
  document.title = `${movie.Title} – Ciné Village`;
  title.textContent = movie.Title;

  const info = createElement('div', 'movie-details__info');

  const facts = createElement('dl', 'movie-details__facts');
  addFact(facts, 'Genre', movie.Genre);
  addFact(facts, 'Acteurs', movie.Actors);
  addFact(facts, 'Sortie en DVD', formatDateFr(movie.DVD));

  info.append(
    facts,
    createElement('h2', null, 'Résumé'),
    createElement('p', 'movie-details__plot', movie.Plot !== 'N/A' ? movie.Plot : NOT_AVAILABLE),
  );

  if (movie.Ratings?.length) {
    info.append(createElement('h2', null, 'Notes'), createRatings(movie.Ratings));
  }

  details.replaceChildren(createPoster(movie, 'movie-details__poster'), info);
}

/** Récupère l'identifiant du film dans l'URL et charge ses détails. */
async function init() {
  const movieId = new URLSearchParams(window.location.search).get('id');

  if (!movieId) {
    title.textContent = 'Film introuvable';
    status.textContent = 'Aucun film sélectionné.';
    return;
  }

  status.textContent = 'Chargement du film…';

  try {
    const movie = await getMovieById(movieId, 'full');
    renderMovie(movie);
    status.textContent = '';
  } catch (error) {
    title.textContent = 'Film introuvable';
    status.textContent = `Impossible de charger le film : ${error.message}`;
  }
}

init();
