import { searchMovies } from '../api/omdb.js';
import { createMovieCard } from '../components/movieCard.js';
import { debounce } from '../utils/debounce.js';

const MIN_QUERY_LENGTH = 3;

/** Traduction des messages d'erreur renvoyés par OMDb. */
const ERROR_MESSAGES = {
  'Movie not found!': 'Aucun film trouvé.',
  'Too many results.': 'Trop de résultats, précisez votre recherche.',
};

const searchInput = document.querySelector('#search-input');
const resultList = document.querySelector('#result-list');
const status = document.querySelector('#status');
const loadMoreButton = document.querySelector('#load-more');

let currentQuery = '';
let currentPage = 1;
let totalResults = 0;
let displayedCount = 0;

/** Vide les résultats affichés et réinitialise la pagination. */
function resetResults() {
  resultList.replaceChildren();
  currentPage = 1;
  totalResults = 0;
  displayedCount = 0;
  loadMoreButton.hidden = true;
}

/** Charge la page de résultats courante et l'ajoute à la liste. */
async function loadResults() {
  const query = currentQuery;

  loadMoreButton.disabled = true;
  status.textContent = 'Recherche en cours…';

  try {
    const { movies, total } = await searchMovies(query, currentPage);

    // Ignore la réponse si l'utilisateur a lancé une autre recherche entre-temps
    if (query !== currentQuery) return;

    resultList.append(...movies.map(createMovieCard));
    totalResults = total;
    displayedCount += movies.length;
    status.textContent = `${totalResults} résultat(s) pour « ${query} »`;
  } catch (error) {
    if (query !== currentQuery) return;
    status.textContent = ERROR_MESSAGES[error.message] ?? `Erreur : ${error.message}`;
  } finally {
    loadMoreButton.disabled = false;
    loadMoreButton.hidden = displayedCount >= totalResults;
  }
}

/** Lance une nouvelle recherche à partir du texte saisi. */
function handleSearch() {
  const query = searchInput.value.trim();
  if (query === currentQuery) return;

  currentQuery = query;
  resetResults();

  if (query.length < MIN_QUERY_LENGTH) {
    status.textContent = query ? `Saisissez au moins ${MIN_QUERY_LENGTH} caractères.` : '';
    return;
  }

  loadResults();
}

searchInput.addEventListener('input', debounce(handleSearch, 400));

loadMoreButton.addEventListener('click', () => {
  currentPage += 1;
  loadResults();
});
