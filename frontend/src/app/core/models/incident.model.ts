export interface AlerteResume {
  id_alerte: number;
  niveau_priorite: string;
  statut: string;
  libelle: string;
  date_creation: string;
  date_resolution: string | null;
}

export interface Incident {
  id_incident: number;
  id_livraison: number;
  numero_suivi: string;
  type_incident: string;
  description: string;
  statut: 'nouveau' | 'en_cours' | 'resolu';
  id_declarant: number;
  declarant: string;
  declarant_role: string;
  id_responsable: number | null;
  responsable: string | null;
  date_creation: string;
  date_resolution: string | null;
  alertes?: AlerteResume[];
}

export interface Alerte {
  id_alerte: number;
  id_livraison: number | null;
  numero_suivi: string | null;
  id_incident: number | null;
  type_alerte: string;
  libelle: string;
  niveau_priorite: 'faible' | 'moyen' | 'eleve';
  statut: 'nouvelle' | 'en_cours' | 'resolue';
  id_responsable: number | null;
  responsable: string | null;
  date_creation: string;
  date_resolution: string | null;
  incident?: Incident | null;
}