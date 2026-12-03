import { Severity } from '../../shared/utils/statut';

export const TYPES_INCIDENT = [
  { value: 'colis_non_conforme', label: 'Colis non conforme' },
  { value: 'adresse_incorrecte', label: 'Adresse incorrecte' },
  { value: 'expediteur_absent', label: 'Expéditeur absent' },
  { value: 'colis_endommage', label: 'Colis endommagé' },
  { value: 'retard', label: 'Retard' },
  { value: 'accident', label: 'Accident' },
  { value: 'autre', label: 'Autre' },
];

export const TYPES_ALERTE = [
  { value: 'retard', label: 'Retard' },
  { value: 'refus_mission', label: 'Refus de mission' },
  { value: 'absence_reponse', label: 'Absence de réponse' },
  { value: 'aucun_livreur', label: 'Aucun livreur' },
  { value: 'livraison_inachevee', label: 'Livraison inachevée' },
  { value: 'incident', label: 'Incident' },
  { value: 'autre', label: 'Autre' },
];

export const PRIORITES = [
  { value: 'eleve', label: 'Élevée' },
  { value: 'moyen', label: 'Moyenne' },
  { value: 'faible', label: 'Faible' },
];

const dictionnaire = (liste: { value: string; label: string }[]) => new Map(liste.map((e) => [e.value, e.label]));
const incidents = dictionnaire(TYPES_INCIDENT);
const alertes = dictionnaire(TYPES_ALERTE);
const priorites = dictionnaire(PRIORITES);

export const libelleIncident = (t: string) => incidents.get(t) ?? t;
export const libelleAlerte = (t: string) => alertes.get(t) ?? t;
export const libellePriorite = (p: string) => priorites.get(p) ?? p;

export function severitePriorite(p: string): Severity {
  return p === 'eleve' ? 'danger' : p === 'moyen' ? 'warn' : 'secondary';
}

const TYPES_NOTIFICATION: Record<string, string> = {
  alerte: 'Alerte',
  incident: 'Incident',
  changement_statut: 'Statut',
  colis_verifie: 'Paiement',
  mission_proposee: 'Mission',
};
export const libelleNotification = (t: string) => TYPES_NOTIFICATION[t] ?? t.replace(/_/g, ' ');