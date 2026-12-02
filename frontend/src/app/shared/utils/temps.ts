/** « il y a 3 min », « à l'instant »… à partir d'un âge en secondes. */
export function ageTexte(secondes: number | null | undefined): string {
  if (secondes === null || secondes === undefined) return 'position inconnue';
  if (secondes < 60) return "à l'instant";
  const min = Math.floor(secondes / 60);
  if (min < 60) return `il y a ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `il y a ${h} h`;
  return `il y a ${Math.floor(h / 24)} j`;
}