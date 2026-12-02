const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

/**
 * Envoie une requête à l'API OMDb et renvoie la réponse en JSON.
 * Lève une erreur si la requête échoue ou si OMDb renvoie une erreur.
 */
async function request(params) {
  const url = new URL(BASE_URL);
  url.search = new URLSearchParams({ apikey: API_KEY, ...params });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erreur réseau (${response.status})`);
  }

  const data = await response.json();
  if (data.Response === 'False') {
    throw new Error(data.Error);
  }
  return data;
}

/** Recherche des films par titre (10 résultats par page). */
export async function searchMovies(query, page = 1) {
  const data = await request({ s: query, type: 'movie', page });
  return {
    movies: data.Search,
    total: Number(data.totalResults),
  };
}

/** Récupère les détails d'un film à partir de son identifiant IMDb. */
export function getMovieById(id, plot = 'short') {
  return request({ i: id, plot });
}
