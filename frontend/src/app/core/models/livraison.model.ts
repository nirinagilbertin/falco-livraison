import { ColisFiche, DestinataireFiche, HistoriqueFiche } from './demande.model';

type Montant = number | string;

export interface LivraisonListe {
  id_livraison: number;
  statut: string;
  date_creation: string;
  motif_inachevement: string | null;
  date_reprogrammation: string | null;
  id_demande: number;
  numero_suivi: string;
  statut_demande: string;
  adresse_recuperation: string;
  adresse_livraison: string;
  distance_estimee: Montant;
  expediteur_nom: string;
  livreur_nom: string | null;
  proposition_livreur_nom: string | null;
}

export interface AffectationFiche {
  id_affectation: number;
  id_livreur: number;
  type_recuperation: 'expediteur' | 'depot';
  statut: string;
  date_proposition: string;
  date_reponse: string | null;
  expire_le: string | null;
  livreur_nom: string;
  livreur_prenom: string;
  immatriculation: string | null;
}

export interface AlerteFiche {
  id_alerte?: number;
  type_alerte?: string;
  libelle?: string;
  niveau_priorite?: string;
  statut?: string;
  date_creation?: string;
}

export interface HistoriqueLivraison extends HistoriqueFiche {
  id_compte: number | null;
}

export interface LivraisonFiche {
  id_livraison: number;
  statut: string;
  date_affectation: string | null;
  date_debut: string | null;
  date_fin: string | null;
  motif_inachevement: string | null;
  date_reprogrammation: string | null;
  demande: {
    id_demande: number;
    numero_suivi: string;
    statut: string;
    adresse_recuperation: string;
    adresse_livraison: string;
    distance_estimee: Montant;
    poids_total: Montant;
    latitude_recuperation: Montant;
    longitude_recuperation: Montant;
    latitude_livraison: Montant;
    longitude_livraison: Montant;
  };
  expediteur: { nom_complet: string; telephone: string } | null;
  colis: ColisFiche[];
  destinataires: DestinataireFiche[];
  affectations: AffectationFiche[];
  historique: HistoriqueLivraison[];
  alertes: AlerteFiche[];
}

export interface LivreurEligible {
  id_livreur: number;
  nom?: string;
  prenom?: string;
  immatriculation?: string | null;
  distance_km?: Montant | null;
  distance?: Montant | null;
}

export interface BilanRedistribution {
  reactivated: number;
  proposed: number;
}