/**
 * Retarde l'exécution d'une fonction tant qu'elle est rappelée
 * avant la fin du délai (utile pour la recherche en temps réel).
 */
export function debounce(callback, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}
