export type Severity = 'success' | 'info' | 'warn' | 'danger' | 'secondary';

export function severiteStatut(s: string): Severity {
  switch (s) {
    case 'actif':
    case 'active':
    case 'disponible':
    case 'libre':
    case 'validee':
    case 'terminee':
    case 'acceptee':
    case 'resolue':
    case 'resolu':
      return 'success';
    case 'en_service':
    case 'en_cours':
    case 'verifiee':
    case 'affectee':
      return 'info';
    case 'en_maintenance':
    case 'occupe':
    case 'en_attente':
    case 'inachevee':
    case 'expiree':
      return 'warn';
    case 'inactif':
    case 'inactive':
    case 'hors_service':
    case 'suspendu':
    case 'annulee':
    case 'refusee':
    case 'nouvelle':
    case 'nouveau':
    case 'annule':
      return 'danger';
    default:
      return 'secondary';
  }
}

const LIBELLES: Record<string, string> = {
  en_attente: 'En attente',
  en_cours: 'En cours',
  validee: 'Validée',
  valide: 'Validé',
  verifiee: 'Vérifiée',
  annulee: 'Annulée',
  annule: 'Annulé',
  affectee: 'Affectée',
  terminee: 'Terminée',
  inachevee: 'Inachevée',
  acceptee: 'Acceptée',
  refusee: 'Refusée',
  expiree: 'Expirée',
  a_recuperer: 'À récupérer',
  recupere: 'Récupéré',
  livre: 'Livré',
  depose: 'Déposé',
  occupe: 'Occupé',
  hors_service: 'Hors service',
  en_service: 'En service',
  en_maintenance: 'En maintenance',
  nouvelle: 'Nouvelle',
  nouveau: 'Nouveau',
  resolue: 'Résolue',
  resolu: 'Résolu',
  echoue: 'Échoué'
};

export function labelStatut(s: string): string {
  if (LIBELLES[s]) return LIBELLES[s];
  const t = s.replace(/_/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}