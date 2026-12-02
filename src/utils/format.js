const MONTHS = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

/**
 * Convertit une date OMDb ("15 Nov 2005") au format français (15/11/2005).
 * Renvoie null si la date est absente ou invalide.
 */
export function formatDateFr(dateString) {
  if (!dateString || dateString === 'N/A') return null;

  const [day, month, year] = dateString.split(' ');
  if (!(month in MONTHS)) return null;

  const date = new Date(Number(year), MONTHS[month], Number(day));
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
