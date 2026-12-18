# Règles métier, énumérations, cycles de vie, schéma

## Processus général

1. **Création de la demande** (expéditeur) : colis, adresses, personnes de vérification. Frais **estimés**. Demande `en_attente`, livraison `en_attente`.
2. **Affectation** : le système propose la mission au livreur éligible le plus proche. Acceptation → livraison `affectee`, livreur `occupe`, véhicule `en_service`, demande `en_cours`. Refus ou absence de réponse (délai `delai_reponse_livreur_min`) → alerte, notification du personnel, réaffectation par le gestionnaire. Aucun livreur → alerte « aucun livreur ».
3. **Vérification du colis** (livreur, sur place) : poids réel, frais **définitifs** recalculés, demande `verifiee`.
4. **Paiement** (expéditeur, simulé) dans le délai `delai_paiement_min`. Succès → demande `validee`, reçu. Annulation ou délai dépassé → demande et livraison `annulee`, livreur libéré.
5. **Transport** : le livreur récupère le colis, livraison `en_cours`.
6. **Remise** : vérification CIN ou téléphone d'une personne de vérification, livraison `terminee`, livreur `libre`.
7. **Échec de remise** : livraison `inachevee`, colis ramené au dépôt, confirmation par le gestionnaire (colis `depose`).
8. **Redistribution hebdomadaire** (jour commun, samedi par défaut) : livraisons inachevées → `en_attente`, reprise au dépôt, sans calcul de proximité, jusqu'à épuisement des colis. Acceptation obligatoire. Tentatives illimitées.

## Règles de gestion (R01–R45, condensées)

Comptes :

- Un compte a un seul rôle ; connexion par e-mail unique ; nom d'utilisateur unique.
- Comptes internes créés par l'administrateur ; livreurs par l'administrateur ou le gestionnaire ; expéditeurs par inscription. Comptes créés par un tiers : mot de passe temporaire à changer.
- Suppression définitive seulement sans historique, sinon suspension.
- Le gestionnaire ne crée jamais de demande pour un expéditeur.

Demandes :

- 4 types d'expéditeur (client, entreprise, fournisseur, commerçant), aucune restriction de destinataire.
- Le destinataire n'a jamais de compte ; 1 à 5 personnes de vérification ; le CIN du destinataire n'est pas enregistré.
- Les adresses doivent se situer dans une zone desservie (polygone de zone).
- Frais = `frais_base + prix_par_km × distance_estimee + prix_par_kg × poids`. Un seul tarif actif ; un changement de tarif n'affecte pas les demandes existantes.
- Annulation par l'expéditeur possible tant que la demande n'est pas validée.

Livraisons et affectations :

- Une demande = une livraison ; une livraison reçoit plusieurs propositions successives, **une seule acceptée**.
- Une livraison `terminee` ou `annulee` ne change plus de statut ; `inachevee` ne repasse `en_attente` qu'au jour commun (opération tracée).
- Chaque changement de statut de livraison est historisé (ancien, nouveau, auteur, motif, date).
- Le colis n'est `depose` qu'après confirmation du gestionnaire ; pas de retour à l'expéditeur ni de limite de tentatives.

Livreurs et ressources :

- Un livreur effectue **une seule livraison à la fois** ; `occupe` de l'acceptation jusqu'à la remise ou la confirmation du dépôt.
- Éligibilité : compte actif, `libre`, rattaché à la zone de récupération, véhicule assigné ni en maintenance, ni hors service, ni `en_service` pour un autre livreur, capacité de poids suffisante.
- Une zone dépend d'un seul dépôt ; un véhicule a une zone habituelle ; un livreur peut intervenir dans plusieurs zones et détenir plusieurs permis.
- Le livreur partage sa position même libre.

Paiements, alertes, incidents :

- Plusieurs tentatives de paiement, **un seul validé** par demande ; montant = frais définitifs.
- Aucun numéro de carte complet ni cryptogramme conservé.
- Alerte = anomalie système ; incident = déclaré par un livreur ou un expéditeur sur une livraison, traité par le gestionnaire.
- Opérations importantes tracées dans le journal d'audit.

## Énumérations (valeurs exactes)

| Champ | Valeurs |
| --- | --- |
| compte.role | `administrateur`, `gestionnaire`, `superviseur`, `livreur`, `expediteur` |
| compte.statut | `actif`, `suspendu` |
| expediteur.type_expediteur | `client`, `entreprise`, `fournisseur`, `commercant` |
| livreur.disponibilite | `libre`, `occupe`, `hors_service` |
| vehicule.carburant | `essence`, `diesel`, `electrique`, `hybride`, `autre` |
| vehicule.statut | `disponible`, `en_service`, `en_maintenance`, `hors_service` |
| depot.statut | `actif`, `inactif` |
| zone.statut | `active`, `inactive` |
| demande.statut | `en_attente`, `en_cours`, `verifiee`, `validee`, `annulee` |
| colis.statut | `a_recuperer`, `recupere`, `livre`, `depose` |
| livraison.statut | `en_attente`, `affectee`, `en_cours`, `terminee`, `inachevee`, `annulee` |
| livraison.methode_verification | `cin`, `telephone` |
| affectation.statut | `en_attente`, `acceptee`, `refusee`, `expiree`, `annulee` |
| affectation.type_recuperation | `expediteur`, `depot` |
| paiement.mode_paiement | `carte`, `mobile_money` |
| paiement.statut | `en_cours`, `valide`, `echoue`, `annule` |
| notification.statut | `non_lue`, `lue` |
| incident.statut | `nouveau`, `en_cours`, `resolu` |
| incident.type_incident | `colis_non_conforme`, `adresse_incorrecte`, `expediteur_absent`, `colis_endommage`, `retard`, `accident`, `autre` |
| alerte.type_alerte | `retard`, `refus_mission`, `absence_reponse`, `aucun_livreur`, `livraison_inachevee`, `incident`, `autre` |
| alerte.niveau_priorite | `faible`, `moyen`, `eleve` |
| alerte.statut | `nouvelle`, `en_cours`, `resolue` |

## Cycles de vie

- **Demande** : `en_attente` → `en_cours` → `verifiee` → `validee` ; `annulee` possible avant `validee`.
- **Livraison** : `en_attente` → `affectee` → `en_cours` → `terminee` ou `inachevee` ; une `inachevee` repasse `en_attente` au jour commun ; `annulee` possible depuis `en_attente` ou `affectee` (et par annulation de la demande).
- **Proposition** : `en_attente` → `acceptee`, `refusee`, `expiree` ou `annulee`.
- **Colis** : `a_recuperer` → `recupere` → `livre` ou `depose` ; `depose` → `recupere` à la redistribution.
- **Paiement** : `en_cours` → `valide`, `echoue` ou `annule`.
- **Livreur** : `libre` ⇄ `occupe`, `hors_service`. **Véhicule** : `disponible` ⇄ `en_service`, `en_maintenance`, `hors_service`.
- **Incident** : `nouveau` → `en_cours` → `resolu`. **Alerte** : `nouvelle` → `en_cours` → `resolue`.

## Schéma de données (23 tables, MySQL 8, InnoDB, utf8mb4)

`depot`, `zone`, `compte`, `utilisateur_interne`, `expediteur`, `vehicule`, `livreur`, `livreur_permis`, `livreur_zone`, `tarif`, `parametre`, `demande`, `destinataire`, `colis`, `livraison`, `affectation`, `position_gps`, `historique_statut_livraison`, `paiement`, `notification`, `incident`, `alerte`, `journal_audit`.

Contraintes garanties par la base : unicité (e-mail, nom d'utilisateur, CIN, immatriculation, numéro de suivi, référence de paiement, numéro de reçu) ; une demande = une livraison ; un seul tarif actif ; un seul paiement validé par demande ; une seule affectation acceptée par livraison ; montants et poids positifs ; secteur réservé aux partenaires ; clés étrangères en `RESTRICT` (pas de suppression avec historique).

Règles **non** garanties par la base (appliquées par l'API) : cohérence rôle / profil, un seul destinataire principal, éligibilité du livreur, capacité du véhicule, transitions de statut valides, montant du paiement = frais définitifs, destinataire récepteur de la même demande.
