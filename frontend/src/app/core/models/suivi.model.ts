type Nombre = number | string;

export interface PositionLivreur {
  id_livreur: number;
  prenom: string;
  nom: string;
  telephone: string;
  disponibilite: 'libre' | 'occupe' | 'hors_service';
  latitude: Nombre | null;
  longitude: Nombre | null;
  date_position: string | null;
  age_secondes: number | null;
  numero_suivi_en_cours: string | null;
  ancienne: boolean;
}

export interface PositionInfo {
  latitude: Nombre;
  longitude: Nombre;
  date_position: string;
  age_secondes: number;
  ancienne: boolean;
}

export interface PositionLivraison {
  id_livraison: number;
  numero_suivi: string;
  statut: string;
  livreur?: { id_livreur: number; prenom: string; nom: string };
  position: PositionInfo | null;
}

export interface TrajetLivraison {
  id_livraison: number;
  numero_suivi: string;
  nombre_points: number;
  points: { latitude: Nombre; longitude: Nombre; date_enregistrement: string }[];
}

export interface Itineraire {
  id_livraison: number;
  etape: string;
  depart: { latitude: Nombre; longitude: Nombre; source?: string };
  arrivee: { latitude: Nombre; longitude: Nombre; adresse?: string };
  distance_km: Nombre;
  duree_min: Nombre;
  geometrie: { type: string; coordinates: [number, number][] } | null;
  approximation: boolean;
}