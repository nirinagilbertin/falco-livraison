# Statistiques, paiements (admin), audit

Dates en `AAAA-MM-JJ`. Sans paramètre, la période par défaut est les **30 derniers jours** (aujourd'hui compris : `du` = aujourd'hui − 29 jours).

## GET /statistiques/tableau-de-bord — A, S [VÉRIFIÉ]

Paramètres facultatifs : `du`, `au`.

```json
{
  "success": true,
  "data": {
    "periode": { "du": "2026-11-05", "au": "2026-12-04" },
    "demandes": {
      "total": 7,
      "par_statut": { "en_attente": 1, "en_cours": 0, "verifiee": 0, "validee": 3, "annulee": 3 }
    },
    "livraisons": {
      "total": 7,
      "par_statut": { "en_attente": 1, "affectee": 0, "en_cours": 1, "terminee": 2, "inachevee": 0, "annulee": 3 },
      "taux_terminees_pct": 28.6
    },
    "paiements": {
      "valides": { "nombre": 3, "montant_total": 14845 },
      "echoues": 3,
      "par_mode": { "carte": { "nombre": 3, "montant": 14845 } }
    },
    "delais": { "affectation_moyenne_min": 2, "livraison_moyenne_min": 5 },
    "etat_actuel": {
      "livreurs": { "libre": 2, "occupe": 1, "hors_service": 0 },
      "vehicules": { "disponible": 2, "en_service": 1, "en_maintenance": 0, "hors_service": 0 },
      "alertes_ouvertes": { "eleve": 3, "moyen": 2, "faible": 0 },
      "incidents_ouverts": { "nouveau": 0, "en_cours": 0 },
      "comptes_actifs": { "administrateur": 1, "gestionnaire": 3, "superviseur": 0, "livreur": 3, "expediteur": 3 }
    }
  }
}
```

- Tous les statuts sont toujours présents (même à 0). `par_mode` ne contient que les modes ayant des paiements. `delais.*` peut valoir `null` sans données. `etat_actuel` est l'état **instantané** (indépendant de la période).

## GET /statistiques/evolution — A, S [VÉRIFIÉ]

Paramètres : `du`, `au`.

```json
{
  "success": true,
  "data": {
    "periode": { "du": "2026-11-01", "au": "2026-12-03" },
    "pas": "jour",
    "points": [
      { "periode": "2026-11-15", "demandes_creees": 1, "livraisons_terminees": 1, "revenus": 6230 },
      { "periode": "2026-11-27", "demandes_creees": 1, "livraisons_terminees": 0, "revenus": 4065 }
    ]
  }
}
```

- Un point par jour de la période (jours sans activité = zéros). Les autres valeurs possibles de `pas` pour de longues périodes ne sont pas capturées.

## GET /statistiques/livreurs — A, S [VÉRIFIÉ]

```json
{
  "success": true,
  "data": {
    "periode": { "du": "2026-11-01", "au": "2026-12-03" },
    "livreurs": [
      {
        "id_livreur": 3,
        "prenom": "pepe",
        "nom": "rene",
        "disponibilite": "occupe",
        "missions_acceptees": 2,
        "terminees": 1,
        "inachevees": 0,
        "refus": 0,
        "expirees": 0,
        "taux_reussite_pct": 100
      }
    ]
  }
}
```

- `taux_reussite_pct` : `null` sans mission acceptée.

## GET /statistiques/moi — E, L [VÉRIFIÉ pour E ; À CAPTURER pour L]

Expéditeur (pas de paramètre utilisé par le web ; période 30 derniers jours) :

```json
{
  "success": true,
  "data": {
    "role": "expediteur",
    "periode": { "du": "2026-11-05", "au": "2026-12-04" },
    "demandes": {
      "total": 6,
      "par_statut": { "en_attente": 1, "en_cours": 0, "verifiee": 0, "validee": 2, "annulee": 3 }
    },
    "livraisons": { "en_attente": 1, "affectee": 0, "en_cours": 1, "terminee": 1, "inachevee": 0, "annulee": 3 },
    "depense": { "paiements_valides": 2, "montant_total": 8615, "montant_moyen": 4307.5 },
    "incidents_declares": 3
  }
}
```

**Livreur : forme à capturer avant le développement de l'écran « Mes statistiques » du mobile.**

## GET /paiements — A [VÉRIFIÉ]

Paramètres : `page`, `limit`, `statut` (`en_cours | valide | echoue | annule`), `mode_paiement` (`carte | mobile_money`), `du`, `au`, `q` (numéro de suivi, expéditeur, référence).

```json
{
  "success": true,
  "data": [
    {
      "id_paiement": 6,
      "id_demande": 6,
      "numero_suivi": "FAL-2026-000006",
      "id_expediteur": 2,
      "expediteur": "Commercant test",
      "montant": 4550,
      "mode_paiement": "carte",
      "statut": "valide",
      "motif_echec": null,
      "carte_derniers_chiffres": "7897",
      "operateur_mobile": null,
      "numero_payeur": null,
      "reference_paiement": "PAY-20261128-24DAD6B7",
      "numero_recu": "REC-2026-000006",
      "date_creation": "2026-11-28T19:10:46.000Z",
      "date_paiement": "2026-11-28T19:10:46.000Z"
    }
  ],
  "meta": { "page": 1, "limit": 3, "total": 6, "totalPages": 2, "total_valide": 14845 }
}
```

- `meta.total_valide` : somme des paiements validés (le comportement avec les filtres est à confirmer : le web l'affiche tel quel).

## GET /audit — A [VÉRIFIÉ]

Paramètres : `page`, `limit` (aucun filtre documenté).

```json
{
  "success": true,
  "data": [
    {
      "id_journal": 132,
      "id_compte": 1,
      "email": "admin@falco.local",
      "nom_utilisateur": "admin",
      "role": "administrateur",
      "action": "resolution",
      "type_objet": "incident",
      "id_objet": 3,
      "details": "FAL-2026-000007",
      "date_action": "2026-12-03T13:54:04.000Z"
    }
  ],
  "meta": { "page": 1, "limit": 5, "total": 130, "totalPages": 26 }
}
```

- Actions observées : `creation`, `prise_en_charge`, `resolution` (autres attendues : modification, suppression, connexion, activation, suspension…).
- `id_compte` / `email` / `nom_utilisateur` / `role` : `null` quand l'auteur est le système.
- Tri : du plus récent au plus ancien.
