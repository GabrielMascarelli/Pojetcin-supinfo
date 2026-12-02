import { getMovieById } from '../api/omdb.js';
import { createMovieCard } from '../components/movieCard.js';

/** Sélection de films considérés comme tendance (identifiants IMDb). */
const TRENDING_IDS = [
  'tt15239678', // Dune : Deuxième partie
  'tt15398776', // Oppenheimer
  'tt1517268', // Barbie
  'tt22022452', // Vice-Versa 2
  'tt6263850', // Deadpool & Wolverine
  'tt9218128', // Gladiator II
  'tt1262426', // Wicked
  'tt9362722', // Spider-Man : Across the Spider-Verse
  'tt6791350', // Les Gardiens de la Galaxie Vol. 3
  'tt1877830', // The Batman
  'tt1745960', // Top Gun : Maverick
  'tt1630029', // Avatar : La Voie de l'eau
  'tt0816692', // Interstellar
  'tt1375666', // Inception
  'tt7286456', // Joker
  'tt6710474', // Everything Everywhere All at Once
  'tt14230458', // Pauvres Créatures
  'tt12037194', // Furiosa
];

const PAGE_SIZE = 6;

const movieList = document.querySelector('#movie-list');
const status = document.querySelector('#status');
const loadMoreButton = document.querySelector('#load-more');

let nextIndex = 0;

/** Charge et affiche le prochain groupe de films tendance. */
async function loadMovies() {
  const ids = TRENDING_IDS.slice(nextIndex, nextIndex + PAGE_SIZE);

  loadMoreButton.disabled = true;
  status.textContent = 'Chargement des films…';

  try {
    const movies = await Promise.all(ids.map((id) => getMovieById(id)));
    movieList.append(...movies.map(createMovieCard));
    nextIndex += ids.length;
    status.textContent = '';
  } catch (error) {
    status.textContent = `Impossible de charger les films : ${error.message}`;
  } finally {
    loadMoreButton.disabled = false;
    loadMoreButton.hidden = nextIndex >= TRENDING_IDS.length;
  }
}

loadMoreButton.addEventListener('click', loadMovies);
loadMovies();
