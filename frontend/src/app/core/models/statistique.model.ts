export interface Periode {
  du: string;
  au: string;
}

type Compteurs = Record<string, number>;

export interface TableauDeBord {
  periode: Periode;
  demandes: { total: number; par_statut: Compteurs };
  livraisons: { total: number; par_statut: Compteurs; taux_terminees_pct: number | null };
  paiements: {
    valides: { nombre: number; montant_total: number };
    echoues: number;
    par_mode: Record<string, { nombre: number; montant: number }>;
  };
  delais: { affectation_moyenne_min: number | null; livraison_moyenne_min: number | null };
  etat_actuel: {
    livreurs: Compteurs;
    vehicules: Compteurs;
    alertes_ouvertes: Compteurs;
    incidents_ouverts: Compteurs;
    comptes_actifs: Compteurs;
  };
}

export interface PointEvolution {
  periode: string;
  demandes_creees: number;
  livraisons_terminees: number;
  revenus: number;
}

export interface Evolution {
  periode: Periode;
  pas: string;
  points: PointEvolution[];
}

export interface StatLivreur {
  id_livreur: number;
  prenom: string;
  nom: string;
  disponibilite: string;
  missions_acceptees: number;
  terminees: number;
  inachevees: number;
  refus: number;
  expirees: number;
  taux_reussite_pct: number | null;
}

export interface StatMoi {
  role: string;
  periode: Periode;
  demandes: { total: number; par_statut: Compteurs };
  livraisons: Compteurs;
  depense: { paiements_valides: number; montant_total: number; montant_moyen: number | null };
  incidents_declares: number;
}